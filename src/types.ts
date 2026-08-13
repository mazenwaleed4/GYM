export type MuscleGroup = 'Chest' | 'Back' | 'Shoulders' | 'Arms' | 'Legs' | 'Core' | 'Full Body';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type Equipment = 'Barbell' | 'Dumbbell' | 'Machine' | 'Cable' | 'Bodyweight' | 'Kettlebell';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles?: string[];
  equipment: Equipment;
  difficulty: Difficulty;
  imageUrl: string;
  videoUrl?: string;
  defaultSets: number;
  defaultReps: string;
  restTimeSec: number;
  instructions: string[];
  tips: string[];
  commonMistakes: string[];
  category: string;
}

export interface SetLog {
  setNumber: number;
  targetReps: number;
  completedReps: number;
  weightKg: number;
  isCompleted: boolean;
  previousWeightKg?: number;
  previousReps?: number;
}

export interface ExerciseLog {
  exerciseId: string;
  exerciseName: string;
  sets: SetLog[];
}

export interface Workout {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  estimatedDurationMin: number;
  difficulty: Difficulty;
  muscleGroups: MuscleGroup[];
  exercises: {
    exercise: Exercise;
    targetSets: number;
    targetReps: string;
    targetWeightKg?: number;
  }[];
  category: string;
}

export interface CompletedWorkout {
  id: string;
  workoutId: string;
  workoutTitle: string;
  completedAt: string; // ISO date
  durationMin: number;
  totalVolumeKg: number;
  totalSetsCompleted: number;
  exercisesCompletedCount: number;
  personalRecordsCount: number;
  estimatedCalories: number;
}

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  avatarUrl: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  heightCm: number;
  weightKg: number;
  targetWeightKg?: number;
  experienceLevel: 'Completely new' | 'Trained a little' | 'Experienced';
  primaryGoal: 'Build muscle' | 'Get stronger' | 'Improve fitness' | 'Lose fat' | 'Build consistency';
  daysPerWeek: number;
  isPremium: boolean;
  unit: 'kg' | 'lbs';
  joinedDate: string;
}

export interface StreakInfo {
  currentStreakDays: number;
  bestStreakDays: number;
  weeklyConsistencyPercent: number;
  activeDaysThisWeek: boolean[]; // 7 elements, Mon to Sun
  monthlyCompletedDates: string[]; // ISO 'YYYY-MM-DD'
}

export interface LeaderboardUser {
  rank: number;
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  xp: number;
  streakDays: number;
  workoutsCompleted: number;
  isCurrentUser?: boolean;
  badge?: string;
}

export interface MealItem {
  id: string;
  name: string;
  foodItems: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  timeOfDay: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
}

export interface DailyNutrition {
  targetCalories: number;
  consumedCalories: number;
  targetProteinGrams: number;
  consumedProteinGrams: number;
  targetCarbsGrams: number;
  consumedCarbsGrams: number;
  targetFatGrams: number;
  consumedFatGrams: number;
  waterGlasses: number; // 250ml per glass
  targetWaterGlasses: number;
  meals: MealItem[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'streak' | 'workout' | 'pr' | 'progress' | 'system';
  isRead: boolean;
  actionUrl?: string;
}

export interface WeightRecord {
  date: string; // 'YYYY-MM-DD'
  weightKg: number;
}

export interface ProgressSummary {
  totalWorkouts: number;
  totalTimeMinutes: number;
  totalVolumeKg: number;
  exercisesCompletedTotal: number;
  weightRecords: WeightRecord[];
  volumeProgress: { date: string; volumeKg: number }[];
  workoutFrequency: { week: string; count: number }[];
}
