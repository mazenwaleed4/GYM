import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  Flame,
  Clock,
  Dumbbell,
  CheckCircle2,
  TrendingUp,
  Award,
  ChevronRight,
  Zap,
  Calendar,
  Sparkles
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';
import { useApp } from '../context/AppContext';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, streak, workouts, activeWorkout, startWorkout, completedWorkoutsHistory } = useApp();

  const todaysWorkout = workouts[0]; // "Day 3 — Chest & Triceps"

  const handleStartWorkout = () => {
    if (!activeWorkout) {
      startWorkout(todaysWorkout);
    }
    navigate('/workout');
  };

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Greeting Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-zinc-900 via-[#151515] to-zinc-900 border border-zinc-800/80 p-6 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Welcome Back
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Good morning, {user.name.split(' ')[0]} 👋
          </h1>
          <p className="text-xs text-zinc-400">
            Ready for your training session today? Consistency builds champions.
          </p>
        </div>

        {/* Quick Streak Pill */}
        <div className="flex items-center gap-3 z-10">
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black">
              <Flame className="w-6 h-6 fill-amber-400" />
            </div>
            <div>
              <span className="text-xs text-zinc-400 block font-medium">Current Streak</span>
              <span className="text-lg font-black text-amber-400">{streak.currentStreakDays} Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Today's Workout & Weekly Activity */}
        <div className="lg:col-span-8 space-y-6">
          {/* TODAY'S WORKOUT CARD */}
          <Card className="relative overflow-hidden border-emerald-500/30 bg-gradient-to-br from-[#181818] via-[#151515] to-[#111111]">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-zinc-800/80">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="emerald">TODAY'S WORKOUT</Badge>
                  <Badge variant="purple">{todaysWorkout.difficulty}</Badge>
                </div>
                <h2 className="text-2xl font-black text-white tracking-tight mt-1">
                  {todaysWorkout.title}
                </h2>
                <p className="text-xs text-zinc-400">{todaysWorkout.subtitle}</p>
              </div>

              <Button
                variant="accent"
                size="lg"
                onClick={handleStartWorkout}
                icon={<Play className="w-5 h-5 fill-black" />}
                className="shrink-0"
              >
                {activeWorkout ? 'Resume Workout' : 'Start Workout'}
              </Button>
            </div>

            {/* Workout Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs">
              <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Exercises</span>
                <span className="font-bold text-white text-sm">{todaysWorkout.exercises.length} Exercises</span>
              </div>
              <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Estimated Time</span>
                <span className="font-bold text-white text-sm">{todaysWorkout.estimatedDurationMin} mins</span>
              </div>
              <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Target Muscle</span>
                <span className="font-bold text-emerald-400 text-sm">{todaysWorkout.muscleGroups.join(', ')}</span>
              </div>
              <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Category</span>
                <span className="font-bold text-white text-sm">{todaysWorkout.category}</span>
              </div>
            </div>

            {/* Exercise Preview List */}
            <div className="mt-4 pt-4 border-t border-zinc-800/60 space-y-2">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Exercise Schedule
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {todaysWorkout.exercises.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-zinc-900/80 rounded-xl border border-zinc-800 text-xs">
                    <span className="font-medium text-white truncate">{item.exercise.name}</span>
                    <span className="text-zinc-400 shrink-0 font-mono ml-2">{item.targetSets} × {item.targetReps}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* WEEKLY ACTIVITY CALENDAR */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-sm text-white">Weekly Consistency</h3>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                86% Target Met
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center">
              {daysOfWeek.map((day, idx) => {
                const isDone = streak.activeDaysThisWeek[idx];
                return (
                  <div
                    key={day}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                      isDone
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                        : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-500'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase">{day}</span>
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border border-zinc-700/60" />
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          {/* UPCOMING WORKOUTS */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm text-white">Upcoming Training Days</h3>
              <button onClick={() => navigate('/workout')} className="text-xs text-emerald-400 font-bold hover:underline flex items-center gap-1">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {workouts.slice(1).map((wo) => (
                <div key={wo.id} className="flex justify-between items-center p-3.5 bg-zinc-900/80 rounded-2xl border border-zinc-800">
                  <div>
                    <h4 className="text-xs font-bold text-white">{wo.title}</h4>
                    <span className="text-[11px] text-zinc-400">{wo.subtitle} • {wo.estimatedDurationMin} mins</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => { startWorkout(wo); navigate('/workout'); }}>
                    Start
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column (4 cols): Stats & Streak Summary */}
        <div className="lg:col-span-4 space-y-6">
          {/* STREAK CARD */}
          <Card glow className="bg-gradient-to-b from-zinc-900 to-[#151515]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                <Flame className="w-4 h-4 fill-amber-400" />
                Streak System
              </span>
              <span className="text-xs text-zinc-400 font-mono">Best: {streak.bestStreakDays}d</span>
            </div>

            <div className="text-center py-4 space-y-2">
              <div className="text-4xl font-black text-white tracking-tight">
                {streak.currentStreakDays} <span className="text-base font-normal text-zinc-400">Days Active</span>
              </div>
              <p className="text-xs text-zinc-400">
                You're on a 12-day streak. Keep going!
              </p>
            </div>

            <ProgressBar progress={(streak.currentStreakDays / streak.bestStreakDays) * 100} color="amber" label="Progress to Best Streak" showLabel className="mt-2" />
          </Card>

          {/* STATS OVERVIEW */}
          <Card className="space-y-4">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Overall Stats
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Total Workouts</span>
                <span className="text-base font-black text-white">42 Sessions</span>
              </div>

              <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Total Hours</span>
                <span className="text-base font-black text-white">38.5 hrs</span>
              </div>

              <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Volume Lifted</span>
                <span className="text-base font-black text-emerald-400">184,500 kg</span>
              </div>

              <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 text-[10px] uppercase font-bold block">Rank Position</span>
                <span className="text-base font-black text-amber-400">#4 Global</span>
              </div>
            </div>
          </Card>

          {/* DAILY MOTIVATIONAL CARD */}
          <Card className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Daily Inspiration</span>
            </div>
            <p className="text-xs text-zinc-300 italic leading-relaxed">
              "Action creates motivation, not the other way around. Put on your shoes, pick up the bar, and let momentum handle the rest."
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
