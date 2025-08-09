// Mock data for the fitness tracker application
// This file contains sample data for workouts, exercises, goals, and user progress

import { generateId } from './utils';

// Sample user profile data
export const sampleUserProfile = {
  id: generateId(),
  name: 'John Doe',
  email: 'john.doe@example.com',
  age: 28,
  height: 175, // cm
  weight: 70, // kg
  fitnessLevel: 'intermediate',
  joinDate: '2024-01-15',
  avatar: '/avatars/john-doe.jpg',
  bio: 'Passionate about fitness and healthy living. Love strength training and running.',
  location: 'San Francisco, CA',
  phone: '+1 (555) 123-4567',
  birthday: '1995-06-15',
  goals: ['weight_loss', 'muscle_gain', 'endurance'],
  preferences: {
    units: 'metric', // metric or imperial
    theme: 'system', // light, dark, system
    notifications: {
      workoutReminders: true,
      goalDeadlines: true,
      achievements: true,
      weeklyReports: true,
    },
    privacy: {
      profileVisibility: 'public',
      workoutVisibility: 'friends',
      progressVisibility: 'private',
    },
  },
};

// Sample workout data
export const sampleWorkouts = [
  {
    id: generateId(),
    name: 'Morning Strength Training',
    type: 'strength',
    date: '2024-01-20',
    duration: 3600, // seconds
    calories: 450,
    notes: 'Great session, felt strong today!',
    exercises: [
      {
        id: generateId(),
        name: 'Bench Press',
        sets: 4,
        reps: 8,
        weight: 80,
        restTime: 120,
        notes: 'Increased weight from last session',
      },
      {
        id: generateId(),
        name: 'Squats',
        sets: 4,
        reps: 10,
        weight: 100,
        restTime: 180,
        notes: 'Good form maintained',
      },
      {
        id: generateId(),
        name: 'Deadlifts',
        sets: 3,
        reps: 6,
        weight: 120,
        restTime: 180,
        notes: 'Personal record!',
      },
    ],
    completed: true,
  },
  {
    id: generateId(),
    name: 'Evening Cardio',
    type: 'cardio',
    date: '2024-01-19',
    duration: 2400, // seconds
    calories: 320,
    notes: 'Nice run in the park',
    exercises: [
      {
        id: generateId(),
        name: 'Running',
        duration: 2400,
        distance: 5.2,
        pace: '4:37',
        heartRate: 165,
        notes: 'Felt good throughout',
      },
    ],
    completed: true,
  },
  {
    id: generateId(),
    name: 'Yoga Flow',
    type: 'flexibility',
    date: '2024-01-18',
    duration: 3000, // seconds
    calories: 180,
    notes: 'Relaxing session before bed',
    exercises: [
      {
        id: generateId(),
        name: 'Sun Salutation',
        sets: 5,
        duration: 600,
        notes: 'Good warm-up',
      },
      {
        id: generateId(),
        name: 'Warrior Poses',
        duration: 900,
        notes: 'Improved balance',
      },
      {
        id: generateId(),
        name: 'Meditation',
        duration: 600,
        notes: 'Very peaceful',
      },
    ],
    completed: true,
  },
];

