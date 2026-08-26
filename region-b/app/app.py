from flask import Flask, jsonify, Response
from prometheus_client import Counter, generate_latest, CONTENT_TYPE_LATEST
import os

app = Flask(__name__)

REGION = os.getenv("REGION", "region-a")

REQUESTS = Counter(
    "http_requests_total",
    "Total HTTP requests",
    ["region"]
)

@app.before_request
def count_request():
    REQUESTS.labels(region=REGION).inc()

@app.get("/")
def home():
    return jsonify({
        "service": "Multi-Region Disaster Recovery Platform",
        "region": REGION,
        "status": "ACTIVE"
    })

@app.get("/health")
def health():
    return jsonify({
        "region": REGION,
        "status": "healthy"
    }), 200

@app.get("/metrics")
def metrics():
    return Response(
        generate_latest(),
        mimetype=CONTENT_TYPE_LATEST
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
