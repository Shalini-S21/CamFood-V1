import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { IconLogOut, IconChevronDown, IconUser, IconGraduationCap, IconUtensils, IconBuilding } from './Icons';
import logoImg from '../../assets/logo.png';

export const Navbar = () => {
  const { user, logout, login } = useAuth();
  const navigate = useNavigate();
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleQuickSwitch = async (email, password) => {
    await login({ email, password });
    setShowRoleSwitcher(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <Link to="/" className="flex items-center space-x-2.5">
            <img src={logoImg} alt="CamFood Logo" className="w-9 h-9 object-contain rounded-lg" />
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-white font-mono leading-none">CamFood</span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">CampusFlow Multi-College</span>
            </div>
          </Link>
        </div>

        {/* Right Section: College Badge, User Profile & Quick Demo Switcher */}
        <div className="flex items-center space-x-3">
          {/* Institutional College Tag */}
          {user?.collegeName && (
            <div className="hidden md:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
              <span className="font-semibold text-white">{user.collegeCode || 'COLLEGE'}:</span>
              <span className="text-slate-400 truncate max-w-[200px]">{user.collegeName}</span>
            </div>
          )}

          {/* Quick Demo Switcher Button */}
          <div className="relative">
            <button
              onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-indigo-500/30 transition flex items-center space-x-1"
            >
              <span>Demo Persona</span>
              <IconChevronDown className="w-3.5 h-3.5" />
            </button>

            {showRoleSwitcher && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-3 z-50 animate-fade-in text-xs space-y-1">
                <div className="px-2 py-1.5 font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                  Switch Demo Account (Quick Test)
                </div>
                <button
                  onClick={() => handleQuickSwitch('shalini@kce.ac.in', 'password123')}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800 text-white transition flex flex-col"
                >
                  <div className="flex items-center space-x-1.5">
                    <IconGraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="font-semibold text-indigo-300">Shalini S (Student)</span>
                  </div>
                  <span className="text-slate-400 text-[10px] pl-5">KCE - shalini@kce.ac.in</span>
                </button>
                <button
                  onClick={() => handleQuickSwitch('vendor1.kce@kce.ac.in', 'password123')}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800 text-white transition flex flex-col"
                >
                  <div className="flex items-center space-x-1.5">
                    <IconUtensils className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-semibold text-emerald-300">KCE Canteen 1 Vendor</span>
                  </div>
                  <span className="text-slate-400 text-[10px] pl-5">Vendor - vendor1.kce@kce.ac.in</span>
                </button>
                <button
                  onClick={() => handleQuickSwitch('admin@campusflow.edu', 'password123')}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800 text-white transition flex flex-col"
                >
                  <div className="flex items-center space-x-1.5">
                    <IconBuilding className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold text-amber-300">System Admin</span>
                  </div>
                  <span className="text-slate-400 text-[10px] pl-5">Multi-College - admin@campusflow.edu</span>
                </button>
              </div>
            )}
          </div>

          {/* User Role Tag */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-white leading-tight">{user?.fullName || 'User'}</p>
              <span className="text-[10px] font-semibold text-indigo-400 tracking-wider uppercase">
                {user?.role}
              </span>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-300 border border-slate-800 hover:border-rose-500/30 transition"
            >
              <IconLogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
