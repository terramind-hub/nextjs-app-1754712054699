'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Target, Plus, Calendar as CalendarIcon, Trophy, TrendingUp, Clock, Dumbbell, Heart, Zap, Edit, Trash2, CheckCircle, AlertCircle, XCircle, Star } from 'lucide-react';
import { GoalTracker } from '@/components/GoalTracker';
import { format } from 'date-fns';

export const metadata: Metadata = {
  title: 'Goals - Fitness Tracker',
  description: 'Set and track your fitness goals',
};

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'weight_loss' | 'muscle_gain' | 'endurance' | 'strength' | 'flexibility' | 'general';
  type: 'numeric' | 'boolean' | 'duration';
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: Date;
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused' | 'failed';
  createdAt: Date;
  completedAt?: Date;
  milestones: Milestone[];
}

interface Milestone {
  id: string;
  title: string;
  targetValue: number;
  completed: boolean;
  completedAt?: Date;
}

const goalCategories = [
  { value: 'weight_loss', label: 'Weight Loss', icon: TrendingUp, color: 'bg-red-500' },
  { value: 'muscle_gain', label: 'Muscle Gain', icon: Dumbbell, color: 'bg-blue-500' },
  { value: 'endurance', label: 'Endurance', icon: Heart, color: 'bg-green-500' },
  { value: 'strength', label: 'Strength', icon: Zap, color: 'bg-yellow-500' },
  { value: 'flexibility', label: 'Flexibility', icon: Star, color: 'bg-purple-500' },
  { value: 'general', label: 'General Fitness', icon: Target, color: 'bg-gray-500' },
];

const priorityColors = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

const statusColors = {
  active: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  paused: 'bg-yellow-100 text-yellow-800',
  failed: 'bg-red-100 text-red-800',
};

const statusIcons = {
  active: AlertCircle,
  completed: CheckCircle,
  paused: Clock,
  failed: XCircle,
};

function getCategoryColor(category: string) {
  const categoryData = goalCategories.find(cat => cat.value === category);
  return categoryData?.color || 'bg-gray-500';
}

