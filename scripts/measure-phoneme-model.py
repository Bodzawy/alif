"""
Does a phoneme model that was NOT trained on the Quran hear the Tanwin, where IQRA does not?

The model runs on this computer (no audio leaves it). The clips are the ones IQRA was measured on:
  voice     Reham's ten probe words with their Tanwin, then the same ten without it
            (results/reham-voice/recording.m4a; IQRA: recording-results-g0.json, "alone")
  recorded  the app's own recordings (public/audio/ar), words with and without a Tanwin
  probe     Azure voices: words with their Tanwin, and the Tanwin left out (results/clips)
IQRA's tokens come from results/eval-measure.jsonl.

A Tanwin is "heard" when the last sound is an n (for a word ending in ن: two n's at the end).
Words whose last letter is ن are kept apart in the summary (their own ن is an n too).

Setup (once, outside the repo):
  python -m venv "%USERPROFILE%\\tools\\phoneme-venv"
  phoneme-venv\\Scripts\\python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
  phoneme-venv\\Scripts\\python -m pip install transformers soundfile numpy
Run (ffmpeg on the PATH):
  phoneme-venv\\Scripts\\python scripts/measure-phoneme-model.py [--model=facebook/wav2vec2-xlsr-53-espeak-cv-ft] [--only=voice|recorded|probe] [--limit=N]
"""

import argparse
import hashlib
import json
import re
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

import numpy as np
import torch
from huggingface_hub import hf_hub_download
from transformers import Wav2Vec2FeatureExtractor, Wav2Vec2ForCTC

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
RESULTS = ROOT / "results"
SR = 16000

parser = argparse.ArgumentParser()
parser.add_argument("--model", default="facebook/wav2vec2-xlsr-53-espeak-cv-ft")
parser.add_argument("--only", choices=["voice", "recorded", "probe"])
parser.add_argument("--limit", type=int, default=0)
parser.add_argument("--int8", action="store_true", help="dynamic int8 quantisation (smaller and faster on a server CPU)")
args = parser.parse_args()

# ---------------------------------------------------------------------------
# Audio (as the TypeScript measuring scripts do it).


def decode(path: Path, pad: bool) -> np.ndarray:
    """Any audio file → 16 kHz mono float; pad: 0.35 s of silence before and after (as toWav)."""
    af = ["-af", "adelay=350:all=1,apad=pad_dur=0.35"] if pad else []
    out = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), *af, "-ar", str(SR), "-ac", "1", "-f", "f32le", "pipe:1"], capture_output=True, check=True)
    return np.frombuffer(out.stdout, dtype=np.float32)


def speech_parts(path: Path) -> list[tuple[float, float]]:
    """Speech parts of a recording (pauses of 0.6 s or more), as speechParts() in measure-tanwin-splice.ts."""
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", "silencedetect=noise=-38dB:d=0.6", "-f", "null", "-"], capture_output=True).stderr.decode("utf-8", "replace")
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    parts, start = [], 0.0
    if starts and starts[0] == 0:
        starts.pop(0)
        start = ends.pop(0)
    for i, s in enumerate(starts):
        parts.append((start, s))
        start = ends[i] if i < len(ends) else float("inf")
    return [(a, b) for a, b in parts if b - a > 0.15]


# ---------------------------------------------------------------------------
# Words.

MARKS = re.compile(r"[ً-ْٰـ]")
# A shadda may stand before or after the tanwin mark (أُمٌّ, كُرْسِيٌّ).
TANWIN = re.compile(r"ّ?[ً-ٍ]ّ?[اى]?$")


def clean(text: str) -> str:
    return re.sub(r"[.,!?؟،]+$", "", text.strip())


def has_tanwin(text: str) -> bool:
    return bool(TANWIN.search(clean(text)))


def last_letter(text: str) -> str:
    bare = re.sub(r"[اى]$", "", MARKS.sub("", clean(text)))
    return bare[-1:] if bare else ""


def iqra_n(tokens, text: str) -> bool:
    """tanwinHeard() of measure-tanwin-splice.ts."""
    if not tokens or len(tokens) < 2 or not re.fullmatch(r"nn?", tokens[-1]) or re.fullmatch(r"(aa|AA|ii|II|uu|UU)", tokens[-2]):
        return False
    if last_letter(text) != "ن":
        return True
    return bool(re.fullmatch(r"nn?", tokens[-2]) or (re.fullmatch(r"[aAiIuU]", tokens[-2]) and len(tokens) >= 3 and re.fullmatch(r"nn?", tokens[-3])))


N_LIKE = re.compile(r"^(n|ŋ|ɲ|ɴ|ɳ)")
VOWEL_IPA = re.compile(r"^[aeiouɑɐəɛɪʊɔæɒʌɨʉyøœɯɤ]")


def model_n(phones: list[str], text: str) -> bool:
    """The model's IPA: an n-like sound last (ن-final words: one more n before it, a vowel between allowed)."""
    p = [x for x in phones if x not in ("|", "")]
    if not p or not N_LIKE.match(p[-1]):
        return False
    if last_letter(text) != "ن":
        return True
    return len(p) >= 2 and (N_LIKE.match(p[-2]) is not None or (len(p) >= 3 and VOWEL_IPA.match(p[-2]) is not None and N_LIKE.match(p[-3]) is not None))


# ---------------------------------------------------------------------------
# Clips.


