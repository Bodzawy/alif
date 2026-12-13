# Alif's Tanwin model (see app.py). Build and run on the server next to IQRA:
#   docker build -t alif-tanwin services/tanwin
#   docker run --rm alif-tanwin python app.py --bench
#   docker run -d --name tanwin --restart unless-stopped --memory 3g -e TANWIN_INT8=1 -p 127.0.0.1:5003:5003 alif-tanwin
# int8 on the server (13 Dec 2026, --bench): 1.00 s per 2-second word instead of 1.88, and the doctor's
# Tanwin heard 10 of 10 instead of 9 (app recordings 94 % instead of 86 %).
# Port 5003 is published on the server's loopback only: Alif (pm2, same server) reaches it, the internet does not.
FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 HF_HUB_DISABLE_TELEMETRY=1
WORKDIR /app

RUN pip install --no-cache-dir torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# The model (1.3 GB) is part of the image, so the container starts without the network.
RUN python -c "from transformers import Wav2Vec2FeatureExtractor, Wav2Vec2ForCTC; from huggingface_hub import hf_hub_download; m='facebook/wav2vec2-xlsr-53-espeak-cv-ft'; Wav2Vec2FeatureExtractor.from_pretrained(m); Wav2Vec2ForCTC.from_pretrained(m); hf_hub_download(m, 'vocab.json')"
ENV HF_HUB_OFFLINE=1

COPY app.py .
EXPOSE 5003
CMD ["python", "app.py", "--host", "0.0.0.0", "--port", "5003"]
