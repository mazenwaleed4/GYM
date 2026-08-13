import React from 'react';
import { Flame, Trophy, Calendar, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { useApp } from '../context/AppContext';

export const StreakPage: React.FC = () => {
  const { streak, openPaywall } = useApp();

  // Monthly calendar simulation for August 2026 (31 days)
  const daysInMonth = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-08-${dayNum.toString().padStart(2, '0')}`;
    const isCompleted = streak.monthlyCompletedDates.includes(dateStr);
    return { dayNum, dateStr, isCompleted };
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Flame className="w-6 h-6 text-amber-400 fill-amber-400" />
            Consistency Streak Engine
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Building daily habits is the #1 predictor of long-term physique transformation.
          </p>
        </div>
      </div>

      {/* Hero Streak Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 border border-amber-500/30 p-8 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 text-center md:text-left z-10">
          <Badge variant="amber" icon={<Flame className="w-3.5 h-3.5 fill-amber-400" />}>
            UNSTOPPABLE MOMENTUM
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            You're on a <span className="text-amber-400">{streak.currentStreakDays}-day streak</span>. Keep going!
          </h2>
          <p className="text-xs text-zinc-300 max-w-lg leading-relaxed">
            You've completed 11 workouts this month. Consistency is compounding into noticeable muscle density and strength gains.
          </p>
        </div>

        <div className="text-center bg-black/40 border border-amber-500/20 p-6 rounded-2xl shrink-0 z-10 min-w-[160px]">
          <span className="text-5xl font-black text-amber-400 block">{streak.currentStreakDays}</span>
          <span className="text-xs font-bold text-zinc-300 uppercase tracking-widest mt-1 block">Active Days</span>
        </div>
      </div>

      {/* Top 3 Streak Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400">
              <Flame className="w-6 h-6 fill-amber-400" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-500">Current Streak</span>
              <span className="text-2xl font-black text-white block">{streak.currentStreakDays} Days</span>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-500">Longest Record</span>
              <span className="text-2xl font-black text-emerald-400 block">{streak.bestStreakDays} Days</span>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-500">Weekly Consistency</span>
              <span className="text-2xl font-black text-white block">{streak.weeklyConsistencyPercent}%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Monthly Interactive Calendar Grid */}
      <Card className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              August 2026 Workout Calendar
            </h3>
            <p className="text-xs text-zinc-400">Highlighted days represent logged workout sessions.</p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => openPaywall('Streak Protection & Freeze', 'Get up to 2 monthly rest-day freezes so your streak never resets when traveling.')}
          >
            Freeze Protection
          </Button>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2 pt-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <span key={day} className="text-center text-[10px] font-bold text-zinc-500 uppercase pb-1">
              {day}
            </span>
          ))}

          {daysInMonth.map((item) => (
            <div
              key={item.dayNum}
              className={`h-12 rounded-xl border flex flex-col items-center justify-center relative transition-all ${
                item.isCompleted
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-400 font-bold shadow-md shadow-amber-500/10'
                  : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-500'
              }`}
            >
              <span className="text-xs">{item.dayNum}</span>
              {item.isCompleted && (
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5" />
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
