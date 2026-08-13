import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Play,
  Check,
  CheckCircle2,
  Clock,
  Dumbbell,
  Eye,
  Plus,
  RotateCcw,
  Sparkles,
  Trophy,
  ChevronRight,
  Flame
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';
import { useApp } from '../context/AppContext';

export const WorkoutPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    workouts,
    activeWorkout,
    startWorkout,
    activeExerciseIndex,
    setActiveExerciseIndex,
    workoutSetLogs,
    updateSetLog,
    workoutElapsedSec,
    isWorkoutRunning,
    completeWorkout,
    cancelWorkout,
    setSelectedExerciseDetail
  } = useApp();

  // Rest Timer State
  const [restTimerSec, setRestTimerSec] = useState<number | null>(null);

  // Active workout resolution
  const currentWorkout = activeWorkout || (id ? workouts.find((w) => w.id === id) : workouts[0]) || workouts[0];

  useEffect(() => {
    let interval: any = null;
    if (restTimerSec !== null && restTimerSec > 0) {
      interval = setInterval(() => {
        setRestTimerSec((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else if (restTimerSec === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [restTimerSec]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentExerciseItem = currentWorkout?.exercises[activeExerciseIndex];
  const currentExercise = currentExerciseItem?.exercise;
  const currentSets = currentExercise ? workoutSetLogs[currentExercise.id] || [] : [];

  // Calculate overall completed exercises
  let completedExerciseCount = 0;
  if (currentWorkout) {
    currentWorkout.exercises.forEach((item) => {
      const sets = workoutSetLogs[item.exercise.id] || [];
      if (sets.some((s) => s.isCompleted)) {
        completedExerciseCount += 1;
      }
    });
  }

  const handleToggleSet = (setIdx: number, weight: number, reps: number, isComp: boolean) => {
    if (!isWorkoutRunning) {
      startWorkout(currentWorkout);
    }
    if (currentExercise) {
      updateSetLog(currentExercise.id, setIdx, weight, reps, !isComp);
      if (!isComp) {
        // Start rest timer
        setRestTimerSec(currentExercise.restTimeSec || 60);
      }
    }
  };

  const handleFinishWorkoutClick = () => {
    completeWorkout();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Session Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#151515] border border-zinc-800 p-5 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="emerald">{currentWorkout.category}</Badge>
            <Badge variant="purple">{currentWorkout.difficulty}</Badge>
          </div>
          <h1 className="text-2xl font-black text-white">{currentWorkout.title}</h1>
          <p className="text-xs text-zinc-400">{currentWorkout.description}</p>
        </div>

        {/* Live Active Workout Bar */}
        <div className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 p-3 rounded-2xl">
          <div className="flex items-center gap-2 text-xs">
            <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
            <div>
              <span className="text-[10px] text-zinc-500 uppercase font-bold block">Elapsed Time</span>
              <span className="font-mono text-base font-black text-white">{formatTime(workoutElapsedSec)}</span>
            </div>
          </div>

          {isWorkoutRunning ? (
            <Button variant="accent" size="sm" onClick={handleFinishWorkoutClick}>
              Finish Workout
            </Button>
          ) : (
            <Button variant="accent" size="sm" onClick={() => startWorkout(currentWorkout)} icon={<Play className="w-4 h-4 fill-black" />}>
              Start Session
            </Button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
        <ProgressBar
          progress={(completedExerciseCount / currentWorkout.exercises.length) * 100}
          color="emerald"
          label={`${completedExerciseCount} of ${currentWorkout.exercises.length} exercises completed`}
          showLabel
        />
      </div>

      {/* Main Grid: Active Exercise Logger & Exercise List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Exercise Detail Logger (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {currentExerciseItem && currentExercise && (
            <Card className="space-y-5 border-emerald-500/30">
              {/* Exercise Header */}
              <div className="flex gap-4 items-center">
                <img
                  src={currentExercise.imageUrl}
                  alt={currentExercise.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-zinc-800 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="cyan">{currentExercise.muscleGroup}</Badge>
                    <Badge variant="gray">{currentExercise.equipment}</Badge>
                  </div>
                  <h2 className="text-xl font-black text-white truncate">{currentExercise.name}</h2>
                  <p className="text-xs text-zinc-400">
                    Target: {currentExerciseItem.targetSets} Sets × {currentExerciseItem.targetReps}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedExerciseDetail(currentExercise)}
                  icon={<Eye className="w-4 h-4" />}
                >
                  Guide
                </Button>
              </div>

              {/* Rest Timer Banner */}
              {restTimerSec !== null && restTimerSec > 0 && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>Rest Timer Active:</span>
                  </div>
                  <span className="font-mono text-base font-black text-emerald-400">
                    {formatTime(restTimerSec)}
                  </span>
                  <button
                    onClick={() => setRestTimerSec(null)}
                    className="text-[10px] text-zinc-400 hover:text-white underline"
                  >
                    Skip Rest
                  </button>
                </div>
              )}

              {/* Set Logging Table */}
              <div className="space-y-3">
                <div className="grid grid-cols-12 gap-2 text-[11px] font-bold text-zinc-400 uppercase tracking-wider px-2">
                  <span className="col-span-2">Set</span>
                  <span className="col-span-3">Previous</span>
                  <span className="col-span-3">Weight (kg)</span>
                  <span className="col-span-2">Reps</span>
                  <span className="col-span-2 text-right">Log</span>
                </div>

                {currentSets.map((set, setIdx) => (
                  <div
                    key={setIdx}
                    className={`grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl border transition-all ${
                      set.isCompleted
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-white'
                        : 'bg-zinc-900 border-zinc-800'
                    }`}
                  >
                    <span className="col-span-2 text-xs font-bold">Set {set.setNumber}</span>

                    <span className="col-span-3 text-xs text-zinc-400 font-mono">
                      {set.previousWeightKg ? `${set.previousWeightKg}kg × ${set.previousReps}` : '—'}
                    </span>

                    <input
                      type="number"
                      value={set.weightKg}
                      onChange={(e) =>
                        updateSetLog(
                          currentExercise.id,
                          setIdx,
                          Number(e.target.value),
                          set.completedReps,
                          set.isCompleted
                        )
                      }
                      className="col-span-3 bg-zinc-800 border border-zinc-700/80 rounded-lg px-2 py-1 text-xs text-white font-bold text-center focus:outline-none focus:border-emerald-500"
                    />

                    <input
                      type="number"
                      value={set.completedReps}
                      onChange={(e) =>
                        updateSetLog(
                          currentExercise.id,
                          setIdx,
                          set.weightKg,
                          Number(e.target.value),
                          set.isCompleted
                        )
                      }
                      className="col-span-2 bg-zinc-800 border border-zinc-700/80 rounded-lg px-2 py-1 text-xs text-white font-bold text-center focus:outline-none focus:border-emerald-500"
                    />

                    <div className="col-span-2 text-right">
                      <button
                        onClick={() =>
                          handleToggleSet(setIdx, set.weightKg, set.completedReps, set.isCompleted)
                        }
                        className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer ml-auto ${
                          set.isCompleted
                            ? 'bg-emerald-400 text-black shadow-md shadow-emerald-500/20'
                            : 'bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700'
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Controls */}
              <div className="flex justify-between items-center pt-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={activeExerciseIndex === 0}
                  onClick={() => setActiveExerciseIndex(activeExerciseIndex - 1)}
                >
                  Previous Exercise
                </Button>

                <Button
                  variant="accent"
                  size="sm"
                  disabled={activeExerciseIndex === currentWorkout.exercises.length - 1}
                  onClick={() => setActiveExerciseIndex(activeExerciseIndex + 1)}
                  icon={<ChevronRight className="w-4 h-4" />}
                >
                  Next Exercise
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Workout Exercise List Sidebar (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="space-y-3">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Workout Routine Exercises
            </h3>

            <div className="space-y-2">
              {currentWorkout.exercises.map((item, idx) => {
                const ex = item.exercise;
                const sets = workoutSetLogs[ex.id] || [];
                const isDone = sets.length > 0 && sets.every((s) => s.isCompleted);
                const isActive = idx === activeExerciseIndex;

                return (
                  <div
                    key={ex.id}
                    onClick={() => setActiveExerciseIndex(idx)}
                    className={`flex items-center gap-3 p-3 rounded-2xl border cursor-pointer transition-all ${
                      isActive
                        ? 'bg-zinc-800 border-emerald-500/50 shadow-md'
                        : isDone
                        ? 'bg-emerald-500/5 border-emerald-500/20 opacity-80'
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <img src={ex.imageUrl} alt={ex.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">{ex.name}</h4>
                      <p className="text-[11px] text-zinc-400">
                        {item.targetSets} Sets × {item.targetReps} • {ex.restTimeSec}s Rest
                      </p>
                    </div>

                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <span className="text-[11px] font-bold text-zinc-500">{idx + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
