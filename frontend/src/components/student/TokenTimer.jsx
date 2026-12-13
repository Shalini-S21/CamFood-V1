import React, { useState, useEffect } from 'react';

export const TokenTimer = ({ initialSeconds = 120, onExpire, tokenNumber }) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      if (onExpire) onExpire();
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (onExpire) onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft, onExpire]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  const isUrgent = secondsLeft < 45;
  const percent = Math.max(0, (secondsLeft / 120) * 100);

  return (
    <div className={`p-5 rounded-2xl border transition-all ${
      isUrgent 
        ? 'bg-rose-950/40 border-rose-500/50 shadow-lg shadow-rose-950/50 animate-pulse' 
        : 'bg-amber-950/30 border-amber-500/40 shadow-lg shadow-amber-950/40'
    }`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              2-Minute Arrival Window Active
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-white mt-1">
            Token #{tokenNumber} is NEXT!
          </h3>
          <p className="text-sm text-slate-300 mt-0.5">
            Please arrive at the physical canteen counter to pay and collect your food.
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400 block">Time remaining:</span>
          <span className={`font-mono text-2xl font-black ${isUrgent ? 'text-rose-400' : 'text-amber-300'}`}>
            {formattedTime}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800/80 h-2 rounded-full mt-4 overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 ${isUrgent ? 'bg-rose-500' : 'bg-amber-400'}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      {secondsLeft === 0 && (
        <p className="mt-2 text-xs text-rose-400 font-semibold">
          Arrival window expired. Token is being automatically cancelled by the system.
        </p>
      )}
    </div>
  );
};
