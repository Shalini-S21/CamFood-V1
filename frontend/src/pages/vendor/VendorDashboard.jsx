import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { vendorService } from '../../services/vendorService';
import { websocketService } from '../../services/websocketService';
import { QueueItemCard } from '../../components/vendor/QueueItemCard';
import { SalesChart } from '../../components/vendor/SalesChart';
import { QueueChart } from '../../components/vendor/QueueChart';
import { AIInsightCard } from '../../components/vendor/AIInsightCard';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { useAuth } from '../../context/AuthContext';
import {
  IconTrendingUp,
  IconCpu,
  IconSparkles,
  IconArrowRight
} from '../../components/common/Icons';

export const VendorDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  const fetchDashboard = async (isBackground = false) => {
    try {
      if (!isBackground) setLoading(true);
      setError(null);
      const res = await vendorService.getDashboard();
      if (res.success) {
        setData(res.data);
      } else {
        if (!data) setError(res.message || 'Failed to fetch vendor dashboard data');
      }
    } catch (err) {
      console.error('[VendorDashboard] Fetch error:', err);
      if (!data) {
        setError('Failed to fetch vendor dashboard data. Please verify your connection or click Retry.');
      }
    } finally {
      if (!isBackground) setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard(false);

    if (user?.assignedCanteenId) {
      const handleWsUpdate = (update) => {
        console.log('[Vendor Dashboard WS] Update:', update);
        fetchDashboard(true);
      };
      websocketService.subscribeToCanteenQueue(user.assignedCanteenId, handleWsUpdate);

      return () => {
        websocketService.unsubscribe(user.assignedCanteenId);
      };
    }
  }, [user?.assignedCanteenId]);

  const handleDistribute = async (tokenId) => {
    setProcessingId(tokenId);
    try {
      await vendorService.markDistributed(tokenId);
      await fetchDashboard();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to distribute token');
    } finally {
      setProcessingId(null);
    }
  };

  const handleNoShow = async (tokenId) => {
    setProcessingId(tokenId);
    try {
      await vendorService.markNoShow(tokenId);
      await fetchDashboard();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to mark no-show');
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) return <LoadingSpinner message="Loading canteen vendor metrics & live queue..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchDashboard} />;
  if (!data) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
            {data.collegeName} - Canteen Terminal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-mono mt-1">
            {data.canteenName}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            FCFS digital queue manager with automated 2-minute arrival guard.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/vendor/queue"
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30 flex items-center space-x-2"
          >
            <span>Process Full Queue</span>
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5 border border-slate-800">
          <span className="text-xs text-slate-400 block">Today's Orders</span>
          <p className="text-2xl font-black text-white font-mono mt-1">{data.todayTotalOrders}</p>
          <span className="text-[10px] text-emerald-400 mt-1 block">Live Daily Total</span>
        </div>

        <div className="glass-panel rounded-2xl p-5 border border-amber-500/20 bg-amber-950/10">
          <span className="text-xs text-slate-400 block">Active Waiting</span>
          <p className="text-2xl font-black text-amber-300 font-mono mt-1">{data.activeWaitingTokens}</p>
          <span className="text-[10px] text-amber-400 mt-1 block">In FCFS Pipeline</span>
        </div>

        <div className="glass-panel rounded-2xl p-5 border border-slate-800">
          <span className="text-xs text-slate-400 block">Distributed</span>
          <p className="text-2xl font-black text-emerald-400 font-mono mt-1">{data.distributedOrdersCount}</p>
          <span className="text-[10px] text-slate-400 mt-1 block">Successfully Collected</span>
        </div>

        <div className="glass-panel rounded-2xl p-5 border border-slate-800">
          <span className="text-xs text-slate-400 block">Avg Wait Speed</span>
          <p className="text-2xl font-black text-indigo-300 font-mono mt-1">~{data.averageWaitMinutes}m</p>
          <span className="text-[10px] text-slate-400 mt-1 block">Per Token Dispatch</span>
        </div>
      </div>

      {/* Current NEXT Token (Immediate Action) */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
            <span>Current Serving Counter (NEXT Token)</span>
          </h2>
          <span className="text-xs text-slate-400">Strict 2-Minute Student Arrival Rule</span>
        </div>

        {data.currentNextToken ? (
          <QueueItemCard
            token={data.currentNextToken}
            onDistribute={handleDistribute}
            onNoShow={handleNoShow}
            isProcessing={processingId === data.currentNextToken.id}
          />
        ) : (
          <div className="glass-panel rounded-2xl p-8 text-center text-slate-400 text-sm border border-slate-800">
            Counter is currently clear. No active token waiting to be served.
          </div>
        )}
      </section>

      {/* Analytics & Queue Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl">
          <SalesChart data={data.popularFood?.rankings || []} title="Popular Food Sales Velocity" />
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl">
          <QueueChart
            hourlyDistribution={data.queueIntelligence?.hourlyDistribution}
            peakWindow={data.queueIntelligence?.peakPeriodWindow}
          />
        </div>
      </div>

      {/* AI Insights Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AIInsightCard
          title="AI Demand Prediction"
          subtitle="Preparation quantity forecasts"
          icon={<IconTrendingUp className="w-5 h-5" />}
          badgeText="AI Prediction"
        >
          <p className="text-xs text-indigo-200 font-semibold bg-indigo-950/40 p-3 rounded-xl border border-indigo-500/20">
            {data.demandPrediction?.vendorPreparationRecommendation || 'Prepare standard batch volumes.'}
          </p>
          <div className="space-y-2 mt-3">
            {data.demandPrediction?.predictions?.slice(0, 3).map((p, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-900/60">
                <span className="text-white font-medium">{p.foodName}</span>
                <span className="font-mono font-bold text-amber-300">~{p.recommendedPortions} quantity</span>
              </div>
            ))}
          </div>
        </AIInsightCard>

        <AIInsightCard
          title="Queue Peak Intelligence"
          subtitle="Crowd analysis & dispatch optimization"
          icon={<IconCpu className="w-5 h-5" />}
          badgeText="AI Intelligence"
        >
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-slate-400">Peak Rush Period:</span>
              <span className="font-bold text-amber-300">{data.queueIntelligence?.peakPeriodWindow}</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-slate-400">Queue Intensity:</span>
              <span className="font-bold text-indigo-300">{data.queueIntelligence?.currentQueueLevel}</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-slate-400">Estimated Wait Range:</span>
              <span className="font-bold text-emerald-300">{data.queueIntelligence?.estimatedWaitRange}</span>
            </div>
          </div>
          <div className="mt-3 flex items-start space-x-1.5 text-[11px] text-slate-400">
            <IconSparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
            <p>{data.queueIntelligence?.smartRecommendation}</p>
          </div>
        </AIInsightCard>
      </div>
    </div>
  );
};
