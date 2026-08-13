import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Bell, Search, Flame, Menu, X, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar: React.FC = () => {
  const { streak, notifications, user, activeWorkout, startWorkout, workouts } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/exercises?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleStartQuickWorkout = () => {
    if (activeWorkout) {
      navigate('/workout');
    } else if (workouts.length > 0) {
      startWorkout(workouts[0]);
      navigate('/workout');
    }
  };

  return (
    <header className="bg-[#0F0F0F]/90 backdrop-blur-md border-b border-zinc-800/80 sticky top-0 z-20 px-4 lg:px-8 py-3 flex items-center justify-between">
      {/* Search Input */}
      <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-xs md:max-w-sm">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          placeholder="Search exercises, workouts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
        />
      </form>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Workout Button */}
        <button
          onClick={handleStartQuickWorkout}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-bold text-xs transition-colors shadow-md shadow-emerald-500/10 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{activeWorkout ? 'Resume Workout' : 'Start Workout'}</span>
        </button>

        {/* Streak Pill */}
        <NavLink
          to="/streak"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold hover:bg-amber-500/20 transition-colors"
        >
          <Flame className="w-3.5 h-3.5 fill-amber-400" />
          <span>{streak.currentStreakDays}d Streak</span>
        </NavLink>

        {/* Notifications Button */}
        <NavLink
          to="/notifications"
          className="relative p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          )}
        </NavLink>

        {/* Profile Link */}
        <NavLink to="/profile" className="flex items-center shrink-0">
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover border border-zinc-700 hover:border-emerald-400 transition-colors"
          />
        </NavLink>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 bg-[#0F0F0F] border-b border-zinc-800 p-4 space-y-2 z-40 shadow-2xl">
          {[
            { name: 'Dashboard', path: '/dashboard' },
            { name: 'Workout', path: '/workout' },
            { name: 'Exercises', path: '/exercises' },
            { name: 'Progress', path: '/progress' },
            { name: 'Streak', path: '/streak' },
            { name: 'Leaderboard', path: '/leaderboard' },
            { name: 'Nutrition', path: '/nutrition' },
            { name: 'Profile', path: '/profile' },
            { name: 'Settings', path: '/settings' },
            { name: 'Pricing', path: '/pricing' }
          ].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-medium ${
                  isActive ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};
