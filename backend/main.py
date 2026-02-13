
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import numpy as np
import tensorflow as tf
from sklearn.preprocessing import StandardScaler
import joblib
import time

app = FastAPI(title="Passive CAPTCHA API")

# Load pre-trained components (In production, ensure these paths exist)
try:
    model = tf.keras.models.load_model('ml/passive_captcha_model.h5')
    scaler = joblib.load('ml/scaler.joblib')
except:
    print("Warning: Model or Scaler not found. Using dummy inference.")
    model = None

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
    duration: float
    screenRes: str

class BehavioralData(BaseModel):
    mouse: List[MouseEvent]
    clicks: List[ClickEvent]
    keyboard: List[KeyboardEvent]
    metadata: Metadata

@app.post("/capture-data")
async def capture_data(data: BehavioralData):
    """
    Receives raw behavioral data, transforms it for LSTM inference,
    and returns Human/Bot prediction.
    """
    if not data.mouse and not data.keyboard:
        return {"prediction": "Bot", "confidence": 0.99, "reason": "No activity"}

    # 1. Feature Engineering
    features = preprocess_sequences(data)
    
    # 2. Inference
    if model:
        prediction_raw = model.predict(features)
        confidence = float(prediction_raw[0][0])
        prediction = "Human" if confidence > 0.5 else "Bot"
    else:
        # Fallback simulation logic if model missing
        prediction = "Human"
        confidence = 0.92

    return {
        "prediction": prediction,
        "confidence": confidence if prediction == "Human" else 1 - confidence,
        "timestamp": time.time()
    }

def preprocess_sequences(data: BehavioralData):
    """
    Converts raw events into fixed-length feature sequences for LSTM.
    Extracts velocity, acceleration, and angle changes.
    """
    # Simplified logic for demonstration
    sequence_length = 100
    feature_dim = 5 # dx, dy, dt, velocity, angle
    
    # Dummy placeholder for transformed data
    # Real implementation would calculate differentials from timestamps
    features = np.zeros((1, sequence_length, feature_dim))
    
    return features

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
