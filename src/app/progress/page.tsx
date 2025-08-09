'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Target, 
  Activity, 
  Dumbbell, 
  Heart, 
  Clock, 
  Flame,
  Trophy,
  BarChart3,
  LineChart,
  PieChart,
  Award
} from 'lucide-react';
import { ProgressCharts } from '@/components/ProgressCharts';

export const metadata: Metadata = {
  title: 'Progress Tracking - FitTracker',
  description: 'Track your fitness progress with detailed charts and statistics',
};

interface ProgressMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  changeType: 'increase' | 'decrease';
  target?: number;
  icon: any;
  color: string;
}

interface WorkoutProgress {
  date: string;
  workouts: number;
  duration: number;
  calories: number;
  exercises: number;
}

interface StrengthProgress {
  exercise: string;
  category: string;
  currentWeight: number;
  previousWeight: number;
  improvement: number;
  date: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'workout' | 'strength' | 'cardio' | 'consistency';
  icon: any;
}

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('all');

  // Sample progress metrics
  const progressMetrics: ProgressMetric[] = [
    {
      id: 'weight',
      name: 'Body Weight',
      value: 75.2,
      unit: 'kg',
      change: -2.3,
      changeType: 'decrease',
      target: 72,
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 'muscle',
      name: 'Muscle Mass',
      value: 42.8,
      unit: 'kg',
      change: 1.5,
      changeType: 'increase',
      target: 45,
      icon: Dumbbell,
      color: 'text-green-600'
    },
    {
      id: 'bodyfat',
      name: 'Body Fat',
      value: 18.5,
      unit: '%',
      change: -1.2,
      changeType: 'decrease',
      target: 15,
      icon: TrendingDown,
      color: 'text-orange-600'
    },
    {
      id: 'cardio',
      name: 'Cardio Fitness',
      value: 85,
      unit: 'score',
      change: 8,
      changeType: 'increase',
      target: 90,
      icon: Heart,
      color: 'text-red-600'
    }
  ];

  // Sample workout progress data
  const workoutProgress: WorkoutProgress[] = [
    { date: '2024-01-01', workouts: 4, duration: 240, calories: 1200, exercises: 16 },
    { date: '2024-01-08', workouts: 5, duration: 300, calories: 1500, exercises: 20 },
    { date: '2024-01-15', workouts: 3, duration: 180, calories: 900, exercises: 12 },
    { date: '2024-01-22', workouts: 6, duration: 360, calories: 1800, exercises: 24 },
    { date: '2024-01-29', workouts: 4, duration: 240, calories: 1200, exercises: 16 },
  ];

  // Sample strength progress data
  const strengthProgress: StrengthProgress[] = [
    {
      exercise: 'Bench Press',
      category: 'Chest',
      currentWeight: 85,
      previousWeight: 80,
      improvement: 6.25,
      date: '2024-01-29'
    },
    {
      exercise: 'Squat',
      category: 'Legs',
      currentWeight: 120,
      previousWeight: 115,
      improvement: 4.35,
      date: '2024-01-28'
    },
    {
      exercise: 'Deadlift',
      category: 'Back',
      currentWeight: 140,
      previousWeight: 135,
      improvement: 3.70,
      date: '2024-01-27'
    },
    {
      exercise: 'Overhead Press',
      category: 'Shoulders',
      currentWeight: 55,
      previousWeight: 52.5,
      improvement: 4.76,
      date: '2024-01-26'
    }
  ];

  // Sample achievements
  const recentAchievements: Achievement[] = [
    {
      id: '1',
      title: 'Consistency Champion',
      description: 'Completed 30 days of consecutive workouts',
      date: '2024-01-29',
      type: 'consistency',
      icon: Trophy
    },
    {
      id: '2',
      title: 'Strength Milestone',
      description: 'Achieved 100kg squat personal record',
      date: '2024-01-25',
      type: 'strength',
      icon: Award
    },
    {
      id: '3',
      title: 'Cardio Beast',
      description: 'Ran 10km in under 45 minutes',
      date: '2024-01-20',
      type: 'cardio',
      icon: Heart
    }
  ];

  const getProgressColor = (current: number, target?: number) => {
    if (!target) return 'bg-blue-500';
    const percentage = (current / target) * 100;
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getChangeIcon = (changeType: 'increase' | 'decrease') => {
    return changeType === 'increase' ? TrendingUp : TrendingDown;
  };

  const getChangeColor = (changeType: 'increase' | 'decrease', isPositive: boolean) => {
    if ((changeType === 'increase' && isPositive) || (changeType === 'decrease' && !isPositive)) {
      return 'text-green-600';
    }
    return 'text-red-600';
  };

  const formatChange = (change: number, unit: string) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change}${unit}`;
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Progress Tracking</h1>
          <p className="text-muted-foreground">Monitor your fitness journey and achievements</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Progress Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {progressMetrics.map((metric) => {
          const IconComponent = metric.icon;
          const ChangeIcon = getChangeIcon(metric.changeType);
          const isPositiveChange = metric.changeType === 'increase' ? metric.change > 0 : metric.change < 0;
          
          return (
            <Card key={metric.id} className="relative overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.name}
                  </CardTitle>
                  <IconComponent className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">
                      {metric.value}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {metric.unit}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <ChangeIcon className={`h-3 w-3 ${getChangeColor(metric.changeType, isPositiveChange)}`} />
                    <span className={`text-xs ${getChangeColor(metric.changeType, isPositiveChange)}`}>
                      {formatChange(Math.abs(metric.change), metric.unit)} from last month
                    </span>
                  </div>

                  {metric.target && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Progress to goal</span>
                        <span>{Math.round((metric.value / metric.target) * 100)}%</span>
                      </div>
                      <Progress 
                        value={(metric.value / metric.target) * 100} 
                        className="h-1"
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts and Detailed Progress */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="workouts" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Workouts
          </TabsTrigger>
          <TabsTrigger value="strength" className="flex items-center gap-2">
            <Dumbbell className="h-4 w-4" />
            Strength
          </TabsTrigger>
          <TabsTrigger value="achievements" className="flex items-center gap-2">
            <Trophy className="h-4 w-4" />
            Achievements
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="h-5 w-5" />
                  Body Composition Trends
                </CardTitle>
                <CardDescription>
                  Track changes in weight, muscle mass, and body fat over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProgressCharts type="body-composition" timeRange={timeRange} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Workout Distribution
                </CardTitle>
                <CardDescription>
                  Breakdown of workout types and frequency
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProgressCharts type="workout-distribution" timeRange={timeRange} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="workouts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Workout Progress
              </CardTitle>
              <CardDescription>
                Weekly workout statistics and trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProgressCharts type="workout-progress" timeRange={timeRange} />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {workoutProgress.slice(-4).map((week, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">
                    Week of {new Date(week.date).toLocaleDateString()}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Workouts</span>
                    <span className="font-medium">{week.workouts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Duration</span>
                    <span className="font-medium">{Math.round(week.duration / 60)}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Calories</span>
                    <span className="font-medium">{week.calories}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Exercises</span>
                    <span className="font-medium">{week.exercises}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="strength" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5" />
                Strength Progress
              </CardTitle>
              <CardDescription>
                Track your personal records and strength improvements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProgressCharts type="strength-progress" timeRange={timeRange} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Personal Records</CardTitle>
              <CardDescription>
                Your latest strength achievements and improvements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {strengthProgress.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="font-medium">{record.exercise}</div>
                      <div className="text-sm text-muted-foreground">{record.category}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(record.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="font-bold text-lg">{record.currentWeight}kg</div>
                      <div className="flex items-center gap-1 text-green-600">
                        <TrendingUp className="h-3 w-3" />
                        <span className="text-sm">+{record.improvement}%</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        from {record.previousWeight}kg
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Recent Achievements
              </CardTitle>
              <CardDescription>
                Celebrate your fitness milestones and accomplishments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAchievements.map((achievement) => {
                  const IconComponent = achievement.icon;
                  return (
                    <div key={achievement.id} className="flex items-start gap-4 p-4 border rounded-lg">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="font-medium">{achievement.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {achievement.description}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {achievement.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(achievement.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="text-center">
                <Trophy className="h-8 w-8 text-yellow-500 mx-auto" />
                <CardTitle>Total Achievements</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold">24</div>
                <p className="text-sm text-muted-foreground">Unlocked so far</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Flame className="h-8 w-8 text-orange-500 mx-auto" />
                <CardTitle>Current Streak</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold">30</div>
                <p className="text-sm text-muted-foreground">Days in a row</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Target className="h-8 w-8 text-blue-500 mx-auto" />
                <CardTitle>Goals Completed</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold">8</div>
                <p className="text-sm text-muted-foreground">This month</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}