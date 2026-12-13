import React, { useState, useEffect } from 'react';
import { vendorService } from '../../services/vendorService';
import { websocketService } from '../../services/websocketService';
import { QueueItemCard } from '../../components/vendor/QueueItemCard';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { useAuth } from '../../context/AuthContext';

export const VendorQueue = () => {
  const { user } = useAuth();
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  const fetchQueue = async () => {
    try {
      setLoading(true);
      const res = await vendorService.getActiveQueue();
      if (res.success) {
        setQueue(res.data);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Unable to fetch live token queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();

    if (user?.assignedCanteenId) {
      websocketService.subscribeToCanteenQueue(user.assignedCanteenId, (update) => {
        console.log('[VendorQueue WS] Event received:', update);
        vendorService.getActiveQueue().then((res) => {
          if (res.success) setQueue(res.data);
        });
      });
    }
  }, [user?.assignedCanteenId]);

  const handleDistribute = async (tokenId) => {
    setProcessingId(tokenId);
    try {
      await vendorService.markDistributed(tokenId);
      await fetchQueue();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to mark distributed');
    } finally {
      setProcessingId(null);
    }
  };

  const handleNoShow = async (tokenId) => {
    setProcessingId(tokenId);
    try {
      await vendorService.markNoShow(tokenId);
      await fetchQueue();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to mark no-show');
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) return <LoadingSpinner message="Fetching FCFS active token queue..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchQueue} />;

  const nextToken = queue.find(t => t.status === 'NEXT');
  const waitingTokens = queue.filter(t => t.status === 'WAITING');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-white font-mono">Live FCFS Token Queue</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time digital counter orders. Process the NEXT token; subsequent tokens move up automatically.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs font-bold text-slate-300">
            {queue.length} Total Tokens in Pipeline
          </span>
        </div>
      </div>

      {/* 1. NEXT TOKEN TO BE SERVED */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-amber-300 flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
          <span>Currently Serving Counter (NEXT Token)</span>
        </h2>

        {nextToken ? (
          <QueueItemCard
            token={nextToken}
            onDistribute={handleDistribute}
            onNoShow={handleNoShow}
            isProcessing={processingId === nextToken.id}
          />
        ) : (
          <div className="glass-panel rounded-2xl p-6 text-center text-slate-400 text-sm border border-slate-800">
            No token is currently called. The queue is waiting for new student orders.
          </div>
        )}
      </section>

      {/* 2. UPCOMING WAITING QUEUE IN STRICT FCFS ORDER */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            <span>Upcoming WAITING Queue ({waitingTokens.length})</span>
          </h2>
          <span className="text-xs text-slate-500 font-mono">Strict Timestamp Sequence</span>
        </div>

        {waitingTokens.length === 0 ? (
          <div className="glass-panel rounded-2xl p-6 text-center text-slate-400 text-sm border border-slate-800">
            No additional waiting tokens in the pipeline.
          </div>
        ) : (
          <div className="space-y-3">
            {waitingTokens.map((token, index) => (
              <div
                key={token.id}
                className="glass-panel rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-4 hover:border-slate-700 transition"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-xs font-bold text-slate-500 font-mono w-6">
                    #{index + 1}
                  </span>
                  <span className="text-xl font-black text-indigo-300 font-mono">
                    #{token.tokenNumber}
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-sm">
                      {token.foodName} {token.quantity > 1 ? `(x${token.quantity})` : ''}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {token.studentName} • {token.studentEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 text-xs text-right">
                  <div>
                    <span className="text-slate-500 block">Est. Wait</span>
                    <span className="font-bold text-amber-300">{token.estimatedWait}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Booked</span>
                    <span className="font-mono text-slate-300">
                      {new Date(token.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <button
                    disabled={processingId === token.id}
                    onClick={() => handleNoShow(token.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-300 hover:text-white bg-rose-950/40 hover:bg-rose-600 border border-rose-500/30 transition shadow-sm"
                  >
                    Cancel / Remove Token
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
