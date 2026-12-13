"""
Alif's Tanwin model: a phoneme recogniser that was NOT trained on the Quran.

IQRA learned from Quran reciters, who stop on a word without its Tanwin, so it almost never writes
the Tanwin n of a word said alone: 0 of 9 in a real voice. This model (facebook/wav2vec2-xlsr-53-espeak-cv-ft,
Apache-2.0, trained on everyday speech in many languages) heard it 8 of 9 times there, 86 % in the app's
own recordings, and invented it in none of 226 words without a Tanwin (docs/evaluation-exam.md,
scripts/measure-phoneme-model.py). Its Arabic letters are poor (ق → k, ج → z), so Alif asks it about
the Tanwin only, for Advanced words that have one, and decides itself (src/lib/pronunciation/tanwin-model.ts).

  POST /predict   body: the learner's WAV (16-bit PCM, as Alif sends it to IQRA)
                  → {"ok": true, "phones": ["q", "o", "d", "i", "m", "u", "n"]}
  GET  /health    → {"ok": true, "model": "…", "int8": false}

  python app.py [--host 127.0.0.1] [--port 5003]
  python app.py --bench          seconds per 2-second word, with and without int8 weights

Environment: TANWIN_INT8=1 (int8 weights: smaller, faster on some CPUs), TANWIN_THREADS (default 2),
INTERNAL_API_KEY (when set, requests must send it as X-Internal-Api-Key, as for IQRA).
"""

import argparse
import io
import json
import os
import sys
import threading
import time
import wave
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import numpy as np
import torch
from transformers import Wav2Vec2FeatureExtractor, Wav2Vec2ForCTC

MODEL = os.environ.get("TANWIN_MODEL", "facebook/wav2vec2-xlsr-53-espeak-cv-ft")
SR = 16000
MAX_BYTES = 5 * 1024 * 1024
API_KEY = os.environ.get("INTERNAL_API_KEY", "").strip()


def load(int8: bool):
    """The feature extractor, the model and its tokens by id (vocab.json of the same checkpoint)."""
    from huggingface_hub import hf_hub_download

    extractor = Wav2Vec2FeatureExtractor.from_pretrained(MODEL)
    model = Wav2Vec2ForCTC.from_pretrained(MODEL).eval()
    if int8:
        model = torch.ao.quantization.quantize_dynamic(model, {torch.nn.Linear}, dtype=torch.qint8)
    with open(hf_hub_download(MODEL, "vocab.json"), encoding="utf8") as f:
        vocab = {i: t for t, i in json.load(f).items()}
    return extractor, model, vocab


def read_wav(data: bytes) -> np.ndarray:
    """16-bit PCM WAV → 16 kHz mono float (other rates are resampled linearly)."""
    with wave.open(io.BytesIO(data)) as w:
        if w.getsampwidth() != 2:
            raise ValueError("only 16-bit PCM WAV")
        rate, channels = w.getframerate(), w.getnchannels()
        samples = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768.0
    if channels > 1:
        samples = samples.reshape(-1, channels).mean(axis=1)
    if rate != SR and len(samples) > 1:
        samples = np.interp(np.arange(0, len(samples), rate / SR), np.arange(len(samples)), samples).astype(np.float32)
    return samples


class Recogniser:
    def __init__(self, int8: bool):
        self.int8 = int8
        self.extractor, self.model, self.vocab = load(int8)
        self.blank = next((i for i, t in self.vocab.items() if t == "<pad>"), 0)
        # One recording at a time: the CPU threads are shared, a queue is faster than a crowd.
        self.lock = threading.Lock()

    def phones(self, samples: np.ndarray) -> list[str]:
        inputs = self.extractor(samples, sampling_rate=SR, return_tensors="pt")
        with self.lock, torch.no_grad():
            ids = self.model(inputs.input_values).logits[0].argmax(-1).tolist()
        out, prev = [], None
        for i in ids:
            if i != prev and i != self.blank:
                token = self.vocab.get(i, "")
                if token and not token.startswith("<") and token != "|":
                    out.append(token)
            prev = i
        return out


def serve(host: str, port: int, recogniser: Recogniser):
    class Handler(BaseHTTPRequestHandler):
        def reply(self, status: int, body: dict):
            data = json.dumps(body, ensure_ascii=False).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            if self.path == "/health":
                return self.reply(200, {"ok": True, "model": MODEL, "int8": recogniser.int8})
            self.reply(404, {"ok": False, "error": "not found"})

        def do_POST(self):
            if self.path != "/predict":
                return self.reply(404, {"ok": False, "error": "not found"})
            if API_KEY and self.headers.get("X-Internal-Api-Key", "") != API_KEY:
                return self.reply(401, {"ok": False, "error": "unauthorised"})
            length = int(self.headers.get("Content-Length") or 0)
            if length <= 0 or length > MAX_BYTES:
                return self.reply(400, {"ok": False, "error": "no audio or too large"})
            try:
                samples = read_wav(self.rfile.read(length))
            except Exception as error:  # noqa: BLE001 – any unreadable upload is a 400
                return self.reply(400, {"ok": False, "error": f"not a 16-bit PCM WAV: {error}"})
            if len(samples) < SR // 10:
                return self.reply(200, {"ok": False, "error": "the recording is too short"})
            started = time.time()
            phones = recogniser.phones(samples)
            self.reply(200, {"ok": True, "phones": phones, "ms": round((time.time() - started) * 1000)})

        def log_message(self, format, *args):  # one short line per request
            sys.stderr.write(f"{self.address_string()} {format % args}\n")

    server = ThreadingHTTPServer((host, port), Handler)
    print(f"Tanwin model on http://{host}:{port} ({MODEL}, int8={recogniser.int8}, threads={torch.get_num_threads()})", flush=True)
    server.serve_forever()


def bench():
    noise = (np.random.default_rng(0).standard_normal(2 * SR) * 0.05).astype(np.float32)
    for int8 in (False, True):
        r = Recogniser(int8)
        r.phones(noise)
        started = time.time()
        for _ in range(5):
            r.phones(noise)
        print(f"int8={int8}: {(time.time() - started) / 5:.2f} s per 2-second word ({torch.get_num_threads()} threads)", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=5003)
    parser.add_argument("--bench", action="store_true")
    args = parser.parse_args()
    torch.set_num_threads(int(os.environ.get("TANWIN_THREADS", "2")))
    if args.bench:
        bench()
    else:
        serve(args.host, args.port, Recogniser(os.environ.get("TANWIN_INT8") == "1"))
