import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DominosLogo } from '../../components/common/DominosLogo';

export const StudentRegister = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  // Dynamic College Detection based on domain
  const getDetectedCollege = () => {
    if (!email.includes('@')) return null;
    const domain = email.substring(email.lastIndexOf('@') + 1).toLowerCase();
    if (domain === 'kce.ac.in') {
      return { code: 'KCE', name: 'Karpagam College of Engineering' };
    } else if (domain === 'kit.ac.in') {
      return { code: 'KIT', name: 'Karpagam Institute of Technology' };
    } else if (domain === 'kahe.edu.in') {
      return { code: 'KAHE', name: 'Karpagam Academy of Higher Education' };
    }
    return null;
  };

  const detected = getDetectedCollege();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!detected) {
      setError('Please provide a valid college email: @kce.ac.in, @kit.ac.in, or @kahe.edu.in');
      return;
    }

    const res = await register({ fullName, email, password });
    if (res.success) {
      navigate('/student/dashboard');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-8 border border-slate-800 shadow-2xl">
      <div className="text-center mb-6">
        <DominosLogo className="w-14 h-14 mx-auto mb-3" />
        <h2 className="text-2xl font-black text-white font-mono">Student Registration</h2>
        <p className="text-xs text-slate-400 mt-1">
          Your college is automatically mapped from your institutional email.
        </p>
      </div>

      {error && (
        <div className="p-3 mb-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Shalini S"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">College Email Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. yourname@kce.ac.in"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
          
          {/* Real-time Domain Feedback */}
          {detected ? (
            <div className="mt-2 p-2.5 rounded-xl bg-indigo-950/50 border border-indigo-500/30 flex items-center space-x-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-300">Verified Campus:</span>
              <span className="font-bold text-white">{detected.name} ({detected.code})</span>
            </div>
          ) : email.includes('@') ? (
            <p className="mt-1 text-[11px] text-amber-400">
              Domain not recognized. Must end with @kce.ac.in, @kit.ac.in, or @kahe.edu.in
            </p>
          ) : null}
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Confirm Password</label>
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !detected}
          className={`w-full py-3 rounded-xl text-sm font-bold text-white transition shadow-lg ${
            !detected 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30'
          }`}
        >
          {loading ? 'Creating Student Account...' : 'Register as Student'}
        </button>
      </form>

      <div className="mt-6 text-center text-xs text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-2">
          Sign In
        </Link>
      </div>
    </div>
  );
};
