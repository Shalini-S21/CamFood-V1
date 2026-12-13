import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { LoadingSpinner } from '../../components/common/Feedback';
import {
  IconUser,
  IconSparkles,
  IconCheck,
  IconCheckCircle,
  IconUtensils,
  IconFlame,
  IconZap,
  IconDollarSign,
  IconGraduationCap,
  IconShield
} from '../../components/common/Icons';

export const StudentProfile = () => {
  const { user, updateUser } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [prefVegetarian, setPrefVegetarian] = useState(1);
  const [prefSpicy, setPrefSpicy] = useState(1);
  const [prefSouthIndian, setPrefSouthIndian] = useState(1);
  const [prefHealthy, setPrefHealthy] = useState(1);
  const [prefBudget, setPrefBudget] = useState(1);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await studentService.getProfile();
        if (res.success && res.data) {
          const p = res.data;
          setFullName(p.fullName || user?.fullName || '');
          setPrefVegetarian(p.prefVegetarian ?? 1);
          setPrefSpicy(p.prefSpicy ?? 1);
          setPrefSouthIndian(p.prefSouthIndian ?? 1);
          setPrefHealthy(p.prefHealthy ?? 1);
          setPrefBudget(p.prefBudget ?? 1);
        }
      } catch (err) {
        console.error('Failed to load profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setErrorMsg(null);
      setSuccessMsg(null);

      const payload = {
        fullName: fullName.trim(),
        prefVegetarian: prefVegetarian ? 1 : 0,
        prefSpicy: prefSpicy ? 1 : 0,
        prefSouthIndian: prefSouthIndian ? 1 : 0,
        prefHealthy: prefHealthy ? 1 : 0,
        prefBudget: prefBudget ? 1 : 0,
      };

      const res = await studentService.updateProfile(payload);
      if (res.success && res.data) {
        updateUser({
          fullName: res.data.fullName,
        });
        setSuccessMsg('Profile & food taste preferences updated! Your ML recommendations have been personalized.');
        setTimeout(() => setSuccessMsg(null), 5000);
      } else {
        setErrorMsg(res.message || 'Failed to update profile');
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading your student profile & taste preferences..." />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">Student Profile & Taste Matrix</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Customize your food interests so the AI Recommender and your order history accurately suggest top 3 meals.
        </p>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center space-x-3 animate-fade-in shadow-lg shadow-emerald-500/10">
          <IconCheckCircle className="w-5 h-5 shrink-0 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center space-x-3 animate-fade-in">
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Profile Overview Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-indigo-600/30">
              {fullName?.charAt(0) || user?.fullName?.charAt(0) || 'S'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{fullName || user?.fullName || 'Student'}</h2>
              <p className="text-xs text-slate-400 font-mono">{user?.email}</p>
              <div className="flex items-center space-x-2 mt-1.5">
                <span className="inline-flex items-center space-x-1 text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  <IconShield className="w-3 h-3" />
                  <span>Verified Student</span>
                </span>
                <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  {user?.collegeCode || 'KCE'} Campus
                </span>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-400 sm:text-right">
            <span className="text-slate-500 block">Affiliated College</span>
            <span className="font-bold text-slate-200">{user?.collegeName || 'CampusFlow College'}</span>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          {/* Edit Basic Info */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center space-x-2">
              <IconUser className="w-4 h-4 text-indigo-400" />
              <span>Personal Information</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Institutional Email</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-slate-400 text-sm font-mono cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* AI Food Taste Preferences */}
          <div className="pt-4 border-t border-slate-800/80">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-purple-300 uppercase tracking-wider flex items-center space-x-2">
                <IconSparkles className="w-4 h-4 text-purple-400" />
                <span>Food Interests & Taste Profile (Used by ML Recommender)</span>
              </h3>
              <span className="text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 font-semibold">
                AI Vector Input
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-5">
              Select your dietary interests. The Python ML model calculates cosine similarity by combining these 5 interests with your past orders to recommend exactly 3 food items.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. Vegetarian */}
              <div
                onClick={() => setPrefVegetarian(prefVegetarian ? 0 : 1)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                  prefVegetarian
                    ? 'bg-emerald-950/20 border-emerald-500/50 shadow-md shadow-emerald-500/5'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-70'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2.5 rounded-xl ${prefVegetarian ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                    <IconUtensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">🥗 Vegetarian Preference</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {prefVegetarian ? 'Focus on purely vegetarian options' : 'Include both veg & non-vegetarian foods'}
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                  prefVegetarian ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold' : 'border-slate-700'
                }`}>
                  {prefVegetarian ? <IconCheck className="w-4 h-4" /> : null}
                </div>
              </div>

              {/* 2. Spicy Flavors */}
              <div
                onClick={() => setPrefSpicy(prefSpicy ? 0 : 1)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                  prefSpicy
                    ? 'bg-rose-950/20 border-rose-500/50 shadow-md shadow-rose-500/5'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-70'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2.5 rounded-xl ${prefSpicy ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-400'}`}>
                    <IconFlame className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">🌶️ Spicy & Masala</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {prefSpicy ? 'Loves spicy dishes, masala curries & biryanis' : 'Prefers mild and non-spicy flavors'}
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                  prefSpicy ? 'bg-rose-500 border-rose-400 text-white font-bold' : 'border-slate-700'
                }`}>
                  {prefSpicy ? <IconCheck className="w-4 h-4" /> : null}
                </div>
              </div>

              {/* 3. South Indian Cuisine */}
              <div
                onClick={() => setPrefSouthIndian(prefSouthIndian ? 0 : 1)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                  prefSouthIndian
                    ? 'bg-amber-950/20 border-amber-500/50 shadow-md shadow-amber-500/5'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-70'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2.5 rounded-xl ${prefSouthIndian ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-400'}`}>
                    <IconGraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">🍛 South Indian Cuisine</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {prefSouthIndian ? 'Dosas, Idlis, Pongal, Meals, Sambar & Curd Rice' : 'General & multi-cuisine foods'}
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                  prefSouthIndian ? 'bg-amber-500 border-amber-400 text-slate-950 font-bold' : 'border-slate-700'
                }`}>
                  {prefSouthIndian ? <IconCheck className="w-4 h-4" /> : null}
                </div>
              </div>

              {/* 4. Healthy / Diet */}
              <div
                onClick={() => setPrefHealthy(prefHealthy ? 0 : 1)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                  prefHealthy
                    ? 'bg-indigo-950/20 border-indigo-500/50 shadow-md shadow-indigo-500/5'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-70'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2.5 rounded-xl ${prefHealthy ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400'}`}>
                    <IconZap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">🥑 Healthy & Wholesome</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {prefHealthy ? 'Steamed, low-oil nutritious meals' : 'All food types including snacks & fast-food'}
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                  prefHealthy ? 'bg-indigo-500 border-indigo-400 text-white font-bold' : 'border-slate-700'
                }`}>
                  {prefHealthy ? <IconCheck className="w-4 h-4" /> : null}
                </div>
              </div>

              {/* 5. Budget Friendly */}
              <div
                onClick={() => setPrefBudget(prefBudget ? 0 : 1)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between sm:col-span-2 ${
                  prefBudget
                    ? 'bg-cyan-950/20 border-cyan-500/50 shadow-md shadow-cyan-500/5'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-70'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2.5 rounded-xl ${prefBudget ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-400'}`}>
                    <IconDollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">💰 Budget Friendly (Pocket Saver)</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {prefBudget ? 'Prioritizes value-for-money meals under ₹80' : 'No price constraints on recommendations'}
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                  prefBudget ? 'bg-cyan-500 border-cyan-400 text-slate-950 font-bold' : 'border-slate-700'
                }`}>
                  {prefBudget ? <IconCheck className="w-4 h-4" /> : null}
                </div>
              </div>
            </div>
          </div>

          {/* Save Action */}
          <div className="flex items-center justify-end pt-4 border-t border-slate-800">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/25 transition-all flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Saving Taste Profile...</span>
                </>
              ) : (
                <>
                  <IconSparkles className="w-4 h-4" />
                  <span>Save Profile & Food Interests</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* AI Mechanics Explanation Card */}
      <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 space-y-3">
        <h4 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
          <IconSparkles className="w-4 h-4 text-purple-400" />
          <span>How CampusFlow AI Recommends Food</span>
        </h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          The ML engine combines your selected <strong>Food Interests (60% weight)</strong> with your <strong>Token Order History (40% weight)</strong> to build a 5-dimensional taste vector. A Python cosine similarity model matches this vector with available menu items at your college canteens to deliver <strong>exactly 3 top matched foods</strong> with real-time similarity percentages.
        </p>
      </div>
    </div>
  );
};
