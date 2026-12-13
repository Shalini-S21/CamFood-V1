import React from 'react';

export const StatusBadge = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case 'NEXT':
        return 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse';
      case 'WAITING':
        return 'bg-blue-500/20 text-blue-300 border border-blue-500/40';
      case 'DISTRIBUTED':
        return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
      case 'CANCELLED':
        return 'bg-rose-500/20 text-rose-300 border border-rose-500/40';
      default:
        return 'bg-slate-700 text-slate-300 border border-slate-600';
    }
  };

  const getLabel = () => {
    if (status === 'NEXT') return 'CALLED / NEXT';
    return status;
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${getStyle()}`}>
      {status === 'NEXT' && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5 animate-ping"></span>}
      {status === 'WAITING' && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-1.5"></span>}
      {status === 'DISTRIBUTED' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>}
      {getLabel()}
    </span>
  );
};
