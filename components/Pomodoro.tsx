
import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';

const Pomodoro: React.FC = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'study' | 'break'>('study');

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setIsActive(false);
          const nextMode = mode === 'study' ? 'break' : 'study';
          setMode(nextMode);
          setMinutes(nextMode === 'study' ? 25 : 5);
          setSeconds(0);
          // Audio feedback could go here
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, minutes, mode]);

  const reset = () => {
    setIsActive(false);
    setMode('study');
    setMinutes(25);
    setSeconds(0);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-12 rounded-[40px] shadow-sm border border-slate-100 text-center space-y-8">
      <div className="flex justify-center gap-4">
        <button 
          onClick={() => { setMode('study'); setMinutes(25); setIsActive(false); }}
          className={`px-6 py-2 rounded-full font-bold transition-all ${mode === 'study' ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400'}`}
        >
          Study Session
        </button>
        <button 
          onClick={() => { setMode('break'); setMinutes(5); setIsActive(false); }}
          className={`px-6 py-2 rounded-full font-bold transition-all ${mode === 'break' ? 'bg-green-600 text-white' : 'bg-slate-50 text-slate-400'}`}
        >
          Quick Break
        </button>
      </div>

      <div className="relative">
        <div className={`text-8xl font-black tabular-nums transition-colors ${mode === 'study' ? 'text-blue-600' : 'text-green-600'}`}>
          {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
        </div>
        <p className="text-slate-400 font-bold uppercase tracking-widest mt-2">
          {isActive ? (mode === 'study' ? 'Focusing...' : 'Resting...') : 'Ready to start?'}
        </p>
      </div>

      <div className="flex justify-center gap-6">
        <button 
          onClick={() => setIsActive(!isActive)}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-xl ${
            isActive ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
          }`}
        >
          {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
        </button>
        <button 
          onClick={reset}
          className="w-20 h-20 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 transition-all"
        >
          <RotateCcw size={28} />
        </button>
      </div>

      <div className="pt-4 border-t border-slate-50 flex items-center justify-center gap-2 text-slate-400 text-sm">
        {mode === 'study' ? <Brain size={16} /> : <Coffee size={16} />}
        {mode === 'study' ? 'Deep focus recommended' : 'Time for some hydration'}
      </div>
    </div>
  );
};

export default Pomodoro;
