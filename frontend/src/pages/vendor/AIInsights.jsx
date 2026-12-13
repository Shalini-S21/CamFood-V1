import React, { useState, useEffect } from 'react';
import { aiService } from '../../services/aiService';
import { AIInsightCard } from '../../components/vendor/AIInsightCard';
import { SalesChart } from '../../components/vendor/SalesChart';
import { QueueChart } from '../../components/vendor/QueueChart';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import {
  IconSparkles,
  IconTrendingUp,
  IconCpu,
  IconUtensils,
  IconFlame,
  IconClock
} from '../../components/common/Icons';

export const AIInsights = () => {
  const [hotFoods, setHotFoods] = useState(null);
  const [hotSnacks, setHotSnacks] = useState(null);
  const [demand, setDemand] = useState(null);
  const [queueIntel, setQueueIntel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAI = async () => {
    try {
      setLoading(true);
      const [foodsRes, snacksRes, demandRes, queueRes] = await Promise.all([
        aiService.getHotSales('FOOD'),
        aiService.getHotSales('SNACK'),
        aiService.getDemandPrediction(),
        aiService.getQueueInsights()
      ]);

      if (foodsRes.success) setHotFoods(foodsRes.data);
      if (snacksRes.success) setHotSnacks(snacksRes.data);
      if (demandRes.success) setDemand(demandRes.data);
      if (queueRes.success) setQueueIntel(queueRes.data);
    } catch (err) {
      setError('Unable to fetch AI intelligence data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAI();
  }, []);

  if (loading) return <LoadingSpinner message="Running Oracle AI analytics on canteen historical orders..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchAI} />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-indigo-500/30 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
          <IconSparkles className="w-4 h-4" />
          <span>Oracle AI Intelligence Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-mono">
          Vendor AI Insights & Forecasting
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
          Real-time order aggregation and predictive demand forecasting. Deterministic queue logic remains in Spring Boot, while AI delivers actionable preparation guidance.
        </p>
      </div>

      {/* AI MODULE 3: DEMAND PREDICTION (Quantity recommendations) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <IconTrendingUp className="w-5 h-5 text-indigo-400" />
            <span>AI Module 3 - Demand Prediction</span>
          </h2>
          <span className="text-xs text-indigo-400 font-semibold">Kitchen Preparation Forecast</span>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-indigo-500/20 shadow-xl space-y-4">
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex items-start space-x-3">
            <IconSparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                Actionable AI Recommendation
              </span>
              <p className="text-sm font-bold text-white mt-0.5">
                "{demand?.vendorPreparationRecommendation || 'Prepare approximately 65 quantity of Chicken Rice and 52 quantity of Fried Rice.'}"
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {demand?.predictions?.map((item) => (
              <div key={item.foodItemId} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{item.category}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      item.demandLevel === 'Surge' ? 'bg-rose-500/20 text-rose-300' :
                      item.demandLevel === 'High' ? 'bg-amber-500/20 text-amber-300' :
                      'bg-slate-800 text-slate-300'
                    }`}>
                      {item.demandLevel} Demand
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm mt-1">{item.foodName}</h4>
                  <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">{item.rationale}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Target Quantity:</span>
                  <span className="font-mono text-base font-black text-indigo-300">
                    ~{item.recommendedPortions} quantity
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI MODULE 4: QUEUE INTELLIGENCE */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <IconCpu className="w-5 h-5 text-amber-400" />
            <span>AI Module 4 - Queue Intelligence</span>
          </h2>
          <span className="text-xs text-amber-400 font-semibold">Peak Period & Bottleneck Analysis</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 lg:col-span-1 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                Live Queue Dynamics
              </span>
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400 block">Identified Peak Window</span>
                  <span className="text-base font-extrabold text-amber-300 font-mono mt-0.5 block">
                    {queueIntel?.peakPeriodWindow}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400 block">Queue Pressure Level</span>
                  <span className="text-base font-extrabold text-indigo-300 font-mono mt-0.5 block">
                    {queueIntel?.currentQueueLevel}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400 block">Dynamic Waiting Estimation</span>
                  <span className="text-base font-extrabold text-emerald-300 font-mono mt-0.5 block">
                    {queueIntel?.estimatedWaitRange}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-1.5 text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              <IconSparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>{queueIntel?.smartRecommendation}</p>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 border border-slate-800 lg:col-span-2 shadow-xl">
            <QueueChart
              hourlyDistribution={queueIntel?.hourlyDistribution}
              peakWindow={queueIntel?.peakPeriodWindow}
            />
          </div>
        </div>
      </section>

      {/* AI MODULES 1 & 2: HOT-SALE FOOD & SNACKS WITH CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI 1: HOT-SALE FOOD */}
        <section className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <IconUtensils className="w-5 h-5 text-indigo-400" />
              <span>AI Module 1 - Hot-Sale Food Analysis</span>
            </h3>
            <span className="text-[10px] font-bold text-indigo-300 bg-indigo-500/20 px-2.5 py-0.5 rounded-full border border-indigo-500/30">
              Top 3 Meals
            </span>
          </div>

          <SalesChart data={hotFoods?.rankings || []} title="Top Meals Daily Volume" />

          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            {hotFoods?.rankings?.map((item) => (
              <div key={item.rank} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-900/80">
                <span className="font-semibold text-white">#{item.rank} {item.foodName}</span>
                <div className="text-right">
                  <span className="font-mono font-bold text-indigo-300">{item.orderCount} orders</span>
                  <span className="text-[10px] text-slate-500 ml-2">{item.popularityTrend}</span>
                </div>
              </div>
            ))}
          </div>

          {hotFoods?.aiAnalysisSummary && (
            <div className="flex items-start space-x-1.5 text-xs text-slate-400 bg-slate-900/40 p-3 rounded-xl">
              <IconSparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <p>{hotFoods.aiAnalysisSummary}</p>
            </div>
          )}
        </section>

        {/* AI 2: HOT-SALE SNACKS */}
        <section className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <IconFlame className="w-5 h-5 text-emerald-400" />
              <span>AI Module 2 - Hot-Sale Snack Analysis</span>
            </h3>
            <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              Top 3 Snacks
            </span>
          </div>

          <SalesChart data={hotSnacks?.rankings || []} title="Top Snacks Daily Volume" />

          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            {hotSnacks?.rankings?.map((item) => (
              <div key={item.rank} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-900/80">
                <span className="font-semibold text-white">#{item.rank} {item.foodName}</span>
                <div className="text-right">
                  <span className="font-mono font-bold text-emerald-300">{item.orderCount} orders</span>
                  <span className="text-[10px] text-slate-500 ml-2">{item.popularityTrend}</span>
                </div>
              </div>
            ))}
          </div>

          {hotSnacks?.aiAnalysisSummary && (
            <div className="flex items-start space-x-1.5 text-xs text-slate-400 bg-slate-900/40 p-3 rounded-xl">
              <IconSparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>{hotSnacks.aiAnalysisSummary}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
