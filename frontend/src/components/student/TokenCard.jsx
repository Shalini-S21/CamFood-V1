import React, { useState } from 'react';
import { StatusBadge } from '../common/StatusBadge';
import { TokenTimer } from './TokenTimer';
import { ConfirmModal } from '../common/Feedback';
import { tokenService } from '../../services/tokenService';

export const TokenCard = ({ token, onCancelled }) => {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState('');

  if (!token) return null;

  const isNext = token.status === 'NEXT';
  const isCancellable = token.status === 'WAITING' || token.status === 'NEXT';

  const handleCancel = async () => {
    setCancelling(true);
    setCancelError('');
    try {
      await tokenService.cancelToken(token.id);
      setShowCancelModal(false);
      if (onCancelled) onCancelled(token.id);
    } catch (err) {
      setCancelError(err.response?.data?.message || 'Failed to cancel token');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 relative overflow-hidden border border-indigo-500/20 shadow-xl">
      <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* When NEXT, show 2-minute arrival timer */}
      {isNext && (
        <div className="mb-6">
          <TokenTimer 
            initialSeconds={token.remainingArrivalSeconds ?? 120} 
            tokenNumber={token.tokenNumber}
            onExpire={() => {
              if (onCancelled) onCancelled(token.id);
            }}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Active Digital Token</span>
          <div className="flex items-center space-x-3 mt-1">
            <h2 className="text-3xl font-black text-white font-mono tracking-tight">
              #{token.tokenNumber}
            </h2>
            <StatusBadge status={token.status} />
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400">Total Bill</span>
          <p className="text-lg font-bold text-emerald-400 font-mono">
            ₹{parseFloat(token.totalAmount || 0).toFixed(2)}
          </p>
          <span className="text-xs text-slate-400">Pay at Canteen</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-4 border-b border-slate-800/80">
        <div>
          <span className="text-xs text-slate-400 block">Canteen</span>
          <span className="text-sm font-semibold text-white">{token.canteenName}</span>
        </div>

        <div>
          <span className="text-xs text-slate-400 block">Food Item</span>
          <span className="text-sm font-semibold text-white">
            {token.foodName} {token.quantity > 1 ? `(${token.quantity}x)` : ''}
          </span>
        </div>

        <div>
          <span className="text-xs text-slate-400 block">People Ahead</span>
          <span className="text-sm font-bold text-indigo-300">
            {token.peopleAhead !== undefined ? `${token.peopleAhead} people` : 'Queue checking...'}
          </span>
        </div>

        <div>
          <span className="text-xs text-slate-400 block">Approx. Wait Time</span>
          <span className="text-sm font-bold text-amber-300">
            {token.estimatedWait || 'Calculating...'}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-400">
          Booked at {new Date(token.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>

        {isCancellable && (
          <button
            onClick={() => setShowCancelModal(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:text-white bg-rose-950/40 hover:bg-rose-600 border border-rose-500/30 transition shadow-sm"
          >
            Cancel Token
          </button>
        )}
      </div>

      {cancelError && (
        <p className="mt-3 text-xs text-rose-400">{cancelError}</p>
      )}

      {/* Cancellation Modal */}
      <ConfirmModal
        isOpen={showCancelModal}
        title="Cancel Digital Token"
        message={`Are you sure you want to cancel Token #${token.tokenNumber} for ${token.foodName}? You will lose your position in the FCFS queue.`}
        confirmText={cancelling ? 'Cancelling...' : 'Cancel Token'}
        cancelText="Keep Token"
        isDanger={true}
        onConfirm={handleCancel}
        onCancel={() => setShowCancelModal(false)}
      />
    </div>
  );
};