// Sample exercise library
export const sampleExercises = [
  {
    id: generateId(),
    name: 'Push-ups',
    category: 'strength',
    muscleGroups: ['chest', 'shoulders', 'triceps'],
    equipment: ['bodyweight'],
    difficulty: 'beginner',
    instructions: [
      'Start in a plank position with hands slightly wider than shoulders',
      'Lower your body until chest nearly touches the floor',
      'Push back up to starting position',
      'Keep your core tight throughout the movement',
    ],
    tips: [
      'Keep your body in a straight line',
      'Don\'t let your hips sag or pike up',
      'Control the movement, don\'t rush',
    ],
    duration: 0,
    calories: 8, // per minute
    image: '/exercises/pushups.jpg',
    video: '/exercises/pushups.mp4',
    isFavorite: true,
  },
  {
    id: generateId(),
    name: 'Squats',
    category: 'strength',
    muscleGroups: ['quadriceps', 'glutes', 'hamstrings'],
    equipment: ['bodyweight'],
    difficulty: 'beginner',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body as if sitting back into a chair',
      'Keep your chest up and knees behind toes',
      'Return to starting position',
    ],
    tips: [
      'Keep your weight on your heels',
      'Don\'t let knees cave inward',
      'Go as low as your mobility allows',
    ],
    duration: 0,
    calories: 10,
    image: '/exercises/squats.jpg',
    video: '/exercises/squats.mp4',
    isFavorite: false,
  },
  {
    id: generateId(),
    name: 'Running',
    category: 'cardio',
    muscleGroups: ['legs', 'core'],
    equipment: ['none'],
    difficulty: 'intermediate',
    instructions: [
      'Start with a light warm-up walk',
      'Gradually increase pace to comfortable running speed',
      'Maintain steady breathing rhythm',
      'Cool down with walking and stretching',
    ],
    tips: [
      'Land on midfoot, not heel',
      'Keep cadence around 180 steps per minute',
      'Stay hydrated',
    ],
    duration: 30, // minutes
    calories: 12, // per minute
    image: '/exercises/running.jpg',
    video: '/exercises/running.mp4',
    isFavorite: true,
  },
  {
    id: generateId(),
    name: 'Plank',
    category: 'strength',
    muscleGroups: ['core', 'shoulders'],
    equipment: ['bodyweight'],
    difficulty: 'beginner',
    instructions: [
      'Start in push-up position',
      'Lower to forearms, keeping body straight',
      'Hold position while breathing normally',
      'Keep core tight and hips level',
    ],
    tips: [
      'Don\'t hold your breath',
      'Focus on quality over duration',
      'Keep neck neutral',
    ],
    duration: 60, // seconds
    calories: 5,
    image: '/exercises/plank.jpg',
    video: '/exercises/plank.mp4',
    isFavorite: false,
  },
  {
    id: generateId(),
    name: 'Burpees',
    category: 'cardio',
    muscleGroups: ['full body'],
    equipment: ['bodyweight'],
    difficulty: 'advanced',
    instructions: [
      'Start standing, then squat down and place hands on floor',
      'Jump feet back into plank position',
      'Do a push-up (optional)',
      'Jump feet back to squat position',
      'Jump up with arms overhead',
    ],
    tips: [
      'Move at your own pace',
      'Modify by stepping instead of jumping',
      'Keep core engaged throughout',
    ],
    duration: 0,
    calories: 15,
    image: '/exercises/burpees.jpg',
    video: '/exercises/burpees.mp4',
    isFavorite: false,
  },
];

