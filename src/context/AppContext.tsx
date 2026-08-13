import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Workout,
  Exercise,
  CompletedWorkout,
  StreakInfo,
  AppNotification,
  SetLog
} from '../types';
import {
  INITIAL_USER,
  MOCK_WORKOUTS,
  MOCK_STREAK,
  MOCK_NOTIFICATIONS,
  MOCK_EXERCISES
} from '../data/mockData';

interface PaywallState {
  isOpen: boolean;
  featureTitle?: string;
  featureDescription?: string;
}

interface AppContextType {
  user: UserProfile;
  updateUser: (fields: Partial<UserProfile>) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  login: (email: string) => void;
  signup: (userData: Partial<UserProfile>) => void;
  logout: () => void;

  streak: StreakInfo;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;

  workouts: Workout[];
  activeWorkout: Workout | null;
  activeExerciseIndex: number;
  setActiveExerciseIndex: (index: number) => void;
  workoutSetLogs: Record<string, SetLog[]>; // exerciseId -> SetLog[]
  workoutElapsedSec: number;
  isWorkoutRunning: boolean;
  startWorkout: (workout: Workout) => void;
  updateSetLog: (exerciseId: string, setIndex: number, weightKg: number, reps: number, isCompleted: boolean) => void;
  completeWorkout: () => CompletedWorkout | null;
  cancelWorkout: () => void;

  completedWorkoutsHistory: CompletedWorkout[];
  lastCompletedWorkout: CompletedWorkout | null;
  clearLastCompletedWorkout: () => void;

  selectedExerciseDetail: Exercise | null;
  setSelectedExerciseDetail: (exercise: Exercise | null) => void;

  paywallState: PaywallState;
  openPaywall: (title?: string, description?: string) => void;
  closePaywall: () => void;

