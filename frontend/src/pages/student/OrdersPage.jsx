import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/studentService';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await studentService.getOrders();
      if (res.success) {
        setOrders(res.data);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Unable to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <LoadingSpinner message="Loading orders history..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchOrders} />;

  const activeOrders = orders.filter(o => o.status === 'WAITING' || o.status === 'NEXT');
  const historyOrders = orders.filter(o => o.status === 'DISTRIBUTED' || o.status === 'CANCELLED');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white font-mono">My Digital Orders</h1>
        <p className="text-xs text-slate-400 mt-1">
          Track active queues and view past collected tokens.
        </p>
      </div>

      {/* Active Orders Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Active Orders ({activeOrders.length})</span>
          </h2>
        </div>

        {activeOrders.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-slate-400 text-sm border border-slate-800">
            No active tokens in queue. Ready for lunch or snacks? Book a token!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeOrders.map((order) => (
              <div key={order.id} className="glass-panel rounded-2xl p-5 border border-indigo-500/30">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="font-mono text-xl font-black text-white">#{order.tokenNumber}</span>
                  <StatusBadge status={order.status} />
                </div>
                <div className="mt-3 space-y-1 text-sm">
                  <p className="font-bold text-white">{order.foodName} {order.quantity > 1 ? `(x${order.quantity})` : ''}</p>
                  <p className="text-xs text-indigo-300">{order.canteenName}</p>
                  <p className="text-xs text-slate-400">Booked at: {new Date(order.createdAt).toLocaleTimeString()}</p>
                  <p className="text-xs font-bold text-amber-300">Wait: {order.estimatedWait || '3-6 mins'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Order History Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span>Order History</span>
          </h2>
        </div>

        {historyOrders.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-slate-400 text-sm border border-slate-800">
            No past order history yet.
          </div>
        ) : (
          <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/90 text-xs uppercase font-bold text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-5 py-3">Token #</th>
                    <th className="px-5 py-3">Food Item</th>
                    <th className="px-5 py-3">Canteen</th>
                    <th className="px-5 py-3">Total</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Date / Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {historyOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-900/50 transition">
                      <td className="px-5 py-3.5 font-mono font-bold text-white">#{order.tokenNumber}</td>
                      <td className="px-5 py-3.5 font-semibold text-white">
                        {order.foodName} {order.quantity > 1 ? `(x${order.quantity})` : ''}
                      </td>
                      <td className="px-5 py-3.5 text-slate-400 text-xs">{order.canteenName}</td>
                      <td className="px-5 py-3.5 font-mono text-emerald-400 font-semibold">
                        ₹{parseFloat(order.totalAmount || 0).toFixed(2)}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-5 py-3.5 text-xs text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString()} {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