// Sample goals data
export const sampleGoals = [
  {
    id: generateId(),
    title: 'Lose 10 pounds',
    description: 'Reach target weight of 160 lbs through consistent exercise and nutrition',
    category: 'weight_loss',
    priority: 'high',
    status: 'active',
    targetValue: 10,
    currentValue: 3.5,
    unit: 'lbs',
    startDate: '2024-01-01',
    targetDate: '2024-04-01',
    milestones: [
      {
        id: generateId(),
        title: 'Lose first 2 pounds',
        targetValue: 2,
        completed: true,
        completedDate: '2024-01-15',
      },
      {
        id: generateId(),
        title: 'Reach halfway point',
        targetValue: 5,
        completed: false,
        completedDate: null,
      },
      {
        id: generateId(),
        title: 'Final 2 pounds',
        targetValue: 8,
        completed: false,
        completedDate: null,
      },
    ],
    notes: 'Focus on creating a sustainable caloric deficit',
    isArchived: false,
  },
  {
    id: generateId(),
    title: 'Run 5K in under 25 minutes',
    description: 'Improve running pace and endurance to achieve sub-25 minute 5K',
    category: 'endurance',
    priority: 'medium',
    status: 'active',
    targetValue: 25,
    currentValue: 27.5,
    unit: 'minutes',
    startDate: '2024-01-01',
    targetDate: '2024-03-15',
    milestones: [
      {
        id: generateId(),
        title: 'Run 5K under 30 minutes',
        targetValue: 30,
        completed: true,
        completedDate: '2024-01-10',
      },
      {
        id: generateId(),
        title: 'Run 5K under 27 minutes',
        targetValue: 27,
        completed: true,
        completedDate: '2024-01-18',
      },
      {
        id: generateId(),
        title: 'Final goal: under 25 minutes',
        targetValue: 25,
        completed: false,
        completedDate: null,
      },
    ],
    notes: 'Include interval training and tempo runs',
    isArchived: false,
  },
  {
    id: generateId(),
    title: 'Bench Press 200 lbs',
    description: 'Increase bench press strength to 200 lbs for 1 rep max',
    category: 'strength',
    priority: 'high',
    status: 'active',
    targetValue: 200,
    currentValue: 175,
    unit: 'lbs',
    startDate: '2024-01-01',
    targetDate: '2024-06-01',
    milestones: [
      {
        id: generateId(),
        title: 'Bench 180 lbs',
        targetValue: 180,
        completed: true,
        completedDate: '2024-01-12',
      },
      {
        id: generateId(),
        title: 'Bench 190 lbs',
        targetValue: 190,
        completed: false,
        completedDate: null,
      },
      {
        id: generateId(),
        title: 'Final goal: 200 lbs',
        targetValue: 200,
        completed: false,
        completedDate: null,
      },
    ],
    notes: 'Progressive overload with proper form',
    isArchived: false,
  },
];

// Sample progress data
export const sampleProgressData = {
  weight: [
    { date: '2024-01-01', value: 173.5 },
    { date: '2024-01-08', value: 172.8 },
    { date: '2024-01-15', value: 171.2 },
    { date: '2024-01-22', value: 170.1 },
  ],
  workouts: [
    { date: '2024-01-01', value: 0 },
    { date: '2024-01-08', value: 3 },
    { date: '2024-01-15', value: 5 },
    { date: '2024-01-22', value: 4 },
  ],
  strength: {
    benchPress: [
      { date: '2024-01-01', value: 165 },
      { date: '2024-01-08', value: 170 },
      { date: '2024-01-15', value: 175 },
      { date: '2024-01-22', value: 175 },
    ],
    squat: [
      { date: '2024-01-01', value: 185 },
      { date: '2024-01-08', value: 190 },
      { date: '2024-01-15', value: 195 },
      { date: '2024-01-22', value: 200 },
    ],
    deadlift: [
      { date: '2024-01-01', value: 225 },
      { date: '2024-01-08', value: 235 },
      { date: '2024-01-15', value: 240 },
      { date: '2024-01-22', value: 245 },
    ],
  },
  cardio: {
    running: [
      { date: '2024-01-01', distance: 0, time: 0 },
      { date: '2024-01-08', distance: 12.5, time: 3600 },
      { date: '2024-01-15', distance: 15.2, time: 4200 },
      { date: '2024-01-22', distance: 18.7, time: 5100 },
    ],
  },
  calories: [
    { date: '2024-01-01', burned: 0, consumed: 2200 },
    { date: '2024-01-08', burned: 1850, consumed: 2100 },
    { date: '2024-01-15', burned: 2100, consumed: 2000 },
    { date: '2024-01-22', burned: 1950, consumed: 2050 },
  ],
};

