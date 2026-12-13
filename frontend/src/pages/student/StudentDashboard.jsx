import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../../services/studentService';
import { websocketService } from '../../services/websocketService';
import { CanteenCard } from '../../components/student/CanteenCard';
import { TokenCard } from '../../components/student/TokenCard';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { useAuth } from '../../context/AuthContext';
import {
  IconGraduationCap,
  IconTicket,
  IconBuilding,
  IconUtensils,
  IconFlame,
  IconSparkles,
  IconArrowRight,
  IconCheck
} from '../../components/common/Icons';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await studentService.getDashboard();
      if (res.success) {
        setDashboard(res.data);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect to CampusFlow server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();

    // Subscribe to WebSocket updates for each canteen in student's college
    if (dashboard?.canteens) {
      dashboard.canteens.forEach((canteen) => {
        websocketService.subscribeToCanteenQueue(canteen.id, (update) => {
          console.log('[Student Dashboard WS] Received update:', update);
          studentService.getDashboard().then((res) => {
            if (res.success) setDashboard(res.data);
          });
        });
      });
    }
  }, [user?.collegeId]);

  if (loading) return <LoadingSpinner message="Loading your college canteen counters & queue times..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchDashboard} />;
  if (!dashboard) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-indigo-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
            <IconGraduationCap className="w-4 h-4" />
            <span>{dashboard.collegeName}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Welcome, {user?.fullName || 'Student'}!
          </h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Order food digitally on an FCFS queue, track waiting times in real-time, and get AI recommendations.
          </p>
        </div>
      </div>

      {/* MY ACTIVE TOKEN (Top Priority if student has one) */}
      {dashboard.activeToken && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <IconTicket className="w-5 h-5 text-indigo-400" />
              <span>My Active Token</span>
            </h2>
            <span className="text-xs text-indigo-400 font-semibold">Live Queue Tracking</span>
          </div>
          <TokenCard
            token={dashboard.activeToken}
            onCancelled={() => fetchDashboard()}
          />
        </section>
      )}

      {/* 1. WAITING TOKEN COUNT FOR EACH CANTEEN (Strict College Isolation) */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <IconBuilding className="w-5 h-5 text-indigo-400" />
              <span>{dashboard.collegeCode} Canteen Queues</span>
            </h2>
            <p className="text-xs text-slate-400">
              Only displaying canteens belonging to {dashboard.collegeName}
            </p>
          </div>
          <Link
            to="/student/canteens"
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
          >
            <span>View Canteens</span>
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {dashboard.canteens?.map((canteen) => (
            <CanteenCard key={canteen.id} canteen={canteen} />
          ))}
        </div>
      </section>

      {/* 4. RECOMMENDED FOR YOU (Python ML Model Integration) */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-purple-500/30 shadow-2xl relative overflow-hidden bg-gradient-to-br from-slate-900/90 via-purple-950/20 to-slate-900/90">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold shadow-lg shadow-purple-500/10">
              <IconSparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white tracking-wide">RECOMMENDED FOR YOU</h3>
              <p className="text-xs text-purple-300/80">AI-powered cosine similarity based on your tastes & past orders</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Link
              to="/student/profile"
              className="text-xs font-semibold text-purple-300 hover:text-white bg-purple-500/20 hover:bg-purple-500/30 px-3 py-1.5 rounded-xl border border-purple-500/30 transition flex items-center space-x-1"
            >
              <span>Edit Taste Profile</span>
              <IconArrowRight className="w-3 h-3" />
            </Link>
            <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wider bg-purple-500/15 px-2.5 py-1.5 rounded-full border border-purple-500/30">
              ML Matched (Top 3)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dashboard.mlRecommendations?.items?.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/20 hover:border-purple-500/50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider bg-purple-500/10 px-2 py-0.5 rounded">
                    {item.category || 'FOOD'}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    ₹{item.price ? item.price.toFixed(2) : '75.00'}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-purple-300 transition">
                  {item.foodName}
                </h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {item.description || 'Recommended to match your preferred taste profile.'}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-400 flex items-center space-x-1">
                  <IconCheck className="w-3.5 h-3.5 text-purple-400" />
                  <span>{item.similarity ? `${Math.round(item.similarity * 100)}% Match` : 'Top Match'}</span>
                </span>
                <Link
                  to="/student/canteens"
                  className="text-xs font-bold text-purple-400 hover:text-purple-300 flex items-center space-x-1"
                >
                  <span>Order</span>
                  <IconArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {dashboard.mlRecommendations?.reason && (
          <div className="mt-4 text-xs text-slate-400 flex items-center space-x-2 bg-purple-950/30 p-3 rounded-xl border border-purple-500/20">
            <IconSparkles className="w-4 h-4 text-purple-400 shrink-0" />
            <span>{dashboard.mlRecommendations.reason}</span>
          </div>
        )}
      </section>

      {/* 2 & 3. TOP 3 FOOD ITEMS & TOP 3 SNACK ITEMS OF THE DAY */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 2. TOP 3 FOOD ITEMS OF THE DAY */}
        <section className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                <IconUtensils className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">TOP 3 FOOD OF THE DAY</h3>
                <p className="text-[11px] text-slate-400">Highest daily meal orders</p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider bg-indigo-500/10 px-2 py-1 rounded-md border border-indigo-500/20">
              Daily Top 3
            </span>
          </div>

          <div className="space-y-3">
            {dashboard.hotSaleFoods?.rankings?.map((item) => (
              <div
                key={item.rank}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-indigo-500/40 transition"
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                    item.rank === 1 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                    item.rank === 2 ? 'bg-slate-700/50 text-slate-200' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {item.rank}
                  </span>
                  <span className="font-bold text-white text-sm">{item.foodName}</span>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-indigo-300 font-mono">
                    {item.orderCount} orders
                  </span>
                  <span className="text-[10px] text-slate-500 block">{item.popularityTrend}</span>
                </div>
              </div>
            ))}
          </div>

          {dashboard.hotSaleFoods?.aiAnalysisSummary && (
            <div className="mt-4 flex items-start space-x-2 text-xs text-slate-400 bg-slate-900/40 p-3 rounded-xl border border-slate-800/60">
              <IconSparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{dashboard.hotSaleFoods.aiAnalysisSummary}</p>
            </div>
          )}
        </section>

        {/* 3. TOP 3 SNACK ITEMS OF THE DAY */}
        <section className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <IconFlame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">TOP 3 SNACKS OF THE DAY</h3>
                <p className="text-[11px] text-slate-400">Highest daily snack orders</p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
              Daily Top 3
            </span>
          </div>

          <div className="space-y-3">
            {dashboard.hotSaleSnacks?.rankings?.map((item) => (
              <div
                key={item.rank}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-emerald-500/40 transition"
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                    item.rank === 1 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                    item.rank === 2 ? 'bg-slate-700/50 text-slate-200' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {item.rank}
                  </span>
                  <span className="font-bold text-white text-sm">{item.foodName}</span>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-300 font-mono">
                    {item.orderCount} orders
                  </span>
                  <span className="text-[10px] text-slate-500 block">{item.popularityTrend}</span>
                </div>
              </div>
            ))}
          </div>

          {dashboard.hotSaleSnacks?.aiAnalysisSummary && (
            <div className="mt-4 flex items-start space-x-2 text-xs text-slate-400 bg-slate-900/40 p-3 rounded-xl border border-slate-800/60">
              <IconSparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{dashboard.hotSaleSnacks.aiAnalysisSummary}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
