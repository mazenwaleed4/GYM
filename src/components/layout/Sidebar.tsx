import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Dumbbell,
  BookOpen,
  LineChart,
  Flame,
  Trophy,
  Apple,
  User,
  Settings,
  Zap,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar: React.FC = () => {
  const { streak, openPaywall, user } = useApp();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Workout', path: '/workout', icon: Dumbbell },
    { name: 'Exercises', path: '/exercises', icon: BookOpen },
    { name: 'Progress', path: '/progress', icon: LineChart },
    { name: 'Streak', path: '/streak', icon: Flame, badge: `${streak.currentStreakDays}d` },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { name: 'Nutrition', path: '/nutrition', icon: Apple, isPro: true },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-[#0F0F0F] border-r border-zinc-800/80 h-screen sticky top-0 z-30 select-none">
      {/* Brand Header */}
      <div className="p-6 pb-4 flex items-center justify-between border-b border-zinc-800/60">
        <NavLink to="/dashboard" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-black text-xl shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            V
          </div>
          <div className="flex flex-col">
            <span className="font-black tracking-wider text-xl text-white group-hover:text-emerald-400 transition-colors">
              VOTEX
            </span>
            <span className="text-[10px] font-semibold text-emerald-400 tracking-widest uppercase">
              Fitness Tech
            </span>
          </div>
        </NavLink>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-zinc-800 text-white font-semibold shadow-inner border border-zinc-700/50'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold flex items-center gap-1">
                  🔥 {item.badge}
                </span>
              )}
              {item.isPro && !user.isPremium && (
                <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  PRO
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Upgrade Banner or User Status */}
      <div className="p-4 m-3 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-white">VOTEX Pro</span>
        </div>
        <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
          Unlock personalized AI meal plans and unlimited analytics.
        </p>
        <button
          onClick={() => openPaywall('Upgrade to VOTEX Pro')}
          className="w-full text-xs py-2 px-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-bold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-emerald-500/10"
        >
          <span>Upgrade Now</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-zinc-800/60 flex items-center gap-3">
        <img
          src={user.avatarUrl}
          alt={user.name}
          className="w-9 h-9 rounded-full object-cover border border-zinc-700"
        />
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-xs font-semibold text-white truncate">{user.name}</span>
          <span className="text-[11px] text-zinc-500 truncate">@{user.username}</span>
        </div>
      </div>
    </aside>
  );
};
