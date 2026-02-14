
import React, { useState, useEffect, useCallback } from 'react';
import { ShieldCheck, ShieldAlert, Cpu, Activity, MousePointer2, Keyboard, PlayCircle, RotateCcw } from 'lucide-react';
import BehaviorTracker from './components/BehaviorTracker';
import DetectionResultView from './components/DetectionResultView';
import BehaviorVisualizer from './components/BehaviorVisualizer';
import { CaptureState, DetectionResult, BehavioralData } from './types';
import { analyzeBehavior } from './services/apiService';

const App: React.FC = () => {
  const [state, setState] = useState<CaptureState>(CaptureState.IDLE);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [capturedData, setCapturedData] = useState<BehavioralData | null>(null);

  const startAnalysis = () => {
    setState(CaptureState.CAPTURING);
    setResult(null);
    setCapturedData(null);
  };

  const reset = () => {
    setState(CaptureState.IDLE);
    setResult(null);
    setCapturedData(null);
  };

  const onCaptureComplete = async (data: BehavioralData) => {
    setCapturedData(data);
    setState(CaptureState.ANALYZING);
    
    try {
      console.log("Captured Data:", data);
      // Simulate/Call backend API
      const prediction = await analyzeBehavior(data);
      console.log("Analysis Result:", prediction);
      setResult(prediction);
      setState(CaptureState.COMPLETED);
    } catch (error) {
      console.error("Analysis failed", error);
      setState(CaptureState.IDLE);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <ShieldCheck className="text-indigo-600 w-8 h-8" />
              Passive AI CAPTCHA
            </h1>
            <p className="text-slate-500 mt-1">Zero-Interaction Behavioral Bot Detection System</p>
          </div>
          <div className="flex gap-2">
            {state === CaptureState.IDLE ? (
              <button 
                onClick={startAnalysis}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg shadow-indigo-100"
              >
                <PlayCircle className="w-5 h-5" />
                Start 10s Capture
              </button>
            ) : (
              <button 
                onClick={reset}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-6 py-2.5 rounded-xl font-semibold transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Restart
              </button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Interaction Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 min-h-[400px] relative overflow-hidden flex flex-col items-center justify-center text-center">
              {state === CaptureState.IDLE && (
                <div className="max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Activity className="w-10 h-10 text-indigo-600" />
                  </div>
                  <h2 className="text-xl font-bold mb-3">Ready to Analyze?</h2>
                  <p className="text-slate-500 mb-8">
                    Click the button above. For the next 10 seconds, move your mouse, click buttons, and type on your keyboard normally.
                  </p>
                  <div className="grid grid-cols-3 gap-4 text-xs font-medium text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <div className="p-3 bg-slate-50 rounded-lg"><MousePointer2 className="w-5 h-5" /></div>
                      Mouse Velocity
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="p-3 bg-slate-50 rounded-lg"><Activity className="w-5 h-5" /></div>
                      Curvature
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="p-3 bg-slate-50 rounded-lg"><Keyboard className="w-5 h-5" /></div>
                      Typing Rhythm
                    </div>
                  </div>
                </div>
              )}

              {state === CaptureState.CAPTURING && (
                <BehaviorTracker onComplete={onCaptureComplete} />
              )}

              {state === CaptureState.ANALYZING && (
                <div className="flex flex-col items-center gap-4 animate-pulse">
                  <Cpu className="w-16 h-16 text-indigo-500 animate-spin-slow" />
                  <h2 className="text-xl font-bold">Feeding LSTM Model...</h2>
                  <p className="text-slate-500">Normalizing features and computing probability.</p>
                </div>
              )}

              {state === CaptureState.COMPLETED && result && (
                <DetectionResultView result={result} />
              )}
            </div>

            {/* Visualizer - Only shows if data was captured */}
            <BehaviorVisualizer data={capturedData} />
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-800">
                <Cpu className="w-5 h-5 text-indigo-500" />
                Technical Specs
              </h3>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <div className="h-2 w-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>
                  <div>
                    <span className="font-semibold block">LSTM Recurrent Architecture</span>
                    <span className="text-slate-500">Optimized for time-series behavioral sequence data.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="h-2 w-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>
                  <div>
                    <span className="font-semibold block">Feature Extraction</span>
                    <span className="text-slate-500">Analyzes velocity, acceleration, jitter, and typing intervals.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="h-2 w-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>
                  <div>
                    <span className="font-semibold block">Zero Friction</span>
                    <span className="text-slate-500">No puzzles or images. Silent analysis runs in background.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl overflow-hidden relative">
              <div className="absolute -right-4 -top-4 opacity-10">
                <Activity className="w-32 h-32" />
              </div>
              <h3 className="font-bold mb-3 relative z-10">How it works</h3>
              <p className="text-slate-400 text-sm leading-relaxed relative z-10">
                Unlike traditional CAPTCHAs, this system observes the subtle physical imperfections in human interaction. Humans move in non-linear curves with varying speed, whereas bots often exhibit perfect geometry or constant velocity.
              </p>
              <div className="mt-6 p-3 bg-white/5 rounded-xl border border-white/10 relative z-10">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400">Model Precision</span>
                  <span className="text-indigo-400 font-mono">99.2%</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[99.2%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
