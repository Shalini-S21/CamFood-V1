import React from 'react';
import { useAuth } from '../../context/AuthContext';

export const VendorProfile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white font-mono">Vendor Terminal Profile</h1>
        <p className="text-xs text-slate-400 mt-1">Assigned physical canteen counter credentials.</p>
      </div>

      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center space-x-4 border-b border-slate-800 pb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-emerald-600/30">
            {user?.fullName?.charAt(0) || 'V'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user?.fullName || 'Vendor'}</h2>
            <p className="text-xs text-slate-400">{user?.email}</p>
            <span className="inline-block mt-1 text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Assigned Counter Terminal
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80">
            <span className="text-xs text-slate-400 block">Assigned Canteen</span>
            <p className="font-bold text-white mt-1">{user?.assignedCanteenName || 'KCE Canteen 1'}</p>
            <span className="text-[10px] text-indigo-400 font-semibold">{user?.collegeName || 'KCE'} Campus</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80">
            <span className="text-xs text-slate-400 block">Authorization Isolation</span>
            <p className="font-mono text-sm text-emerald-300 font-semibold mt-1">Canteen-Level Locked</p>
            <span className="text-[10px] text-slate-400">Cannot modify other canteens</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80">
            <span className="text-xs text-slate-400 block">Role</span>
            <p className="font-bold text-white mt-1">VENDOR</p>
            <span className="text-[10px] text-slate-400">Queue Processing, Food CRUD, AI Insights</span>
          </div>
        </div>
      </div>
    </div>
  );
};