// Sample achievements data
export const sampleAchievements = [
  {
    id: generateId(),
    title: 'First Workout',
    description: 'Completed your first workout',
    icon: 'trophy',
    category: 'milestone',
    unlockedDate: '2024-01-02',
    points: 10,
  },
  {
    id: generateId(),
    title: 'Week Warrior',
    description: 'Completed 5 workouts in a week',
    icon: 'flame',
    category: 'consistency',
    unlockedDate: '2024-01-15',
    points: 25,
  },
  {
    id: generateId(),
    title: 'Strength Seeker',
    description: 'Increased bench press by 10 lbs',
    icon: 'dumbbell',
    category: 'strength',
    unlockedDate: '2024-01-18',
    points: 20,
  },
  {
    id: generateId(),
    title: 'Distance Runner',
    description: 'Ran a total of 50 miles',
    icon: 'target',
    category: 'endurance',
    unlockedDate: '2024-01-20',
    points: 30,
  },
];

// Sample dashboard metrics
export const sampleDashboardMetrics = {
  totalWorkouts: 24,
  totalCalories: 8450,
  totalDistance: 87.5,
  totalDuration: 28800, // seconds
  weeklyGoals: {
    workouts: { current: 4, target: 5 },
    calories: { current: 1850, target: 2000 },
    duration: { current: 7200, target: 8400 },
  },
  recentAchievements: sampleAchievements.slice(0, 3),
  currentStreak: 7,
  personalRecords: {
    benchPress: 175,
    squat: 200,
    deadlift: 245,
    longestRun: 8.2,
    fastestMile: '6:45',
  },
};

// Exercise categories and metadata
export const exerciseCategories = [
  { id: 'strength', name: 'Strength Training', icon: 'dumbbell', color: 'blue' },
  { id: 'cardio', name: 'Cardiovascular', icon: 'heart', color: 'red' },
  { id: 'flexibility', name: 'Flexibility', icon: 'zap', color: 'green' },
  { id: 'sports', name: 'Sports', icon: 'target', color: 'orange' },
  { id: 'functional', name: 'Functional', icon: 'activity', color: 'purple' },
];

export const muscleGroups = [
  'chest', 'back', 'shoulders', 'biceps', 'triceps', 'forearms',
  'core', 'abs', 'obliques', 'quadriceps', 'hamstrings', 'glutes',
  'calves', 'full body', 'legs', 'arms', 'upper body', 'lower body'
];

export const equipmentTypes = [
  'bodyweight', 'dumbbells', 'barbell', 'kettlebell', 'resistance bands',
  'pull-up bar', 'bench', 'cable machine', 'treadmill', 'stationary bike',
  'rowing machine', 'medicine ball', 'foam roller', 'yoga mat', 'none'
];

export const difficultyLevels = [
  { id: 'beginner', name: 'Beginner', color: 'green' },
  { id: 'intermediate', name: 'Intermediate', color: 'yellow' },
  { id: 'advanced', name: 'Advanced', color: 'red' },
];

// Goal categories and metadata
export const goalCategories = [
  { id: 'weight_loss', name: 'Weight Loss', icon: 'trending-down', color: 'red' },
  { id: 'muscle_gain', name: 'Muscle Gain', icon: 'dumbbell', color: 'blue' },
  { id: 'endurance', name: 'Endurance', icon: 'heart', color: 'green' },
  { id: 'strength', name: 'Strength', icon: 'zap', color: 'orange' },
  { id: 'flexibility', name: 'Flexibility', icon: 'activity', color: 'purple' },
  { id: 'general', name: 'General Fitness', icon: 'target', color: 'gray' },
];

