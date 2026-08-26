from flask import Flask, jsonify
import os

app = Flask(__name__)

REGION = os.getenv("REGION", "region-a")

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

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
