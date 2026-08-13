import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Flame, Clock, Flame as BurnIcon, Award, CheckCircle2, Share2 } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';

export const WorkoutCompletionModal: React.FC = () => {
  const { lastCompletedWorkout, clearLastCompletedWorkout, streak } = useApp();
  const navigate = useNavigate();

  if (!lastCompletedWorkout) return null;

  const handleFinish = () => {
    clearLastCompletedWorkout();
    navigate('/dashboard');
  };

  return (
    <Modal isOpen={!!lastCompletedWorkout} onClose={handleFinish} maxWidth="md">
      <div className="text-center py-3 space-y-5">
        {/* Animated Trophy Icon */}
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full" />
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-400 to-teal-500 text-black flex items-center justify-center shadow-xl shadow-emerald-500/30 relative z-10">
            <Trophy className="w-9 h-9" />
          </div>
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
            SESSION CRUSHED
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight mt-1">
            Workout Complete 🎉
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            "{lastCompletedWorkout.workoutTitle}"
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-zinc-900 border border-zinc-800/80 p-3.5 rounded-2xl text-left">
          <div className="p-2">
            <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
              <Clock className="w-3 h-3 text-zinc-400" />
              Time
            </span>
            <span className="text-base font-black text-white">
              {lastCompletedWorkout.durationMin} <span className="text-xs font-normal text-zinc-400">min</span>
            </span>
          </div>

          <div className="p-2">
            <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              Sets
            </span>
            <span className="text-base font-black text-white">
              {lastCompletedWorkout.totalSetsCompleted}
            </span>
          </div>

          <div className="p-2">
            <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
              <Award className="w-3 h-3 text-amber-400" />
              PRs Set
            </span>
            <span className="text-base font-black text-amber-400">
              +{lastCompletedWorkout.personalRecordsCount}
            </span>
          </div>

          <div className="p-2">
            <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
              <BurnIcon className="w-3 h-3 text-rose-400" />
              Est. Cals
            </span>
            <span className="text-base font-black text-white">
              {lastCompletedWorkout.estimatedCalories}
            </span>
          </div>
        </div>

        {/* Streak Update Box */}
        <div className="p-3 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl flex items-center justify-between text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Flame className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Streak Updated!</span>
              <span className="text-[11px] text-zinc-400">
                You are now on a <strong className="text-amber-400">{streak.currentStreakDays}-day streak</strong>.
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" className="flex-1 text-xs" icon={<Share2 className="w-3.5 h-3.5" />}>
            Share Progress
          </Button>
          <Button variant="accent" className="flex-1" onClick={handleFinish}>
            Finish Workout
          </Button>
        </div>
      </div>
    </Modal>
  );
};
