import React, { useState, useEffect } from 'react';
import { vendorService } from '../../services/vendorService';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';

export const OrderHistory = () => {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await vendorService.getOrderHistory();
      if (res.success) {
        setHistory(res.data);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Unable to load canteen order history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  if (loading) return <LoadingSpinner message="Loading historical token dispatches..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchHistory} />;

  const filteredHistory = history.filter(o => {
    if (filter === 'ALL') return true;
    return o.status === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-white font-mono">Canteen Order History</h1>
          <p className="text-xs text-slate-400 mt-1">
            Archived records of completed distributions and cancelled no-show tokens.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          {['ALL', 'DISTRIBUTED', 'CANCELLED'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                filter === f
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filteredHistory.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-slate-400 text-sm border border-slate-800">
          No records match the current filter.
        </div>
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/90 text-xs uppercase font-bold text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Token #</th>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Food Item</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Ordered At</th>
                  <th className="px-5 py-3.5">Resolved At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/40 transition">
                    <td className="px-5 py-4 font-mono font-bold text-white">#{item.tokenNumber}</td>
                    <td className="px-5 py-4">
                      <span className="font-semibold text-white block">{item.studentName}</span>
                      <span className="text-[11px] text-slate-400 block">{item.studentEmail}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-medium text-white">{item.foodName}</span>
                      {item.quantity > 1 && <span className="text-xs text-slate-400 ml-1">x{item.quantity}</span>}
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-emerald-400">
                      ₹{parseFloat(item.totalAmount || 0).toFixed(2)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-400">
                      {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-400">
                      {item.distributedAt 
                        ? new Date(item.distributedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : item.cancelledAt 
                          ? new Date(item.cancelledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                          : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
