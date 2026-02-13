
import React, { useEffect, useRef } from 'react';
import { BehavioralData } from '../types';
import { Eye } from 'lucide-react';

interface BehaviorVisualizerProps {
  data: BehavioralData | null;
}

const BehaviorVisualizer: React.FC<BehaviorVisualizerProps> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!data || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw mouse path
    if (data.mouse.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Scale points to fit canvas relative to screen size (rough estimation)
      const scaleX = canvas.width / window.innerWidth;
      const scaleY = canvas.height / window.innerHeight;

      ctx.moveTo(data.mouse[0].x * scaleX, data.mouse[0].y * scaleY);
      for (let i = 1; i < data.mouse.length; i++) {
        ctx.lineTo(data.mouse[i].x * scaleX, data.mouse[i].y * scaleY);
      }
      ctx.stroke();

      // Draw clicks
      data.clicks.forEach(click => {
        // We don't have X,Y for clicks in types, so we find nearest mouse point
        const nearestMouse = data.mouse.reduce((prev, curr) => 
          Math.abs(curr.t - click.t) < Math.abs(prev.t - click.t) ? curr : prev
        );
        
        ctx.beginPath();
        ctx.fillStyle = '#ec4899';
        ctx.globalAlpha = 0.8;
        ctx.arc(nearestMouse.x * scaleX, nearestMouse.y * scaleY, 6, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }
  }, [data]);

  if (!data) return null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold flex items-center gap-2">
          <Eye className="w-5 h-5 text-indigo-500" />
          Behavioral Heatmap
        </h3>
        <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md font-bold uppercase">Source Data: {data.mouse.length} pts</span>
      </div>
      <div className="relative aspect-video w-full bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
        <canvas 
          ref={canvasRef} 
          width={800} 
          height={450} 
          className="w-full h-full"
        />
        <div className="absolute bottom-3 left-3 flex gap-4 text-[10px] font-bold text-slate-400">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" /> Path
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-pink-500" /> Clicks
          </div>
        </div>
      </div>
    </div>
  );
};

export default BehaviorVisualizer;
