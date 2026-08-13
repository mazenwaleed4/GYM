import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, BookOpen, LineChart, Flame } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { streak } = useApp();

  const navItems = [
    { name: 'Home', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Workout', path: '/workout', icon: Dumbbell },
    { name: 'Exercises', path: '/exercises', icon: BookOpen },
    { name: 'Progress', path: '/progress', icon: LineChart },
    { name: 'Streak', path: '/streak', icon: Flame, badge: streak.currentStreakDays }
  ];

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 bg-[#0F0F0F]/95 backdrop-blur-lg border-t border-zinc-800/80 z-30 px-2 py-2 select-none">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
                  isActive
                    ? 'text-emerald-400 font-bold scale-105'
                    : 'text-zinc-500 hover:text-zinc-300 font-medium'
                }`
              }
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge !== undefined && (
                  <span className="absolute -top-1 -right-2 text-[9px] font-black bg-amber-500 text-black px-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1">{item.name}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};
