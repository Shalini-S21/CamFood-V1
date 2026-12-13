import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';

export const CollegeManager = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchColleges = async () => {
    try {
      setLoading(true);
      const res = await adminService.getDashboard();
      if (res.success) {
        setData(res.data);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Unable to load colleges configuration');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  if (loading) return <LoadingSpinner message="Loading institutional configurations..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchColleges} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white font-mono">Colleges & Canteens Manager</h1>
        <p className="text-xs text-slate-400 mt-1">
          Institutional email domain registry and physical canteen counter assignment.
        </p>
      </div>

      <div className="space-y-6">
        {data?.colleges?.map((col) => (
          <div key={col.collegeId} className="glass-panel rounded-3xl p-6 border border-slate-800 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
              <div>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                  Code: {col.code}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{col.name}</h3>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-400">Institutional Domain:</span>
                <span className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-indigo-300 font-mono text-xs font-bold">
                  @{col.domain}
                </span>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-300 block mb-3">
                Assigned Canteens ({col.canteens?.length || 0})
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {col.canteens?.map((can) => (
                  <div key={can.id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{can.name}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{can.locationDesc}</p>
                      <div className="mt-2 flex items-center space-x-2 text-[11px] text-slate-400">
                        <span>Vendor Terminal:</span>
                        <span className="text-emerald-400 font-semibold">{can.vendorName}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        ACTIVE
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
