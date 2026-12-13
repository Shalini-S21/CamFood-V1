import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/studentService';
import { CanteenCard } from '../../components/student/CanteenCard';
import { LoadingSpinner, ErrorMessage } from '../../components/common/Feedback';
import { useAuth } from '../../context/AuthContext';

export const CanteensPage = () => {
  const { user } = useAuth();
  const [canteens, setCanteens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCanteens = async () => {
    try {
      setLoading(true);
      const res = await studentService.getCanteens();
      if (res.success) {
        setCanteens(res.data);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Unable to fetch canteens for your college');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCanteens();
  }, []);

  if (loading) return <LoadingSpinner message="Loading canteens..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchCanteens} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-white font-mono">College Canteens</h1>
          <p className="text-xs text-slate-400 mt-1">
            Displaying all active canteen counters for <span className="text-indigo-400 font-semibold">{user?.collegeName}</span>
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
          {canteens.length} Active Counter{canteens.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {canteens.map((canteen) => (
          <CanteenCard key={canteen.id} canteen={canteen} />
        ))}
      </div>
    </div>
  );
};
