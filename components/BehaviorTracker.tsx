
import React, { useState, useEffect, useRef } from 'react';
// Added Activity icon to the lucide-react imports
import { MousePointer2, Keyboard, Clock, Activity } from 'lucide-react';
import { BehavioralData, MouseEventData, ClickEventData, KeyboardEventData } from '../types';

interface BehaviorTrackerProps {
  onComplete: (data: BehavioralData) => void;
  duration?: number; // In seconds
}

const BehaviorTracker: React.FC<BehaviorTrackerProps> = ({ onComplete, duration = 10 }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [eventCounts, setEventCounts] = useState({ mouse: 0, click: 0, key: 0 });
  
  const mouseData = useRef<MouseEventData[]>([]);
  const clickData = useRef<ClickEventData[]>([]);
  const keyboardData = useRef<KeyboardEventData[]>([]);
  const startTime = useRef<number>(Date.now());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      mouseData.current.push({ x: e.clientX, y: e.clientY, t: now });
      if (mouseData.current.length % 5 === 0) { // Throttle updates to UI
        setEventCounts(prev => ({ ...prev, mouse: mouseData.current.length }));
      }
    };

    const handleClick = (e: MouseEvent) => {
      clickData.current.push({ btn: e.button, t: Date.now() });
      setEventCounts(prev => ({ ...prev, click: clickData.current.length }));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      keyboardData.current.push({ key: e.key, type: 'keydown', t: Date.now() });
      setEventCounts(prev => ({ ...prev, key: keyboardData.current.length }));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keyboardData.current.push({ key: e.key, type: 'keyup', t: Date.now() });
      setEventCounts(prev => ({ ...prev, key: keyboardData.current.length }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleClick);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          finishCapture();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const finishCapture = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);

      const endTime = Date.now();
      const finalData: BehavioralData = {
        mouse: mouseData.current,
        clicks: clickData.current,
        keyboard: keyboardData.current,
        metadata: {
          startTime: startTime.current,
          endTime: endTime,
          duration: endTime - startTime.current,
          screenRes: `${window.innerWidth}x${window.innerHeight}`
        }
      };
      onComplete(finalData);
    };

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearInterval(timer);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="relative">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="60"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-100"
          />
          <circle
            cx="64"
            cy="64"
            r="60"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={377}
            strokeDashoffset={377 - (377 * timeLeft) / duration}
            className="text-indigo-600 transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-3xl font-bold font-mono text-slate-800">{timeLeft}s</span>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Analyzing Behavioral Flow</h3>
        <p className="text-slate-500 max-w-sm">Interact with this page as you normally would. We are collecting fine-grained data for the LSTM model.</p>
      </div>

      <div className="grid grid-cols-3 gap-8 w-full max-w-md">
        <div className="flex flex-col items-center gap-1">
          <div className="text-indigo-500 flex items-center gap-1 font-mono font-bold text-lg">
            <MousePointer2 className="w-4 h-4" /> {eventCounts.mouse}
          </div>
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Movements</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="text-pink-500 flex items-center gap-1 font-mono font-bold text-lg">
            <Activity className="w-4 h-4" /> {eventCounts.click}
          </div>
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Clicks</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="text-amber-500 flex items-center gap-1 font-mono font-bold text-lg">
            <Keyboard className="w-4 h-4" /> {eventCounts.key}
          </div>
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Keystrokes</span>
        </div>
      </div>
    </div>
  );
};

export default BehaviorTracker;
