import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  IconHome,
  IconTicket,
  IconUtensils,
  IconUser,
  IconBarChart,
  IconClock,
  IconSparkles,
  IconBuilding,
  IconLayers,
  IconZap
} from './Icons';

export const Sidebar = () => {
  const { isStudent, isVendor } = useAuth();

  const studentLinks = [
    { to: '/student/dashboard', label: 'Home', icon: <IconHome className="w-4 h-4" /> },
    { to: '/student/offers', label: '🔥 Flash Deals', icon: <IconSparkles className="w-4 h-4 text-rose-400" /> },
    { to: '/student/canteens', label: 'Canteens', icon: <IconBuilding className="w-4 h-4" /> },
    { to: '/student/canteens/menu', label: 'Food Menus', icon: <IconUtensils className="w-4 h-4" /> },
    { to: '/student/orders', label: 'My Orders', icon: <IconClock className="w-4 h-4" /> },
    { to: '/student/profile', label: 'Profile', icon: <IconUser className="w-4 h-4" /> },
  ];

  const vendorLinks = [
    { to: '/vendor/dashboard', label: 'Dashboard', icon: <IconBarChart className="w-4 h-4" /> },
    { to: '/vendor/queue', label: 'Token Queue', icon: <IconClock className="w-4 h-4" /> },
    { to: '/vendor/foods', label: 'Food Menu', icon: <IconUtensils className="w-4 h-4" /> },
    { to: '/vendor/history', label: 'Order History', icon: <IconLayers className="w-4 h-4" /> },
    { to: '/vendor/ai-insights', label: 'AI Insights', icon: <IconSparkles className="w-4 h-4" /> },
    { to: '/vendor/profile', label: 'Profile', icon: <IconUser className="w-4 h-4" /> },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'System Overview', icon: <IconBuilding className="w-4 h-4" /> },
    { to: '/admin/canteens', label: 'Colleges & Canteens', icon: <IconLayers className="w-4 h-4" /> },
  ];

  const links = isStudent ? studentLinks : isVendor ? vendorLinks : adminLinks;

  return (
    <aside className="w-full md:w-64 bg-slate-950/60 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          {isStudent ? 'Student Portal' : isVendor ? 'Vendor Operations' : 'Administration'}
        </div>

        <nav className="space-y-1.5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900/80'
                }`
              }
            >
              <span className="shrink-0">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-8 p-3 rounded-2xl bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-indigo-500/20 text-xs">
        <div className="flex items-center space-x-2 text-indigo-400 font-bold mb-1">
          <IconZap className="w-3.5 h-3.5" />
          <span>FCFS Protocol Active</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Tokens strictly ordered by timestamp. 2-minute arrival window automatically enforced when called.
        </p>
      </div>
    </aside>
  );
};
