
# Passive AI CAPTCHA System

This project is a production-ready Behavioral CAPTCHA system using Deep Learning (LSTM) to classify users as humans or bots based on their interaction patterns.

## 🚀 Getting Started

### 1. Frontend (React + Tailwind)
The frontend captures mouse, keyboard, and click events for a 10-second window.
- `App.tsx`: Main UI logic.
- `BehaviorTracker.tsx`: Data collection component.
- `apiService.ts`: Mocked interaction with the backend.

**To run:**
- Install dependencies: `npm install`
- Start development: `npm start`

### 2. Backend (FastAPI + TensorFlow)
The backend exposes a `/capture-data` endpoint to receive behavioral JSON and perform inference.
- `backend/main.py`: The API server.
- `ml/training.py`: The LSTM training architecture.

**To run:**
- Install Python dependencies: `pip install -r requirements.txt`
- Run the server: `python backend/main.py`

## 🧠 Machine Learning Details
The system uses an **LSTM (Long Short-Term Memory)** neural network. LSTMs are uniquely suited for this task because behavioral data is a "time series."

**Key features analyzed:**
- **Velocity Variance:** Humans naturally speed up and slow down. Bots are often too consistent.
- **Path Curvature:** Humans move in arcs. Bots often use straight lines or jerky 1px steps.
- **Keystroke Timing:** Humans exhibit 'bursty' typing with varied pauses between specific key combinations.

## 📁 Project Structure
- `/frontend`: React application.
- `/backend`: FastAPI Python source.
- `/ml`: Training scripts and model definitions.
- `/datasets`: Placeholder for CSV behavioral data.