function getCategoryIcon(category: string) {
  const categoryData = goalCategories.find(cat => cat.value === category);
  return categoryData?.icon || Target;
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Lose 10 pounds',
      description: 'Reduce body weight by 10 pounds through consistent exercise and healthy eating',
      category: 'weight_loss',
      type: 'numeric',
      targetValue: 10,
      currentValue: 3.5,
      unit: 'lbs',
      deadline: new Date('2024-06-01'),
      priority: 'high',
      status: 'active',
      createdAt: new Date('2024-01-01'),
      milestones: [
        { id: '1', title: '2.5 lbs lost', targetValue: 2.5, completed: true, completedAt: new Date('2024-01-15') },
        { id: '2', title: '5 lbs lost', targetValue: 5, completed: false },
        { id: '3', title: '7.5 lbs lost', targetValue: 7.5, completed: false },
      ],
    },
    {
      id: '2',
      title: 'Bench Press 200 lbs',
      description: 'Increase bench press max to 200 pounds',
      category: 'strength',
      type: 'numeric',
      targetValue: 200,
      currentValue: 165,
      unit: 'lbs',
      deadline: new Date('2024-08-01'),
      priority: 'medium',
      status: 'active',
      createdAt: new Date('2024-01-15'),
      milestones: [
        { id: '1', title: '170 lbs', targetValue: 170, completed: false },
        { id: '2', title: '185 lbs', targetValue: 185, completed: false },
      ],
    },
    {
      id: '3',
      title: 'Run 5K under 25 minutes',
      description: 'Complete a 5K run in under 25 minutes',
      category: 'endurance',
      type: 'duration',
      targetValue: 25,
      currentValue: 28.5,
      unit: 'minutes',
      deadline: new Date('2024-05-01'),
      priority: 'medium',
      status: 'active',
      createdAt: new Date('2024-02-01'),
      milestones: [
        { id: '1', title: 'Under 28 minutes', targetValue: 28, completed: true, completedAt: new Date('2024-02-15') },
        { id: '2', title: 'Under 26.5 minutes', targetValue: 26.5, completed: false },
      ],
    },
  ]);

  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  // New goal form state
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'general',
    type: 'numeric',
    targetValue: 0,
    unit: '',
    deadline: new Date(),
    priority: 'medium',
  });

  const filteredGoals = goals.filter(goal => {
    if (filter === 'all') return true;
    return goal.status === filter;
  });

  const sortedGoals = [...filteredGoals].sort((a, b) => {
    switch (sortBy) {
      case 'deadline':
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'progress':
        const progressA = (a.currentValue / a.targetValue) * 100;
        const progressB = (b.currentValue / b.targetValue) * 100;
        return progressB - progressA;
      default:
        return 0;
    }
  });

  const handleAddGoal = () => {
    const goal: Goal = {
      id: Date.now().toString(),
      ...newGoal,
      currentValue: 0,
      status: 'active',
      createdAt: new Date(),
      milestones: [],
    };
    setGoals([...goals, goal]);
    setNewGoal({
      title: '',
      description: '',
      category: 'general',
      type: 'numeric',
      targetValue: 0,
      unit: '',
      deadline: new Date(),
      priority: 'medium',
    });
    setIsAddGoalOpen(false);
  };

  const handleEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
  };

  const handleUpdateGoal = (updatedGoal: Goal) => {
    setGoals(goals.map(goal => goal.id === updatedGoal.id ? updatedGoal : goal));
    setEditingGoal(null);
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const handleUpdateProgress = (goalId: string, newValue: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const updatedGoal = { ...goal, currentValue: newValue };
        if (newValue >= goal.targetValue && goal.status === 'active') {
          updatedGoal.status = 'completed';
          updatedGoal.completedAt = new Date();
        }
        return updatedGoal;
      }
      return goal;
    }));
  };

  const getProgressPercentage = (goal: Goal) => {
    return Math.min((goal.currentValue / goal.targetValue) * 100, 100);
  };

  const getDaysRemaining = (deadline: Date) => {
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const activeGoals = goals.filter(goal => goal.status === 'active').length;
  const completedGoals = goals.filter(goal => goal.status === 'completed').length;
  const overallProgress = goals.length > 0 ? (completedGoals / goals.length) * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Goals</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Set, track, and achieve your fitness goals
          </p>
        </div>
        <Dialog open={isAddGoalOpen} onOpenChange={setIsAddGoalOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>
                Set a new fitness goal to track your progress
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Goal Title</Label>
                  <Input
                    id="title"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                    placeholder="e.g., Lose 10 pounds"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={newGoal.category} onValueChange={(value) => setNewGoal({ ...newGoal, category: value as any })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {goalCategories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  placeholder="Describe your goal in detail..."
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="targetValue">Target Value</Label>
                  <Input
                    id="targetValue"
                    type="number"
                    value={newGoal.targetValue}
                    onChange={(e) => setNewGoal({ ...newGoal, targetValue: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Input
                    id="unit"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                    placeholder="e.g., lbs, minutes, reps"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={newGoal.priority} onValueChange={(value) => setNewGoal({ ...newGoal, priority: value as any })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Deadline</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {format(newGoal.deadline, 'PPP')}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={newGoal.deadline}
                      onSelect={(date) => date && setNewGoal({ ...newGoal, deadline: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddGoalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddGoal} disabled={!newGoal.title || !newGoal.targetValue}>
                  Create Goal
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Goals</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{goals.length}</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Goals</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{activeGoals}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{completedGoals}</p>
              </div>
              <Trophy className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{overallProgress.toFixed(0)}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Label htmlFor="filter" className="text-sm font-medium mb-2 block">Filter by Status</Label>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Goals</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1">
          <Label htmlFor="sort" className="text-sm font-medium mb-2 block">Sort by</Label>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="deadline">Deadline</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
              <SelectItem value="progress">Progress</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Goals List */}
      <div className="space-y-6">
        {sortedGoals.map((goal) => {
          const CategoryIcon = getCategoryIcon(goal.category);
          const StatusIcon = statusIcons[goal.status];
          const progressPercentage = getProgressPercentage(goal);
          const daysRemaining = getDaysRemaining(goal.deadline);

          return (
            <Card key={goal.id} className="overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${getCategoryColor(goal.category)}`}>
                      <CategoryIcon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      <CardDescription className="mt-1">{goal.description}</CardDescription>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className={statusColors[goal.status]}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {goal.status.charAt(0).toUpperCase() + goal.status.slice(1)}
                        </Badge>
                        <Badge variant="outline" className={priorityColors[goal.priority]}>
                          {goal.priority.charAt(0).toUpperCase() + goal.priority.slice(1)} Priority
                        </Badge>
                        <Badge variant="outline">
                          <CalendarIcon className="h-3 w-3 mr-1" />
                          {daysRemaining > 0 ? `${daysRemaining} days left` : 'Overdue'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEditGoal(goal)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDeleteGoal(goal.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {goal.currentValue} / {goal.targetValue} {goal.unit}
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                    <p className="text-xs text-gray-500 mt-1">{progressPercentage.toFixed(1)}% complete</p>
                  </div>

                  {/* Milestones */}
                  {goal.milestones.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-2">Milestones</h4>
                      <div className="space-y-2">
                        {goal.milestones.map((milestone) => (
                          <div key={milestone.id} className="flex items-center gap-2">
                            <CheckCircle className={`h-4 w-4 ${milestone.completed ? 'text-green-500' : 'text-gray-300'}`} />
                            <span className={`text-sm ${milestone.completed ? 'line-through text-gray-500' : ''}`}>
                              {milestone.title}
                            </span>
                            {milestone.completed && milestone.completedAt && (
                              <span className="text-xs text-gray-400">
                                ({format(milestone.completedAt, 'MMM d')})
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Update Progress */}
                  {goal.status === 'active' && (
                    <div className="flex items-center gap-2 pt-2 border-t">
                      <Label htmlFor={`progress-${goal.id}`} className="text-sm">Update Progress:</Label>
                      <Input
                        id={`progress-${goal.id}`}
                        type="number"
                        value={goal.currentValue}
                        onChange={(e) => handleUpdateProgress(goal.id, parseFloat(e.target.value) || 0)}
                        className="w-24"
                        step="0.1"
                      />
                      <span className="text-sm text-gray-500">{goal.unit}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {sortedGoals.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No goals found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {filter === 'all' ? 'Start by creating your first fitness goal' : `No ${filter} goals found`}
            </p>
            <Button onClick={() => setIsAddGoalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Goal Tracker Component */}
      <div className="mt-8">
        <GoalTracker />
      </div>
    </div>
  );
}