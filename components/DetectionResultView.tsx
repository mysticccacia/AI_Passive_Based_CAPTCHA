
import React from 'react';
import { ShieldCheck, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';
import { DetectionResult } from '../types';

interface DetectionResultViewProps {
  result: DetectionResult;
}

const DetectionResultView: React.FC<DetectionResultViewProps> = ({ result }) => {
  const isHuman = result.prediction === 'Human';
  const confidencePercent = Math.round(result.confidence * 100);

  return (
    <div className="w-full max-w-md animate-in zoom-in-95 fade-in duration-500">
      <div className={`rounded-3xl p-8 mb-6 ${isHuman ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'} border-2 flex flex-col items-center`}>
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg ${isHuman ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
          {isHuman ? <ShieldCheck className="w-10 h-10" /> : <ShieldAlert className="w-10 h-10" />}
        </div>
        
        <h2 className="text-3xl font-black mb-2 text-slate-800 uppercase tracking-tight">
          {isHuman ? 'Human Detected' : 'Bot Detected'}
        </h2>
        <p className={`font-semibold ${isHuman ? 'text-emerald-700' : 'text-rose-700'}`}>
          {isHuman ? 'Access Granted' : 'Suspicious Activity Blocked'}
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-slate-600 uppercase tracking-wider">Classification Confidence</span>
            <span className={`font-mono font-bold text-lg ${isHuman ? 'text-emerald-600' : 'text-rose-600'}`}>{confidencePercent}%</span>
          </div>
          <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ease-out ${isHuman ? 'bg-emerald-500' : 'bg-rose-500'}`}
              style={{ width: `${confidencePercent}%` }}
            />
          </div>
        </div>

        {result.reasoning && (
          <div className="bg-white p-4 rounded-xl border border-slate-100 text-sm italic text-slate-500">
            "{result.reasoning}"
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400 bg-slate-50 p-3 rounded-xl">
             <CheckCircle2 className={`w-4 h-4 ${isHuman ? 'text-emerald-500' : 'text-slate-300'}`} />
             Non-Linear Path
          </div>
          <div className="flex items-center gap-2 text-slate-400 bg-slate-50 p-3 rounded-xl">
             <CheckCircle2 className={`w-4 h-4 ${isHuman ? 'text-emerald-500' : 'text-slate-300'}`} />
             Varied Velocity
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetectionResultView;