def clips() -> list[dict]:
    out: list[dict] = []
    if args.only in (None, "voice"):
        rec = RESULTS / "reham-voice" / "recording.m4a"
        iqra_rows = json.loads((RESULTS / "reham-voice" / "recording-results-g0.json").read_text(encoding="utf8"))
        parts = speech_parts(rec)
        if len(parts) != len(iqra_rows):
            raise SystemExit(f"{len(parts)} words in {rec}, expected {len(iqra_rows)}")
        audio = decode(rec, pad=False)
        for (a, b), row in zip(parts, iqra_rows):
            cut = audio[max(0, int((a - 0.3) * SR)): int((b + 0.3) * SR)]
            group = "Reham, with tanwin" if row["variant"] == "correct" else "Reham, tanwin LEFT OUT"
            out.append({"group": group, "text": row["text"], "audio": cut, "iqra": row["alone"]})
    if args.only in (None, "recorded", "probe"):
        rows = {}
        for line in (RESULTS / "eval-measure.jsonl").read_text(encoding="utf8").splitlines():
            if line.strip():
                r = json.loads(line)
                rows[(r["source"], r["target"], r["text"], r["voice"], r.get("variant"))] = r
        for r in rows.values():
            if r.get("iqra") is None or " " in clean(r["text"]):
                continue
            tanwin = has_tanwin(r["text"])
            if r["source"] == "recorded" and args.only in (None, "recorded") and r.get("variant") == "correct":
                group = "app recordings, with tanwin" if tanwin else "app recordings, no tanwin"
                path = ROOT / "public" / "audio" / "ar" / f"{r['file']}.mp3"
                out.append({"group": group, "text": r["text"], "path": path, "pad": True, "iqra": r["iqra"]})
            elif r["source"] == "probe" and args.only in (None, "probe") and r.get("variant") in ("correct", "tanwin left out"):
                if r["variant"] == "correct" and not tanwin:
                    continue
                key = hashlib.sha1(f"eval|{r['voice']}|{r['text']}".encode()).hexdigest()[:16]
                path = RESULTS / "clips" / f"{key}.wav"
                if not path.exists():
                    continue
                group = "Azure voices, with tanwin" if r["variant"] == "correct" else "Azure voices, tanwin LEFT OUT"
                out.append({"group": group, "text": r["text"], "path": path, "pad": False, "iqra": r["iqra"]})
    if args.limit:
        by = defaultdict(list)
        for c in out:
            by[c["group"]].append(c)
        out = [c for g in by.values() for c in g[: args.limit]]
    return out


# ---------------------------------------------------------------------------
# The model.

print(f"model {args.model} …", flush=True)
extractor = Wav2Vec2FeatureExtractor.from_pretrained(args.model)
model = Wav2Vec2ForCTC.from_pretrained(args.model).eval()
if args.int8:
    model = torch.ao.quantization.quantize_dynamic(model, {torch.nn.Linear}, dtype=torch.qint8)
vocab = json.loads(Path(hf_hub_download(args.model, "vocab.json")).read_text(encoding="utf8"))
id2tok = {i: t for t, i in vocab.items()}
blank = vocab.get("<pad>", 0)


def phones(audio: np.ndarray) -> list[str]:
    inputs = extractor(audio, sampling_rate=SR, return_tensors="pt")
    with torch.no_grad():
        ids = model(inputs.input_values).logits[0].argmax(-1).tolist()
    out, prev = [], None
    for i in ids:
        if i != prev and i != blank:
            tok = id2tok.get(i, "?")
            if not tok.startswith("<"):
                out.append(tok)
        prev = i
    return out


items = clips()
print(f"{len(items)} clips", flush=True)
slug = args.model.split("/")[-1] + ("-int8" if args.int8 else "")
jsonl = RESULTS / f"phoneme-model-{slug}.jsonl"
results = []
with jsonl.open("w", encoding="utf8") as f:
    for k, c in enumerate(items, 1):
        audio = c["audio"] if "audio" in c else decode(c["path"], c["pad"])
        p = phones(audio)
        r = {"group": c["group"], "text": c["text"], "model": p, "iqra": c["iqra"], "modelN": model_n(p, c["text"]), "iqraN": iqra_n(c["iqra"], c["text"])}
        results.append(r)
        f.write(json.dumps(r, ensure_ascii=False) + "\n")
        if k % 100 == 0:
            print(f"  {k}/{len(items)}", flush=True)

# ---------------------------------------------------------------------------
# Summary.

print(f"\n{slug}: n heard at the end of the word (a Tanwin word should have it, a word without should not)\n")
print(f"{'':36} {'this model':>16} {'IQRA':>16}")
for group in dict.fromkeys(r["group"] for r in results):
    for nun_final in (False, True):
        rs = [r for r in results if r["group"] == group and (last_letter(r["text"]) == "ن") == nun_final]
        if not rs:
            continue
        label = group + (" (ends in ن)" if nun_final else "")
        m = sum(r["modelN"] for r in rs)
        q = sum(r["iqraN"] for r in rs)
        print(f"{label:36} {f'{m}/{len(rs)} = {round(100 * m / len(rs))} %':>16} {f'{q}/{len(rs)} = {round(100 * q / len(rs))} %':>16}")
for group in dict.fromkeys(r["group"] for r in results):
    print(f"\n{group} – examples:")
    for r in [x for x in results if x["group"] == group][:10]:
        print(f"  {r['text']:<14} model: {' '.join(r['model']):<30} {'n' if r['modelN'] else '–'}   IQRA: {' '.join(r['iqra'] or []):<24} {'n' if r['iqraN'] else '–'}")
print(f"\n→ {jsonl.relative_to(ROOT)}")
