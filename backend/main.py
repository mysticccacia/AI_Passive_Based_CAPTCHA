from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import numpy as np
import tensorflow as tf
import joblib
import time
import os
import csv
import json
import uuid


app = FastAPI(title="Passive CAPTCHA API")

# ✅ Proper CORS (React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Load model safely
try:
    model = tf.keras.models.load_model("ml/passive_captcha_model.keras")
    scaler = joblib.load("ml/scaler.joblib")
    print("Model and scaler loaded.")
except:
    print("Model not found. Running without ML.")
    model = None
    scaler = None


# =========================
# Pydantic Models
# =========================

class MouseEvent(BaseModel):
    x: float
    y: float
    t: float


class ClickEvent(BaseModel):
    btn: int
    t: float


class KeyboardEvent(BaseModel):
    key: str
    type: str
    t: float


class Metadata(BaseModel):
    startTime: float
    endTime: float
    duration: float
    screenRes: str


class BehavioralData(BaseModel):
    mouse: List[MouseEvent]
    clicks: List[ClickEvent]
    keyboard: List[KeyboardEvent]
    metadata: Metadata


# =========================
# Feature Engineering
# =========================

def extract_numeric_features(data: BehavioralData):
    mouse_count = len(data.mouse)
    click_count = len(data.clicks)
    key_count = len(data.keyboard)
    duration = data.metadata.duration

    return [mouse_count, click_count, key_count, duration]


# =========================
# Save numeric dataset (CSV)
# =========================

def save_to_csv(features, label):
    os.makedirs("datasets", exist_ok=True)
    file_path = "datasets/behavior_data.csv"
    file_exists = os.path.isfile(file_path)

    with open(file_path, mode="a", newline="") as file:
        writer = csv.writer(file)

        if not file_exists:
            writer.writerow([
                "mouse_count",
                "click_count",
                "key_count",
                "duration",
                "label"
            ])

        writer.writerow(features + [label])


# =========================
# Save raw dataset (JSON)
# =========================

def save_raw_json(data: BehavioralData):
    os.makedirs("datasets", exist_ok=True)
    file_path = "datasets/raw_behavior_data.json"

    session_record = {
        "session_id": str(uuid.uuid4()),
        "timestamp": time.time(),
        "data": data.model_dump()
    }

    if not os.path.exists(file_path):
        with open(file_path, "w") as f:
            json.dump([session_record], f, indent=2)
    else:
        with open(file_path, "r+") as f:
            existing_data = json.load(f)
            existing_data.append(session_record)
            f.seek(0)
            json.dump(existing_data, f, indent=2)


# =========================
# API Endpoint
# =========================

@app.post("/capture-data")
async def capture_data(data: BehavioralData):

    if not data.mouse and not data.keyboard:
        return {
            "prediction": "Bot",
            "confidence": 0.99,
            "reason": "No activity",
            "timestamp": time.time()
        }

    features = extract_numeric_features(data)
    feature_array = np.array([features])

    if scaler:
        feature_array = scaler.transform(feature_array)

    if model:
        prediction_raw = model.predict(feature_array, verbose=0)
        probability = float(prediction_raw[0][0])

        prediction = "Human" if probability >= 0.5 else "Bot"
        confidence = probability if prediction == "Human" else 1 - probability
    else:
        # fallback heuristic
        score = sum(features[:3])
        if score < 10:
            prediction = "Bot"
            confidence = 0.85
        else:
            prediction = "Human"
            confidence = 0.80

    label = 1 if prediction == "Human" else 0

    save_to_csv(features, label)
    save_raw_json(data)

    return {
        "prediction": prediction,
        "confidence": round(confidence, 4),
        "timestamp": time.time()
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
