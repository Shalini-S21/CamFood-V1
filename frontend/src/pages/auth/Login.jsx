import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DominosLogo } from '../../components/common/DominosLogo';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login({ email, password });
    if (res.success) {
      if (res.user.role === 'STUDENT') navigate('/student/dashboard');
      else if (res.user.role === 'VENDOR') navigate('/vendor/dashboard');
      else if (res.user.role === 'ADMIN') navigate('/admin/dashboard');
    } else {
      setError(res.message);
    }
  };

  const setDemoUser = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <div className="glass-panel rounded-3xl p-8 border border-slate-800 shadow-2xl">
      <div className="text-center mb-6">
        <DominosLogo className="w-14 h-14 mx-auto mb-3" />
        <h2 className="text-2xl font-black text-white font-mono">Sign in to CamFood</h2>
        <p className="text-xs text-slate-400 mt-1">Multi-College Digital Canteen System</p>
      </div>

      {error && (
        <div className="p-3 mb-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Institutional / Account Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. shalini@kce.ac.in"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition shadow-lg shadow-indigo-600/30"
        >
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>

      {/* Quick Demo Accounts */}
      <div className="mt-6 pt-5 border-t border-slate-800/80">
        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block text-center mb-2">
          Demo Quick Sign-In (1-Click Fill)
        </span>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setDemoUser('shalini@kce.ac.in', 'password123')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-center transition"
          >
            <span className="text-[11px] font-bold text-indigo-300 block">Student</span>
            <span className="text-[9px] text-slate-400 block truncate">KCE</span>
          </button>
          <button
            type="button"
            onClick={() => setDemoUser('vendor1.kce@kce.ac.in', 'password123')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-center transition"
          >
            <span className="text-[11px] font-bold text-emerald-300 block">Vendor</span>
            <span className="text-[9px] text-slate-400 block truncate">Canteen 1</span>
          </button>
          <button
            type="button"
            onClick={() => setDemoUser('admin@campusflow.edu', 'password123')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-center transition"
          >
            <span className="text-[11px] font-bold text-amber-300 block">Admin</span>
            <span className="text-[9px] text-slate-400 block truncate">System</span>
          </button>
        </div>
      </div>

      <div className="mt-6 text-center text-xs text-slate-400">
        New Student?{' '}
        <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-2">
          Register with College Email
        </Link>
      </div>
    </div>
  );
};