// Workout templates
export const workoutTemplates = [
  {
    id: generateId(),
    name: 'Push Day',
    type: 'strength',
    description: 'Chest, shoulders, and triceps workout',
    estimatedDuration: 3600,
    exercises: [
      { name: 'Bench Press', sets: 4, reps: 8, restTime: 120 },
      { name: 'Overhead Press', sets: 3, reps: 10, restTime: 90 },
      { name: 'Incline Dumbbell Press', sets: 3, reps: 12, restTime: 90 },
      { name: 'Lateral Raises', sets: 3, reps: 15, restTime: 60 },
      { name: 'Tricep Dips', sets: 3, reps: 12, restTime: 60 },
    ],
  },
  {
    id: generateId(),
    name: 'Pull Day',
    type: 'strength',
    description: 'Back and biceps workout',
    estimatedDuration: 3600,
    exercises: [
      { name: 'Pull-ups', sets: 4, reps: 8, restTime: 120 },
      { name: 'Barbell Rows', sets: 4, reps: 10, restTime: 120 },
      { name: 'Lat Pulldowns', sets: 3, reps: 12, restTime: 90 },
      { name: 'Bicep Curls', sets: 3, reps: 12, restTime: 60 },
      { name: 'Hammer Curls', sets: 3, reps: 12, restTime: 60 },
    ],
  },
  {
    id: generateId(),
    name: 'Leg Day',
    type: 'strength',
    description: 'Lower body strength workout',
    estimatedDuration: 4200,
    exercises: [
      { name: 'Squats', sets: 4, reps: 10, restTime: 180 },
      { name: 'Deadlifts', sets: 4, reps: 6, restTime: 180 },
      { name: 'Leg Press', sets: 3, reps: 15, restTime: 120 },
      { name: 'Leg Curls', sets: 3, reps: 12, restTime: 90 },
      { name: 'Calf Raises', sets: 4, reps: 20, restTime: 60 },
    ],
  },
  {
    id: generateId(),
    name: 'HIIT Cardio',
    type: 'cardio',
    description: 'High-intensity interval training',
    estimatedDuration: 1800,
    exercises: [
      { name: 'Burpees', duration: 30, restTime: 30 },
      { name: 'Mountain Climbers', duration: 30, restTime: 30 },
      { name: 'Jump Squats', duration: 30, restTime: 30 },
      { name: 'High Knees', duration: 30, restTime: 30 },
      { name: 'Plank Jacks', duration: 30, restTime: 30 },
    ],
  },
];

// Nutrition data (basic)
export const sampleNutritionData = {
  dailyCalories: {
    target: 2200,
    consumed: 1850,
    burned: 450,
    remaining: 800,
  },
  macros: {
    protein: { current: 120, target: 150, unit: 'g' },
    carbs: { current: 180, target: 220, unit: 'g' },
    fat: { current: 65, target: 75, unit: 'g' },
  },
  water: {
    current: 6,
    target: 8,
    unit: 'glasses',
  },
};

// Helper functions for data manipulation
export const getWorkoutsByDateRange = (startDate: string, endDate: string) => {
  return sampleWorkouts.filter(workout => {
    const workoutDate = new Date(workout.date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return workoutDate >= start && workoutDate <= end;
  });
};

export const getExercisesByCategory = (category: string) => {
  return sampleExercises.filter(exercise => exercise.category === category);
};

export const getActiveGoals = () => {
  return sampleGoals.filter(goal => goal.status === 'active' && !goal.isArchived);
};

export const getCompletedGoals = () => {
  return sampleGoals.filter(goal => goal.status === 'completed');
};

export const getRecentAchievements = (limit: number = 5) => {
  return sampleAchievements
    .sort((a, b) => new Date(b.unlockedDate).getTime() - new Date(a.unlockedDate).getTime())
    .slice(0, limit);
};

export const getTotalWorkoutTime = () => {
  return sampleWorkouts.reduce((total, workout) => total + workout.duration, 0);
};

export const getTotalCaloriesBurned = () => {
  return sampleWorkouts.reduce((total, workout) => total + workout.calories, 0);
};

export const getWorkoutStreak = () => {
  // Calculate current workout streak
  const sortedWorkouts = sampleWorkouts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < sortedWorkouts.length; i++) {
    const workoutDate = new Date(sortedWorkouts[i].date);
    const daysDiff = Math.floor((today.getTime() - workoutDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === streak) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};