import React from 'react';

export const AIInsightCard = ({ title, subtitle, icon, badgeText = 'AI Powered', children }) => {
  return (
    <div className="glass-panel rounded-3xl p-6 border border-indigo-500/20 shadow-xl relative overflow-hidden flex flex-col justify-between">
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>

      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-3">
            {icon && (
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg border border-indigo-500/30">
                {icon}
              </div>
            )}
            <div>
              <h3 className="text-base font-bold text-white">{title}</h3>
              {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border border-indigo-500/40">
            {badgeText}
          </span>
        </div>

        <div className="space-y-3">{children}</div>
      </div>
    </div>
  );
};
