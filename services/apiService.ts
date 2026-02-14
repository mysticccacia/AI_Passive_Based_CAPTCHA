
import { BehavioralData, DetectionResult } from '../types';

/**
 * In a real-world scenario, this function would POST the data to our FastAPI backend.
 * Here, we use a sophisticated heuristic or an AI model to simulate the classification.
 */
export async function analyzeBehavior(
  data: BehavioralData
): Promise<DetectionResult> {

  const response = await fetch("http://localhost:8000/capture-data", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Backend request failed");
  }

  const result = await response.json();

  return {
    prediction: result.prediction,
    confidence: result.confidence,
    reasoning: result.reason || "Processed by backend model"
  };
}
