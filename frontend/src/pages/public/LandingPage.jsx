import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logoImg from '../../assets/logo.png';
import {
  IconZap,
  IconClock,
  IconShield,
  IconCpu,
  IconTrendingUp,
  IconGraduationCap,
  IconArrowRight,
  IconCheckCircle,
  IconBuilding,
  IconUtensils,
  IconTicket,
  IconUser,
  IconLayers
} from '../../components/common/Icons';

export const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'STUDENT') return '/student/dashboard';
    if (user.role === 'VENDOR') return '/vendor/dashboard';
    if (user.role === 'ADMIN') return '/admin/dashboard';
    return '/login';
  };

  const campuses = [
    { code: 'KCE', name: 'Karpagam College of Engineering', domain: 'kce.ac.in', canteens: '2 Active Canteens' },
    { code: 'KIT', name: 'Karpagam Institute of Technology', domain: 'kit.ac.in', canteens: '1 Active Canteen' },
    { code: 'KAHE', name: 'Karpagam Academy of Higher Education', domain: 'kahe.edu.in', canteens: '2 Active Canteens' },
  ];

  const features = [
    {
      icon: <IconZap className="w-6 h-6 text-indigo-400" />,
      title: 'FCFS Real-Time Token Queue',
      description: 'Strict first-come-first-serve digital token ordering with dynamic live queue positions and estimated arrival windows.'
    },
    {
      icon: <IconClock className="w-6 h-6 text-emerald-400" />,
      title: '2-Minute Smart Pickup Window',
      description: 'Eliminates physical counter crowding with automated readiness alerts and 120-second arrival verification protocols.'
    },
    {
      icon: <IconCpu className="w-6 h-6 text-cyan-400" />,
      title: 'AI-Powered Demand Prediction',
      description: 'Internal AI analytics forecasting hourly food demand, pre-prep portions, and peak period order volumes.'
    },
    {
      icon: <IconShield className="w-6 h-6 text-amber-400" />,
      title: 'Institutional Domain Isolation',
      description: 'Automated campus resolution via institutional email domains ensuring students access only their authorized college canteens.'
    },
    {
      icon: <IconTrendingUp className="w-6 h-6 text-rose-400" />,
      title: 'AI Hot-Sale Rankings',
      description: 'Real-time sales velocity tracking highlighting daily top 3 trending meals and snacks across campuses.'
    },
    {
      icon: <IconLayers className="w-6 h-6 text-violet-400" />,
      title: 'Role-Based Unified Portals',
      description: 'Dedicated enterprise workspaces engineered specifically for Students, Canteen Vendors, and Multi-Campus Administrators.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <Link to="/" className="flex items-center space-x-3">
            <img src={logoImg} alt="CamFood Logo" className="w-9 h-9 object-contain rounded-lg" />
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-white font-mono leading-none">CamFood</span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">CampusFlow Multi-College</span>
            </div>
          </Link>

          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <Link
                to={getDashboardPath()}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30 flex items-center space-x-1.5"
              >
                <span>Go to Dashboard</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-800 transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30 flex items-center space-x-1.5"
                >
                  <span>Student Register</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
          {/* Subtle Background Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />
          <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Tagline Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              <span>Next-Gen Multi-College Digital Canteen System</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
              Instant Food Token Queues with{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                AI Demand Intelligence
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Book digital tokens in seconds, track queue status in real time with strict FCFS ordering, and pick up food without standing in long canteen lines.
            </p>

            {/* Main Action CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition shadow-xl shadow-indigo-600/30 flex items-center space-x-2"
              >
                <span>Register with College Email</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-800 transition flex items-center space-x-2"
              >
                <span>Access Portal (Sign In)</span>
              </Link>
            </div>

            {/* Quick Portal Switcher Pills */}
            <div className="mt-12 max-w-2xl mx-auto p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
              <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider block mb-2.5">
                Explore Portals & Demo Accounts
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <Link
                  to="/login"
                  className="p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 text-left transition group"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <IconGraduationCap className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold text-white group-hover:text-indigo-300">Student Portal</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Order meals, track active tokens & wait times</p>
                </Link>

                <Link
                  to="/login"
                  className="p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 text-left transition group"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <IconUtensils className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white group-hover:text-emerald-300">Vendor Operations</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Manage queue, call tokens & view AI demand</p>
                </Link>

                <Link
                  to="/login"
                  className="p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 text-left transition group"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <IconBuilding className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-white group-hover:text-amber-300">System Admin</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Multi-college oversight & canteen controls</p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Supported Institutional Campuses */}
        <section className="py-14 border-y border-slate-800/60 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Multi-Campus Network</h2>
              <p className="text-xl font-bold text-white mt-1">Institutional Domain Authentication</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {campuses.map((camp) => (
                <div
                  key={camp.code}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-950 text-indigo-300 text-xs font-bold border border-indigo-800/40">
                        {camp.code}
                      </span>
                      <span className="text-xs font-mono text-slate-400">@{camp.domain}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white mt-2">{camp.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{camp.canteens}</p>
                  </div>
                  <IconCheckCircle className="w-5 h-5 text-emerald-400 shrink-0 ml-3" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Enterprise Architecture</h2>
            <p className="text-3xl font-black text-white mt-2">Engineered for High-Concurrency Campus Operations</p>
            <p className="text-sm text-slate-400 mt-3">
              Combines Spring Boot backend security, WebSocket live communication, and Oracle persistence for reliable campus food delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/40 transition flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    {feat.icon}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <img src={logoImg} alt="CamFood Logo" className="w-7 h-7 object-contain rounded-lg" />
            <span className="text-sm font-bold text-white font-mono">CamFood Enterprise</span>
          </div>
          <p className="text-xs text-slate-400 text-center sm:text-right">
            Multi-College Digital Canteen Token Management System. Built with Spring Boot & React.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
