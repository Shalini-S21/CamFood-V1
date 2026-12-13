import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { IconBuilding, IconLayers, IconUser, IconClock, IconShield } from '../../components/common/Icons';

export const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const res = await adminService.getDashboard();
      if (res.success) {
        setData(res.data);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Failed to fetch administrative metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  if (loading) return <LoadingSpinner message="Loading multi-college system telemetry..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchAdminData} />;
  if (!data) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
          Multi-College Administration Console
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-mono mt-1">
          CamFood System Overview
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Unified governance across Karpagam College of Engineering, Karpagam Institute of Technology, and Karpagam Academy of Higher Education.
        </p>
      </div>

      {/* Global System KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="glass-panel rounded-2xl p-4 border border-slate-800">
          <span className="text-[11px] text-slate-400 block">Colleges</span>
          <p className="text-2xl font-black text-white font-mono mt-1">{data.totalColleges}</p>
          <span className="text-[9px] text-indigo-400 block mt-0.5">KCE - KIT - KAHE</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-800">
          <span className="text-[11px] text-slate-400 block">Canteens</span>
          <p className="text-2xl font-black text-white font-mono mt-1">{data.totalCanteens}</p>
          <span className="text-[9px] text-indigo-400 block mt-0.5">5 Physical Counters</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-800">
          <span className="text-[11px] text-slate-400 block">Vendors</span>
          <p className="text-2xl font-black text-emerald-400 font-mono mt-1">{data.totalVendors}</p>
          <span className="text-[9px] text-slate-400 block mt-0.5">1-to-1 Canteen Lock</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-800">
          <span className="text-[11px] text-slate-400 block">Students</span>
          <p className="text-2xl font-black text-indigo-300 font-mono mt-1">{data.totalStudents}</p>
          <span className="text-[9px] text-slate-400 block mt-0.5">Domain Authenticated</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-800">
          <span className="text-[11px] text-slate-400 block">Today's Orders</span>
          <p className="text-2xl font-black text-amber-300 font-mono mt-1">{data.totalOrdersToday}</p>
          <span className="text-[9px] text-slate-400 block mt-0.5">FCFS Tokens</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-indigo-500/30 bg-indigo-950/20">
          <span className="text-[11px] text-indigo-300 block">Live Queue</span>
          <p className="text-2xl font-black text-white font-mono mt-1">{data.activeTokensSystemWide}</p>
          <span className="text-[9px] text-emerald-400 block mt-0.5">System-Wide Waiting</span>
        </div>
      </div>

      {/* Multi-College Structure Breakdown */}
      <section className="space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
          <IconBuilding className="w-5 h-5 text-amber-400" />
          <span>Institutional College Deployments</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {data.colleges?.map((college) => (
            <div key={college.collegeId} className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                      College Code: {college.code}
                    </span>
                    <h3 className="text-base font-bold text-white leading-tight mt-0.5">{college.name}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-900 border border-slate-800 text-indigo-300">
                    @{college.domain}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-800/80">
                    <span className="text-slate-400 block text-[10px]">Canteens</span>
                    <span className="font-bold text-white font-mono text-sm">{college.canteenCount} counters</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-800/80">
                    <span className="text-slate-400 block text-[10px]">Active Queue</span>
                    <span className="font-bold text-amber-300 font-mono text-sm">{college.activeTokens} tokens</span>
                  </div>
                </div>

                {/* Canteens List */}
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Canteen Counters
                  </span>
                  {college.canteens?.map((c) => (
                    <div key={c.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-white block">{c.name}</span>
                        <span className="text-[10px] text-slate-400">{c.vendorName}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold text-indigo-300">{c.activeTokenCount} waiting</span>
                        <span className="text-[10px] text-slate-500 block">{c.estimatedWaitRange}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>Domain Isolation Active</span>
                <span className="text-emerald-400 font-semibold">● Online</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
