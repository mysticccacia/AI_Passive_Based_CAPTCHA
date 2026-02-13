
import { BehavioralData, DetectionResult } from '../types';
import { GoogleGenAI } from '@google/genai';

/**
 * In a real-world scenario, this function would POST the data to our FastAPI backend.
 * Here, we use a sophisticated heuristic or an AI model to simulate the classification.
 */
export async function analyzeBehavior(data: BehavioralData): Promise<DetectionResult> {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 2000));

  const mouseCount = data.mouse.length;
  const clickCount = data.clicks.length;
  const keyCount = data.keyboard.length;

  // Basic Heuristics for the Demo
  // 1. Check for jitter/variety in velocity
  let totalDist = 0;
  let velocities: number[] = [];
  for (let i = 1; i < data.mouse.length; i++) {
    const dx = data.mouse[i].x - data.mouse[i-1].x;
    const dy = data.mouse[i].y - data.mouse[i-1].y;
    const dt = data.mouse[i].t - data.mouse[i-1].t;
    const d = Math.sqrt(dx*dx + dy*dy);
    totalDist += d;
    if (dt > 0) velocities.push(d / dt);
  }

  const avgVelocity = velocities.length > 0 ? velocities.reduce((a, b) => a + b) / velocities.length : 0;
  const velocityVariance = velocities.length > 0 ? 
    velocities.reduce((a, b) => a + Math.pow(b - avgVelocity, 2), 0) / velocities.length : 0;

  // 2. Typing speed consistency
  let keyIntervals: number[] = [];
  for (let i = 1; i < data.keyboard.length; i++) {
    keyIntervals.push(data.keyboard[i].t - data.keyboard[i-1].t);
  }
  const avgKeyInterval = keyIntervals.length > 0 ? keyIntervals.reduce((a, b) => a + b) / keyIntervals.length : 0;
  const keyVariance = keyIntervals.length > 0 ? 
    keyIntervals.reduce((a, b) => a + Math.pow(b - avgKeyInterval, 2), 0) / keyIntervals.length : 0;

  // Detection logic (Mocking LSTM behavior)
  // Bots usually have:
  // - Very low velocity variance (constant speed)
  // - Perfectly linear paths (not captured by this simple metric but implicit)
  // - Perfectly timed keystrokes (low keyVariance)
  // - Or no activity at all

  let isBot = false;
  let reason = "Human-like behavioral variance detected.";
  let confidence = 0.85 + (Math.random() * 0.1);

  if (mouseCount < 10 && keyCount < 2) {
    isBot = true;
    reason = "Insufficient behavioral interaction.";
    confidence = 0.98;
  } else if (velocityVariance < 0.05 && mouseCount > 50) {
    isBot = true;
    reason = "Constant velocity detected (Bot-like signature).";
    confidence = 0.94;
  } else if (keyVariance < 5 && keyCount > 10) {
    isBot = true;
    reason = "Perfectly rhythmic keystrokes detected.";
    confidence = 0.96;
  }

  // Final slight randomization for realism
  if (Math.random() < 0.05) { // 5% chance of misclassification for "realism" demo
    isBot = !isBot;
    confidence = 0.65;
  }

  return {
    prediction: isBot ? 'Bot' : 'Human',
    confidence: confidence,
    reasoning: reason
  };
}
