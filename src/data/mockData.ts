import { Exercise, Workout, LeaderboardUser, DailyNutrition, AppNotification, ProgressSummary, UserProfile, StreakInfo } from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Alex Rivera',
  username: 'alex_rivera',
  email: 'alex.rivera@votex.fit',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  age: 26,
  gender: 'Male',
  heightCm: 178,
  weightKg: 76.5,
  targetWeightKg: 80.0,
  experienceLevel: 'Trained a little',
  primaryGoal: 'Build muscle',
  daysPerWeek: 4,
  isPremium: false,
  unit: 'kg',
  joinedDate: '2026-01-15',
};

export const MOCK_EXERCISES: Exercise[] = [
  {
    id: 'ex-bench-press',
    name: 'Barbell Bench Press',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
    defaultSets: 3,
    defaultReps: '8 - 10',
    restTimeSec: 90,
    instructions: [
      'Lie back on a flat bench. Adjust your hands slightly wider than shoulder-width apart.',
      'Unrack the bar and pull your shoulder blades together and down into the bench.',
      'Lower the bar slowly to mid-chest level while keeping elbows at a ~45-degree angle.',
      'Press the bar back up explosively until your arms are extended, driving through your feet.'
    ],
    tips: [
      'Keep a solid foot placement on the ground for maximum leg drive.',
      'Do not bounce the bar off your chest.'
    ],
    commonMistakes: [
      'Flaring elbows out at 90 degrees (causes shoulder strain).',
      'Lifting hips off the bench during heavy effort.'
    ],
    category: 'Push'
  },
  {
    id: 'ex-incline-db-press',
    name: 'Incline Dumbbell Press',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Upper Chest', 'Front Delts', 'Triceps'],
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=80',
    defaultSets: 3,
    defaultReps: '10 - 12',
    restTimeSec: 75,
    instructions: [
      'Set bench to a 30-45 degree incline.',
      'Sit down with dumbbells resting on your thighs.',
      'Kick the dumbbells up to shoulder height as you lie back.',
      'Press the weights up overhead, squeezing upper chest at top.'
    ],
    tips: ['Keep palms slightly angled inwards to protect shoulder joints.'],
    commonMistakes: ['Setting bench angle too high (shifts work to shoulders).'],
    category: 'Push'
  },
  {
    id: 'ex-lat-pulldown',
    name: 'Cable Lat Pulldown',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps', 'Rear Delts'],
    equipment: 'Cable',
    difficulty: 'Beginner',
    imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format&fit=crop&q=80',
    defaultSets: 4,
    defaultReps: '10 - 12',
    restTimeSec: 60,
    instructions: [
      'Sit comfortably under thigh pads with bar overhead.',
      'Grip the bar wider than shoulder-width with knuckles facing up.',
      'Pull the bar down toward upper chest while driving elbows down and back.',
      'Squeeze lats at the bottom, then slowly return to full extension overhead.'
    ],
    tips: ['Initiate the movement by depressing your shoulder blades, not bending elbows.'],
    commonMistakes: ['Leaning back too far and turning it into a row.'],
    category: 'Pull'
  },
  {
    id: 'ex-barbell-squat',
    name: 'Barbell Back Squat',
    muscleGroup: 'Legs',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Lower Back'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    imageUrl: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=800&auto=format&fit=crop&q=80',
    defaultSets: 4,
    defaultReps: '6 - 8',
    restTimeSec: 120,
    instructions: [
      'Position bar on upper back/traps. Step back from rack with feet shoulder-width.',
      'Brace core deeply, push hips back, and bend knees to lower hips.',
      'Squat down until thighs are parallel to the floor.',
      'Drive up through whole foot to starting position.'
    ],
    tips: ['Keep chest up and knees tracking in line with toes.'],
    commonMistakes: ['Knees caving inwards on the way up.'],
    category: 'Legs'
  },
  {
    id: 'ex-romanian-deadlift',
    name: 'Romanian Deadlift (RDL)',
    muscleGroup: 'Legs',
    secondaryMuscles: ['Hamstrings', 'Glutes', 'Erectors'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&auto=format&fit=crop&q=80',
    defaultSets: 3,
    defaultReps: '8 - 10',
    restTimeSec: 90,
    instructions: [
      'Stand holding bar at hip height with soft knee bend.',
      'Hinge forward at the hips, pushing glutes backward while keeping spine neutral.',
      'Lower bar along thighs until hamstring stretch is felt.',
      'Drive glutes forward to stand back up.'
    ],
    tips: ['Think about shutting a door behind you with your hips.'],
    commonMistakes: ['Rounding lower back at bottom position.'],
    category: 'Legs'
  },
  {
    id: 'ex-overhead-press',
    name: 'Overhead Barbell Press',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Triceps', 'Upper Back'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    imageUrl: 'https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=800&auto=format&fit=crop&q=80',
    defaultSets: 3,
    defaultReps: '6 - 8',
    restTimeSec: 90,
    instructions: [
      'Hold bar at collarbone height with hands shoulder-width apart.',
      'Brace core, glutes, and thighs tight.',
      'Press the bar straight up overhead, clear head path and lock out overhead.',
      'Lower bar in controlled manner back to chest.'
    ],
    tips: ['Tuck chin slightly as bar passes face, then push head forward under bar.'],
    commonMistakes: ['Excessive arching of lower back.'],
    category: 'Push'
  },
  {
    id: 'ex-cable-tricep-pushdown',
    name: 'Tricep Rope Pushdown',
    muscleGroup: 'Arms',
    secondaryMuscles: ['Triceps Lateral Head'],
    equipment: 'Cable',
    difficulty: 'Beginner',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=80',
    defaultSets: 3,
    defaultReps: '12 - 15',
    restTimeSec: 60,
    instructions: [
      'Attach rope to high pulley. Elbows tucked into sides.',
      'Extend elbows downward, spreading rope handles apart at bottom lockout.',
      'Squeeze triceps for a full second.',
      'Slowly return to 90 degree elbow bend.'
    ],
    tips: ['Keep upper arms completely stationary throughout rep.'],
    commonMistakes: ['Letting elbows flare forward or using bodyweight momentum.'],
    category: 'Push'
  },
  {
    id: 'ex-dumbbell-bicep-curl',
    name: 'Dumbbell Incline Bicep Curl',
    muscleGroup: 'Arms',
    secondaryMuscles: ['Brachialis', 'Forearms'],
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=80',
    defaultSets: 3,
    defaultReps: '10 - 12',
    restTimeSec: 60,
    instructions: [
      'Sit on incline bench letting arms hang straight down holding dumbbells.',
      'Keep upper arms stationary and curl weights toward shoulders.',
      'Supinate wrists (turn thumbs outward) at top for peak contraction.',
      'Lower slowly back to full hang.'
    ],
    tips: ['Focus on strict form and full range of motion.'],
    commonMistakes: ['Swinging shoulders forward to lift weight.'],
    category: 'Pull'
  },
  {
    id: 'ex-hanging-leg-raise',
    name: 'Hanging Leg Raise',
    muscleGroup: 'Core',
    secondaryMuscles: ['Hip Flexors', 'Grip'],
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
    defaultSets: 3,
    defaultReps: '12 - 15',
    restTimeSec: 60,
    instructions: [
      'Hang from pull-up bar with overhand grip.',
      'Engage shoulders so you are not dead hanging passively.',
      'Raise legs up straight until parallel with floor, controlling momentum.',
      'Lower under control without swinging.'
    ],
    tips: ['Bend knees slightly if full straight leg raise is too intense.'],
    commonMistakes: ['Swinging body back and forth like a pendulum.'],
    category: 'Core'
  }
];

export const MOCK_WORKOUTS: Workout[] = [
  {
    id: 'wo-day3-chest-triceps',
    title: 'Day 3 — Chest & Triceps Focus',
    subtitle: 'Hypertrophy & Strength Builder',
    description: 'Target your upper push muscles with compound presses and isolated tricep builders. Designed to maximize pump and strength.',
    estimatedDurationMin: 55,
    difficulty: 'Beginner',
    muscleGroups: ['Chest', 'Arms', 'Shoulders'],
    category: 'Hypertrophy',
    exercises: [
      { exercise: MOCK_EXERCISES[0], targetSets: 4, targetReps: '8 - 10', targetWeightKg: 65 },
      { exercise: MOCK_EXERCISES[1], targetSets: 3, targetReps: '10 - 12', targetWeightKg: 22 },
      { exercise: MOCK_EXERCISES[5], targetSets: 3, targetReps: '8 - 10', targetWeightKg: 42.5 },
      { exercise: MOCK_EXERCISES[6], targetSets: 3, targetReps: '12 - 15', targetWeightKg: 25 },
      { exercise: MOCK_EXERCISES[8], targetSets: 3, targetReps: '12 - 15', targetWeightKg: 0 }
    ]
  },
  {
    id: 'wo-day1-lower-body',
    title: 'Day 1 — Lower Body & Core',
    subtitle: 'Quad & Posterior Chain Power',
    description: 'Build foundational leg strength with heavy squats, RDLs, and core stabilization routines.',
    estimatedDurationMin: 60,
    difficulty: 'Intermediate',
    muscleGroups: ['Legs', 'Core'],
    category: 'Strength',
    exercises: [
      { exercise: MOCK_EXERCISES[3], targetSets: 4, targetReps: '6 - 8', targetWeightKg: 90 },
      { exercise: MOCK_EXERCISES[4], targetSets: 3, targetReps: '8 - 10', targetWeightKg: 75 },
      { exercise: MOCK_EXERCISES[8], targetSets: 3, targetReps: '12 - 15', targetWeightKg: 0 }
    ]
  },
  {
    id: 'wo-day2-back-biceps',
    title: 'Day 2 — Back & Biceps Pull Routine',
    subtitle: 'Lat Width & Arm Development',
    description: 'Comprehensive pull session emphasizing lat width, upper back thickness, and bicep peak contraction.',
    estimatedDurationMin: 50,
    difficulty: 'Beginner',
    muscleGroups: ['Back', 'Arms'],
    category: 'Hypertrophy',
    exercises: [
      { exercise: MOCK_EXERCISES[2], targetSets: 4, targetReps: '10 - 12', targetWeightKg: 55 },
      { exercise: MOCK_EXERCISES[7], targetSets: 3, targetReps: '10 - 12', targetWeightKg: 14 }
    ]
  }
];

export const MOCK_STREAK: StreakInfo = {
  currentStreakDays: 12,
  bestStreakDays: 21,
  weeklyConsistencyPercent: 86,
  activeDaysThisWeek: [true, true, true, true, false, true, false], // Mon - Sun
  monthlyCompletedDates: [
    '2026-08-01', '2026-08-02', '2026-08-04', '2026-08-05',
    '2026-08-06', '2026-08-08', '2026-08-09', '2026-08-10',
    '2026-08-11', '2026-08-12', '2026-08-13'
  ]
};

export const MOCK_PROGRESS: ProgressSummary = {
  totalWorkouts: 42,
  totalTimeMinutes: 2310,
  totalVolumeKg: 184500,
  exercisesCompletedTotal: 236,
  weightRecords: [
    { date: '2026-07-01', weightKg: 79.2 },
    { date: '2026-07-08', weightKg: 78.5 },
    { date: '2026-07-15', weightKg: 78.0 },
    { date: '2026-07-22', weightKg: 77.4 },
    { date: '2026-07-29', weightKg: 77.0 },
    { date: '2026-08-05', weightKg: 76.7 },
    { date: '2026-08-12', weightKg: 76.5 }
  ],
  volumeProgress: [
    { date: 'Wk 1', volumeKg: 22400 },
    { date: 'Wk 2', volumeKg: 24800 },
    { date: 'Wk 3', volumeKg: 26100 },
    { date: 'Wk 4', volumeKg: 28500 },
    { date: 'Wk 5', volumeKg: 31200 },
    { date: 'Wk 6', volumeKg: 33400 }
  ],
  workoutFrequency: [
    { week: 'Wk 1', count: 4 },
    { week: 'Wk 2', count: 4 },
    { week: 'Wk 3', count: 5 },
    { week: 'Wk 4', count: 4 },
    { week: 'Wk 5', count: 4 },
    { week: 'Wk 6', count: 5 }
  ]
};

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, id: 'u1', name: 'Marcus Sterling', username: 'm_sterling', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', xp: 14850, streakDays: 34, workoutsCompleted: 88, badge: '👑 Titan' },
  { rank: 2, id: 'u2', name: 'Elena Rostova', username: 'elena_fit', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', xp: 13200, streakDays: 28, workoutsCompleted: 74, badge: '⚡ Iron Athlete' },
  { rank: 3, id: 'u3', name: 'David Vance', username: 'dvance_shred', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', xp: 11900, streakDays: 22, workoutsCompleted: 65, badge: '🔥 Powerhouse' },
  { rank: 4, id: 'u4', name: 'Alex Rivera (You)', username: 'alex_rivera', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', xp: 9450, streakDays: 12, workoutsCompleted: 42, isCurrentUser: true, badge: '🚀 Rising Star' },
  { rank: 5, id: 'u5', name: 'Sarah Chen', username: 'sarah_lift', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', xp: 8800, streakDays: 10, workoutsCompleted: 39, badge: '💪 Beast Mode' },
  { rank: 6, id: 'u6', name: 'Liam O\'Connor', username: 'liam_fit', avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80', xp: 7600, streakDays: 8, workoutsCompleted: 31 },
  { rank: 7, id: 'u7', name: 'Zoe Miller', username: 'zoe_m', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80', xp: 6900, streakDays: 5, workoutsCompleted: 27 }
];

export const MOCK_NUTRITION: DailyNutrition = {
  targetCalories: 2650,
  consumedCalories: 1980,
  targetProteinGrams: 175,
  consumedProteinGrams: 142,
  targetCarbsGrams: 280,
  consumedCarbsGrams: 210,
  targetFatGrams: 75,
  consumedFatGrams: 58,
  waterGlasses: 7,
  targetWaterGlasses: 10,
  meals: [
    {
      id: 'm1',
      name: 'High Protein Oats & Eggs',
      foodItems: '4 Egg Whites + 2 Whole Eggs, 80g Oats, 1 tbsp Almond Butter, 1 Scoop Whey',
      calories: 650,
      proteinGrams: 48,
      carbsGrams: 62,
      fatGrams: 18,
      timeOfDay: 'Breakfast'
    },
    {
      id: 'm2',
      name: 'Grilled Chicken Rice Bowl',
      foodItems: '200g Grilled Chicken Breast, 150g Jasmine Rice, Steamed Broccoli & Avocado',
      calories: 720,
      proteinGrams: 56,
      carbsGrams: 75,
      fatGrams: 16,
      timeOfDay: 'Lunch'
    },
    {
      id: 'm3',
      name: 'Pre-Workout Banana & Rice Cake',
      foodItems: '2 Rice cakes, 1 tbsp Peanut Butter, 1 Large Banana',
      calories: 280,
      proteinGrams: 8,
      carbsGrams: 48,
      fatGrams: 8,
      timeOfDay: 'Snack'
    },
    {
      id: 'm4',
      name: 'Salmon & Roasted Sweet Potatoes',
      foodItems: '180g Atlantic Salmon, 200g Roasted Sweet Potato, Mixed Greens',
      calories: 610,
      proteinGrams: 42,
      carbsGrams: 45,
      fatGrams: 24,
      timeOfDay: 'Dinner'
    }
  ]
};

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    title: '🔥 Streak Milestone Unlocked!',
    message: "You're on a 12-day workout streak. Keep up the unstoppable momentum!",
    timestamp: '10 min ago',
    type: 'streak',
    isRead: false,
    actionUrl: '/streak'
  },
  {
    id: 'n2',
    title: '🎉 New Personal Record!',
    message: 'You pressed 65kg x 10 reps on Bench Press. That is +5kg over your previous best!',
    timestamp: 'Yesterday',
    type: 'pr',
    isRead: false,
    actionUrl: '/progress'
  },
  {
    id: 'n3',
    title: '💪 Today\'s Workout Ready',
    message: 'Day 3 — Chest & Triceps is scheduled for today. Estimated duration 55 min.',
    timestamp: '2 hours ago',
    type: 'workout',
    isRead: true,
    actionUrl: '/workout'
  },
  {
    id: 'n4',
    title: '📈 Weekly Progress Up +14%',
    message: 'Your total training volume reached 33,400 kg this week. Excellent consistency!',
    timestamp: '2 days ago',
    type: 'progress',
    isRead: true,
    actionUrl: '/progress'
  }
];
