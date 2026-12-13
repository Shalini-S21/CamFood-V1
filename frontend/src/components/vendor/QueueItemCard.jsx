import React from 'react';
import { StatusBadge } from '../common/StatusBadge';
import { TokenTimer } from '../student/TokenTimer';
import { IconCheckCircle, IconXCircle } from '../common/Icons';

export const QueueItemCard = ({ token, onDistribute, onNoShow, isProcessing }) => {
  const isNext = token.status === 'NEXT';

  return (
    <div className={`glass-panel rounded-2xl p-5 border transition ${
      isNext 
        ? 'border-amber-500/50 bg-amber-950/20 shadow-xl shadow-amber-950/30 ring-1 ring-amber-500/30' 
        : 'border-slate-800 hover:border-slate-700'
    }`}>
      {/* 2-Minute No Show Timer for NEXT token */}
      {isNext && (
        <div className="mb-4">
          <TokenTimer 
            initialSeconds={token.remainingArrivalSeconds ?? 120} 
            tokenNumber={token.tokenNumber}
            onExpire={() => onNoShow && onNoShow(token.id)}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <span className="text-2xl font-black text-white font-mono">
            #{token.tokenNumber}
          </span>
          <StatusBadge status={token.status} />
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400">Order Amount</span>
          <p className="text-base font-bold text-emerald-400 font-mono">
            ₹{parseFloat(token.totalAmount || 0).toFixed(2)}
          </p>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
        <div>
          <span className="text-xs text-slate-400 block">Item Ordered</span>
          <span className="font-semibold text-white">
            {token.foodName} {token.quantity > 1 ? `x${token.quantity}` : ''}
          </span>
          <span className="text-[10px] text-indigo-400 block">{token.foodCategory}</span>
        </div>

        <div>
          <span className="text-xs text-slate-400 block">Student</span>
          <span className="font-medium text-slate-200">{token.studentName}</span>
          <span className="text-[11px] text-slate-400 block">{token.studentEmail}</span>
        </div>

        <div>
          <span className="text-xs text-slate-400 block">Queue Wait Time</span>
          <span className="text-xs text-amber-300 font-medium">
            {token.estimatedWait || 'Calculating...'}
          </span>
          <span className="text-[11px] text-slate-400 block">
            Booked at {new Date(token.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      {/* Vendor Action Buttons */}
      <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
        <button
          disabled={isProcessing}
          onClick={() => onNoShow && onNoShow(token.id)}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:text-white bg-rose-950/40 hover:bg-rose-600 border border-rose-500/30 transition shadow-sm flex items-center space-x-1.5"
        >
          <IconXCircle className="w-4 h-4" />
          <span>Cancel / Remove Token</span>
        </button>

        {isNext && (
          <button
            disabled={isProcessing}
            onClick={() => onDistribute && onDistribute(token.id)}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition shadow-lg shadow-emerald-600/30 flex items-center space-x-2"
          >
            <IconCheckCircle className="w-4 h-4" />
            <span>Food Collected & Paid (Mark DISTRIBUTED)</span>
          </button>
        )}
      </div>
    </div>
  );
};
