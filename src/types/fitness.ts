// Core fitness tracking types and interfaces

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  dateOfBirth?: Date;
  height?: number; // in cm
  weight?: number; // in kg
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  units: 'metric' | 'imperial';
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationSettings;
  privacy: PrivacySettings;
}

export interface NotificationSettings {
  workoutReminders: boolean;
  goalDeadlines: boolean;
  achievements: boolean;
  weeklyProgress: boolean;
  socialUpdates: boolean;
  email: boolean;
  push: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  workoutVisibility: 'public' | 'friends' | 'private';
  progressVisibility: 'public' | 'friends' | 'private';
  allowDataSharing: boolean;
  allowAnalytics: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  muscleGroups: string[];
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  tips?: string[];
  duration?: number; // in seconds for timed exercises
  sets?: number;
  reps?: number;
  weight?: number; // in kg
  distance?: number; // in meters
  calories?: number;
  restTime?: number; // in seconds
  isFavorite?: boolean;
  imageUrl?: string;
  videoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ExerciseCategory = 
  | 'strength'
  | 'cardio'
  | 'flexibility'
  | 'balance'
  | 'sports'
  | 'yoga'
  | 'pilates'
  | 'crossfit'
  | 'bodyweight'
  | 'powerlifting'
  | 'olympic'
  | 'rehabilitation';

export interface Workout {
  id: string;
  name: string;
  type: WorkoutType;
  exercises: WorkoutExercise[];
  duration: number; // in minutes
  calories: number;
  intensity: 'low' | 'moderate' | 'high' | 'very_high';
  notes?: string;
  date: Date;
  startTime?: Date;
  endTime?: Date;
  isTemplate?: boolean;
  templateId?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type WorkoutType = 
  | 'strength'
  | 'cardio'
  | 'hiit'
  | 'yoga'
  | 'pilates'
  | 'crossfit'
  | 'sports'
  | 'flexibility'
  | 'rehabilitation'
  | 'custom';

export interface WorkoutExercise {
  exerciseId: string;
  exercise: Exercise;
  sets: ExerciseSet[];
  notes?: string;
  restTime?: number; // in seconds
  order: number;
}

export interface ExerciseSet {
  id: string;
  reps?: number;
  weight?: number; // in kg
  duration?: number; // in seconds
  distance?: number; // in meters
  calories?: number;
  restTime?: number; // in seconds
  completed: boolean;
  notes?: string;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: GoalCategory;
  type: GoalType;
  targetValue: number;
  currentValue: number;
  unit: string;
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  startDate: Date;
  targetDate: Date;
  milestones: Milestone[];
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type GoalCategory = 
  | 'weight_loss'
  | 'muscle_gain'
  | 'endurance'
  | 'strength'
  | 'flexibility'
  | 'general_fitness'
  | 'sport_specific'
  | 'rehabilitation'
  | 'lifestyle';

export type GoalType = 
  | 'weight'
  | 'body_fat'
  | 'muscle_mass'
  | 'workout_frequency'
  | 'exercise_duration'
  | 'distance'
  | 'calories'
  | 'strength_pr'
  | 'flexibility_score'
  | 'custom';

export interface Milestone {
  id: string;
  title: string;
  description?: string;
  targetValue: number;
  targetDate: Date;
  completed: boolean;
  completedDate?: Date;
  order: number;
}

export interface ProgressEntry {
  id: string;
  userId: string;
  type: ProgressType;
  value: number;
  unit: string;
  date: Date;
  notes?: string;
  workoutId?: string;
  exerciseId?: string;
  goalId?: string;
  createdAt: Date;
}

export type ProgressType = 
  | 'weight'
  | 'body_fat'
  | 'muscle_mass'
  | 'measurements'
  | 'strength'
  | 'endurance'
  | 'flexibility'
  | 'calories_burned'
  | 'workout_duration'
  | 'distance'
  | 'heart_rate'
  | 'sleep'
  | 'mood'
  | 'energy_level';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  type: AchievementType;
  icon: string;
  color: string;
  requirement: AchievementRequirement;
  unlockedAt?: Date;
  userId: string;
  isUnlocked: boolean;
  progress: number; // 0-100
}

export type AchievementCategory = 
  | 'workout'
  | 'strength'
  | 'cardio'
  | 'consistency'
  | 'goal'
  | 'milestone'
  | 'social'
  | 'special';

export type AchievementType = 
  | 'first_workout'
  | 'workout_streak'
  | 'total_workouts'
  | 'total_duration'
  | 'weight_milestone'
  | 'strength_pr'
  | 'distance_milestone'
  | 'goal_completed'
  | 'consistency'
  | 'variety'
  | 'dedication';

export interface AchievementRequirement {
  type: 'count' | 'streak' | 'total' | 'milestone' | 'percentage';
  value: number;
  timeframe?: 'day' | 'week' | 'month' | 'year' | 'all_time';
  category?: string;
}

export interface DashboardMetric {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  change?: number;
  changeType?: 'increase' | 'decrease';
  icon: string;
  color: string;
  description?: string;
  trend?: number[];
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  description?: string;
  type: WorkoutType;
  exercises: TemplateExercise[];
  estimatedDuration: number; // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
  muscleGroups: string[];
  tags: string[];
  isPublic: boolean;
  createdBy: string;
  usageCount: number;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateExercise {
  exerciseId: string;
  exercise: Exercise;
  sets: number;
  reps?: number;
  duration?: number; // in seconds
  weight?: number; // in kg
  restTime?: number; // in seconds
  notes?: string;
  order: number;
}

export interface NutritionEntry {
  id: string;
  userId: string;
  date: Date;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  waterIntake: number; // in ml
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Meal {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foods: FoodItem[];
  totalCalories: number;
  time?: Date;
}

export interface FoodItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
}

export interface BodyMeasurement {
  id: string;
  userId: string;
  date: Date;
  weight?: number; // in kg
  bodyFat?: number; // percentage
  muscleMass?: number; // in kg
  measurements: {
    chest?: number; // in cm
    waist?: number; // in cm
    hips?: number; // in cm
    biceps?: number; // in cm
    thighs?: number; // in cm
    neck?: number; // in cm
  };
  notes?: string;
  createdAt: Date;
}

export interface WorkoutSession {
  id: string;
  workoutId: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  status: 'in_progress' | 'completed' | 'paused' | 'cancelled';
  currentExerciseIndex: number;
  currentSetIndex: number;
  completedExercises: string[];
  actualDuration?: number; // in minutes
  actualCalories?: number;
  notes?: string;
  heartRateData?: HeartRateData[];
}

export interface HeartRateData {
  timestamp: Date;
  heartRate: number; // beats per minute
  zone: 'resting' | 'fat_burn' | 'cardio' | 'peak';
}

export interface SocialActivity {
  id: string;
  userId: string;
  type: 'workout_completed' | 'goal_achieved' | 'pr_set' | 'milestone_reached';
  data: any;
  visibility: 'public' | 'friends' | 'private';
  likes: number;
  comments: Comment[];
  createdAt: Date;
}

export interface Comment {
  id: string;
  userId: string;
  content: string;
  createdAt: Date;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description?: string;
  duration: number; // in weeks
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  goal: string;
  workouts: PlanWorkout[];
  isPublic: boolean;
  createdBy: string;
  rating: number;
  enrolledUsers: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlanWorkout {
  id: string;
  week: number;
  day: number;
  workoutTemplateId: string;
  workoutTemplate: WorkoutTemplate;
  isRestDay: boolean;
  notes?: string;
}

// Utility types for form handling and API responses
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface FilterOptions {
  category?: ExerciseCategory;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  equipment?: string[];
  muscleGroups?: string[];
  duration?: {
    min?: number;
    max?: number;
  };
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

// Form types for creating/editing entities
export type CreateWorkoutData = Omit<Workout, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;
export type UpdateWorkoutData = Partial<CreateWorkoutData>;

export type CreateExerciseData = Omit<Exercise, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateExerciseData = Partial<CreateExerciseData>;

export type CreateGoalData = Omit<Goal, 'id' | 'userId' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>;
export type UpdateGoalData = Partial<CreateGoalData>;

export type CreateProgressEntryData = Omit<ProgressEntry, 'id' | 'userId' | 'createdAt'>;

// Chart data types for progress visualization
export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  borderColor?: string;
  backgroundColor?: string;
  fill?: boolean;
}

// Timer and stopwatch types for workout sessions
export interface Timer {
  duration: number; // in seconds
  remaining: number; // in seconds
  isRunning: boolean;
  isPaused: boolean;
  startTime?: Date;
  endTime?: Date;
}

export interface Stopwatch {
  elapsed: number; // in seconds
  isRunning: boolean;
  startTime?: Date;
  lapTimes: number[];
}

// Equipment and muscle group constants
export const MUSCLE_GROUPS = [
  'chest', 'back', 'shoulders', 'biceps', 'triceps', 'forearms',
  'abs', 'obliques', 'lower_back', 'glutes', 'quadriceps', 
  'hamstrings', 'calves', 'traps', 'lats', 'delts'
] as const;

export const EQUIPMENT_TYPES = [
  'bodyweight', 'dumbbells', 'barbell', 'kettlebell', 'resistance_bands',
  'pull_up_bar', 'bench', 'squat_rack', 'cable_machine', 'treadmill',
  'stationary_bike', 'rowing_machine', 'elliptical', 'medicine_ball',
  'foam_roller', 'yoga_mat', 'stability_ball', 'suspension_trainer'
] as const;

export type MuscleGroup = typeof MUSCLE_GROUPS[number];
export type EquipmentType = typeof EQUIPMENT_TYPES[number];