  // Custom added exercises to active workout
  addExerciseToActiveWorkout: (exercise: Exercise) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_USER = 'votex_user';
const LOCAL_STORAGE_KEY_STREAK = 'votex_streak';
const LOCAL_STORAGE_KEY_NOTIFS = 'votex_notifs';
const LOCAL_STORAGE_KEY_HISTORY = 'votex_history';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_USER);
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  const [streak, setStreak] = useState<StreakInfo>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_STREAK);
    return saved ? JSON.parse(saved) : MOCK_STREAK;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_NOTIFS);
    return saved ? JSON.parse(saved) : MOCK_NOTIFICATIONS;
  });

  const [completedWorkoutsHistory, setCompletedWorkoutsHistory] = useState<CompletedWorkout[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_HISTORY);
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'cw-1',
            workoutId: 'wo-day2-back-biceps',
            workoutTitle: 'Day 2 — Back & Biceps Pull Routine',
            completedAt: new Date(Date.now() - 86400000).toISOString(),
            durationMin: 48,
            totalVolumeKg: 28400,
            totalSetsCompleted: 14,
            exercisesCompletedCount: 5,
            personalRecordsCount: 2,
            estimatedCalories: 340
          }
        ];
  });

  // Workout state
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState<number>(0);
  const [workoutSetLogs, setWorkoutSetLogs] = useState<Record<string, SetLog[]>>({});
  const [workoutElapsedSec, setWorkoutElapsedSec] = useState<number>(0);
  const [isWorkoutRunning, setIsWorkoutRunning] = useState<boolean>(false);
  const [lastCompletedWorkout, setLastCompletedWorkout] = useState<CompletedWorkout | null>(null);

  const [selectedExerciseDetail, setSelectedExerciseDetail] = useState<Exercise | null>(null);
  const [paywallState, setPaywallState] = useState<PaywallState>({ isOpen: false });

  // Save changes to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_STREAK, JSON.stringify(streak));
  }, [streak]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_HISTORY, JSON.stringify(completedWorkoutsHistory));
  }, [completedWorkoutsHistory]);

  // Workout Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isWorkoutRunning) {
      interval = setInterval(() => {
        setWorkoutElapsedSec((prev) => prev + 1);
      }, 1000);
    } else if (!isWorkoutRunning && workoutElapsedSec !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isWorkoutRunning, workoutElapsedSec]);

  const updateUser = (fields: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...fields }));
  };

  const login = (email: string) => {
    setIsAuthenticated(true);
    updateUser({ email });
  };

  const signup = (userData: Partial<UserProfile>) => {
    setIsAuthenticated(true);
    updateUser({ ...userData });
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const startWorkout = (workout: Workout) => {
    setActiveWorkout(workout);
    setActiveExerciseIndex(0);
    setWorkoutElapsedSec(0);
    setIsWorkoutRunning(true);

    // Initialize set logs
    const initialLogs: Record<string, SetLog[]> = {};
    workout.exercises.forEach((item) => {
      const setsCount = item.targetSets || 3;
      const parsedReps = parseInt(item.targetReps) || 10;
      const targetWeight = item.targetWeightKg || 20;

      const setArray: SetLog[] = Array.from({ length: setsCount }).map((_, idx) => ({
        setNumber: idx + 1,
        targetReps: parsedReps,
        completedReps: parsedReps,
        weightKg: targetWeight,
        isCompleted: false,
        previousWeightKg: targetWeight - 2.5,
        previousReps: parsedReps
      }));

      initialLogs[item.exercise.id] = setArray;
    });

    setWorkoutSetLogs(initialLogs);
  };

  const updateSetLog = (
    exerciseId: string,
    setIndex: number,
    weightKg: number,
    reps: number,
    isCompleted: boolean
  ) => {
    setWorkoutSetLogs((prev) => {
      const currentSets = prev[exerciseId] || [];
      const updated = [...currentSets];
      if (updated[setIndex]) {
        updated[setIndex] = {
          ...updated[setIndex],
          weightKg,
          completedReps: reps,
          isCompleted
        };
      }
      return { ...prev, [exerciseId]: updated };
    });
  };

  const addExerciseToActiveWorkout = (exercise: Exercise) => {
    if (!activeWorkout) return;
    setActiveWorkout((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        exercises: [
          ...prev.exercises,
          {
            exercise,
            targetSets: exercise.defaultSets || 3,
            targetReps: exercise.defaultReps || '10 - 12',
            targetWeightKg: 20
          }
        ]
      };
    });

    setWorkoutSetLogs((prev) => {
      const setsCount = exercise.defaultSets || 3;
      const setArray: SetLog[] = Array.from({ length: setsCount }).map((_, idx) => ({
        setNumber: idx + 1,
        targetReps: 10,
        completedReps: 10,
        weightKg: 20,
        isCompleted: false
      }));
      return { ...prev, [exercise.id]: setArray };
    });
  };

  const completeWorkout = (): CompletedWorkout | null => {
    if (!activeWorkout) return null;

    setIsWorkoutRunning(false);

    let totalVolume = 0;
    let totalSets = 0;
    let completedExCount = 0;

    Object.entries(workoutSetLogs).forEach(([_, sets]: [string, SetLog[]]) => {
      let hasCompletedSet = false;
      sets.forEach((s) => {
        if (s.isCompleted) {
          hasCompletedSet = true;
          totalSets += 1;
          totalVolume += s.weightKg * s.completedReps;
        }
      });
      if (hasCompletedSet) completedExCount += 1;
    });

    const durationMinutes = Math.max(1, Math.round(workoutElapsedSec / 60));
    const estimatedCals = Math.round(durationMinutes * 7.5);

    const newCompleted: CompletedWorkout = {
      id: `cw-${Date.now()}`,
      workoutId: activeWorkout.id,
      workoutTitle: activeWorkout.title,
      completedAt: new Date().toISOString(),
      durationMin: durationMinutes,
      totalVolumeKg: Math.round(totalVolume),
      totalSetsCompleted: totalSets,
      exercisesCompletedCount: completedExCount || activeWorkout.exercises.length,
      personalRecordsCount: Math.floor(Math.random() * 2) + 1,
      estimatedCalories: estimatedCals
    };

    setCompletedWorkoutsHistory((prev) => [newCompleted, ...prev]);
    setLastCompletedWorkout(newCompleted);

    // Update streak & user stats
    setStreak((prev) => ({
      ...prev,
      currentStreakDays: prev.currentStreakDays + 1,
      bestStreakDays: Math.max(prev.bestStreakDays, prev.currentStreakDays + 1),
      monthlyCompletedDates: [...prev.monthlyCompletedDates, new Date().toISOString().split('T')[0]]
    }));

    // Add notification
    const newNotif: AppNotification = {
      id: `n-${Date.now()}`,
      title: '🎉 Workout Completed!',
      message: `You completed "${activeWorkout.title}" in ${durationMinutes} mins! +1 Streak Day`,
      timestamp: 'Just now',
      type: 'workout',
      isRead: false
    };
    setNotifications((prev) => [newNotif, ...prev]);

    // Clear active workout
    setActiveWorkout(null);
    setWorkoutElapsedSec(0);

    return newCompleted;
  };

  const cancelWorkout = () => {
    setActiveWorkout(null);
    setIsWorkoutRunning(false);
    setWorkoutElapsedSec(0);
    setWorkoutSetLogs({});
  };

  const openPaywall = (title?: string, description?: string) => {
    setPaywallState({
      isOpen: true,
      featureTitle: title || 'Unlock VOTEX Premium',
      featureDescription: description || 'Get unlimited access to AI training plans, full nutrition tracking, advanced progress charts, and streak protection.'
    });
  };

  const closePaywall = () => {
    setPaywallState({ isOpen: false });
  };

  return (
    <AppContext.Provider
      value={{
        user,
        updateUser,
        isAuthenticated,
        setIsAuthenticated,
        login,
        signup,
        logout,
        streak,
        notifications,
        markNotificationRead,
        clearNotifications,
        workouts: MOCK_WORKOUTS,
        activeWorkout,
        activeExerciseIndex,
        setActiveExerciseIndex,
        workoutSetLogs,
        workoutElapsedSec,
        isWorkoutRunning,
        startWorkout,
        updateSetLog,
        completeWorkout,
        cancelWorkout,
        completedWorkoutsHistory,
        lastCompletedWorkout,
        clearLastCompletedWorkout: () => setLastCompletedWorkout(null),
        selectedExerciseDetail,
        setSelectedExerciseDetail,
        paywallState,
        openPaywall,
        closePaywall,
        addExerciseToActiveWorkout
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
