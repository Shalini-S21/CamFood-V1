import React from 'react';
import { useNavigate } from 'react-router-dom';

export const CanteenCard = ({ canteen, onSelect }) => {
  const navigate = useNavigate();

  const getQueueBadge = () => {
    switch (canteen.queueStatus) {
      case 'LOW':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'MODERATE':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'HIGH':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default:
        return 'bg-slate-700/50 text-slate-300 border-slate-600';
    }
  };

  const handleAction = () => {
    if (onSelect) {
      onSelect(canteen);
    } else {
      navigate(`/student/canteens/menu?canteenId=${canteen.id}`);
    }
  };

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between border border-slate-800 transition">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-indigo-400 uppercase">
              {canteen.collegeCode}
            </span>
            <h3 className="text-lg font-bold text-white mt-0.5">{canteen.name}</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{canteen.locationDesc}</p>
          </div>

          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getQueueBadge()}`}>
            {canteen.queueStatus || 'NORMAL'}
          </span>
        </div>

        {/* Live Token Count Card */}
        <div className="mt-5 p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400">Current Queue</span>
            <div className="flex items-center space-x-1.5 mt-0.5">
              <span className="text-xl font-extrabold text-white font-mono">
                {canteen.activeTokenCount}
              </span>
              <span className="text-xs text-slate-400">people waiting</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400">Approx. Wait</span>
            <p className="text-sm font-semibold text-amber-300 mt-0.5">
              {canteen.estimatedWaitRange || '3–6 mins'}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
        <span className="text-xs text-slate-400">
          Vendor: <span className="text-slate-300 font-medium">{canteen.vendorName || 'Assigned'}</span>
        </span>
        <button
          onClick={handleAction}
          className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/20"
        >
          View Menu
        </button>
      </div>
    </div>
  );
};
