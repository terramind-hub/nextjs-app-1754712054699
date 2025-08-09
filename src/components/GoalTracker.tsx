'use client';

import { useState } from 'react';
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
import { Target, Plus, Calendar as CalendarIcon, Trophy, TrendingUp, Clock, Dumbbell, Heart, Zap, Edit, Trash2, CheckCircle, AlertCircle, XCircle, Star, Save, X, Filter, BarChart3, Award, Flame } from 'lucide-react';
import { format } from 'date-fns';

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'strength' | 'cardio' | 'weight' | 'endurance' | 'flexibility' | 'nutrition';
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused' | 'overdue';
  targetValue: number;
  currentValue: number;
  unit: string;
  startDate: Date;
  targetDate: Date;
  milestones: Milestone[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Milestone {
  id: string;
  title: string;
  targetValue: number;
  completed: boolean;
  completedAt?: Date;
}

interface GoalTrackerProps {
  goals?: Goal[];
  onGoalUpdate?: (goal: Goal) => void;
  onGoalDelete?: (goalId: string) => void;
  onGoalCreate?: (goal: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  showCreateButton?: boolean;
  compact?: boolean;
}

const goalCategories = [
  { value: 'strength', label: 'Strength Training', icon: Dumbbell, color: 'bg-red-500' },
  { value: 'cardio', label: 'Cardiovascular', icon: Heart, color: 'bg-pink-500' },
  { value: 'weight', label: 'Weight Management', icon: Target, color: 'bg-blue-500' },
  { value: 'endurance', label: 'Endurance', icon: Zap, color: 'bg-yellow-500' },
  { value: 'flexibility', label: 'Flexibility', icon: Star, color: 'bg-purple-500' },
  { value: 'nutrition', label: 'Nutrition', icon: Trophy, color: 'bg-green-500' }
];

const priorityColors = {
  low: 'bg-gray-500',
  medium: 'bg-yellow-500',
  high: 'bg-red-500'
};

const statusColors = {
  active: 'bg-blue-500',
  completed: 'bg-green-500',
  paused: 'bg-yellow-500',
  overdue: 'bg-red-500'
};

const statusIcons = {
  active: Target,
  completed: CheckCircle,
  paused: AlertCircle,
  overdue: XCircle
};

function getCategoryColor(category: string) {
  const categoryData = goalCategories.find(cat => cat.value === category);
  return categoryData?.color || 'bg-gray-500';
}

function getCategoryIcon(category: string) {
  const categoryData = goalCategories.find(cat => cat.value === category);
  return categoryData?.icon || Target;
}

export function GoalTracker({
  goals = [],
  onGoalUpdate,
  onGoalDelete,
  onGoalCreate,
  showCreateButton = true,
  compact = false
}: GoalTrackerProps) {
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('targetDate');
  
  // Form state for creating/editing goals
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'strength' as Goal['category'],
    priority: 'medium' as Goal['priority'],
    targetValue: 0,
    currentValue: 0,
    unit: '',
    startDate: new Date(),
    targetDate: new Date(),
    notes: '',
    milestones: [] as Milestone[]
  });

  // Filter and sort goals
  const filteredGoals = goals.filter(goal => {
    const matchesCategory = filterCategory === 'all' || goal.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || goal.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || goal.priority === filterPriority;
    return matchesCategory && matchesStatus && matchesPriority;
  });

  const sortedGoals = [...filteredGoals].sort((a, b) => {
    switch (sortBy) {
      case 'targetDate':
        return new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime();
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'progress':
        const progressA = (a.currentValue / a.targetValue) * 100;
        const progressB = (b.currentValue / b.targetValue) * 100;
        return progressB - progressA;
      case 'created':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      default:
        return 0;
    }
  });

  const handleCreateGoal = () => {
    if (onGoalCreate) {
      const newGoal = {
        ...formData,
        milestones: formData.milestones.map(m => ({ ...m, id: Date.now().toString() + Math.random() }))
      };
      onGoalCreate(newGoal);
    }
    resetForm();
    setIsCreateDialogOpen(false);
  };

  const handleEditGoal = () => {
    if (selectedGoal && onGoalUpdate) {
      const updatedGoal = {
        ...selectedGoal,
        ...formData,
        updatedAt: new Date()
      };
      onGoalUpdate(updatedGoal);
    }
    resetForm();
    setIsEditDialogOpen(false);
    setSelectedGoal(null);
  };

  const handleUpdateProgress = (goalId: string, newValue: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal && onGoalUpdate) {
      const updatedGoal = {
        ...goal,
        currentValue: newValue,
        status: newValue >= goal.targetValue ? 'completed' as Goal['status'] : goal.status,
        updatedAt: new Date()
      };
      onGoalUpdate(updatedGoal);
    }
  };

  const handleDeleteGoal = (goalId: string) => {
    if (onGoalDelete) {
      onGoalDelete(goalId);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'strength',
      priority: 'medium',
      targetValue: 0,
      currentValue: 0,
      unit: '',
      startDate: new Date(),
      targetDate: new Date(),
      notes: '',
      milestones: []
    });
  };

  const openEditDialog = (goal: Goal) => {
    setSelectedGoal(goal);
    setFormData({
      title: goal.title,
      description: goal.description,
      category: goal.category,
      priority: goal.priority,
      targetValue: goal.targetValue,
      currentValue: goal.currentValue,
      unit: goal.unit,
      startDate: goal.startDate,
      targetDate: goal.targetDate,
      notes: goal.notes || '',
      milestones: goal.milestones
    });
    setIsEditDialogOpen(true);
  };

  const getProgressPercentage = (goal: Goal) => {
    return Math.min((goal.currentValue / goal.targetValue) * 100, 100);
  };

  const getDaysRemaining = (targetDate: Date) => {
    const today = new Date();
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const addMilestone = () => {
    setFormData(prev => ({
      ...prev,
      milestones: [
        ...prev.milestones,
        {
          id: Date.now().toString(),
          title: '',
          targetValue: 0,
          completed: false
        }
      ]
    }));
  };

  const updateMilestone = (index: number, field: keyof Milestone, value: any) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === index ? { ...milestone, [field]: value } : milestone
      )
    }));
  };

  const removeMilestone = (index: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== index)
    }));
  };

  if (compact) {
    return (
      <div className="space-y-4">
        {sortedGoals.slice(0, 3).map((goal) => {
          const CategoryIcon = getCategoryIcon(goal.category);
          const StatusIcon = statusIcons[goal.status];
          const progressPercentage = getProgressPercentage(goal);
          const daysRemaining = getDaysRemaining(goal.targetDate);

          return (
            <Card key={goal.id} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1 rounded-full ${getCategoryColor(goal.category)}`}>
                    <CategoryIcon className="h-3 w-3 text-white" />
                  </div>
                  <h4 className="font-medium text-sm">{goal.title}</h4>
                </div>
                <Badge variant="outline" className="text-xs">
                  <StatusIcon className="h-3 w-3 mr-1" />
                  {goal.status}
                </Badge>
              </div>
              <div className="space-y-2">
                <Progress value={progressPercentage} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
                  <span>{daysRemaining > 0 ? `${daysRemaining} days left` : 'Overdue'}</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with filters and create button */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex flex-wrap gap-2">
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {goalCategories.map(category => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="targetDate">Due Date</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
              <SelectItem value="progress">Progress</SelectItem>
              <SelectItem value="created">Created</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {showCreateButton && (
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Goal
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Goal</DialogTitle>
                <DialogDescription>
                  Set up a new fitness goal to track your progress.
                </DialogDescription>
              </DialogHeader>
              <GoalForm
                formData={formData}
                setFormData={setFormData}
                onSave={handleCreateGoal}
                onCancel={() => {
                  resetForm();
                  setIsCreateDialogOpen(false);
                }}
                addMilestone={addMilestone}
                updateMilestone={updateMilestone}
                removeMilestone={removeMilestone}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Goals grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedGoals.map((goal) => {
          const CategoryIcon = getCategoryIcon(goal.category);
          const StatusIcon = statusIcons[goal.status];
          const progressPercentage = getProgressPercentage(goal);
          const daysRemaining = getDaysRemaining(goal.targetDate);

          return (
            <Card key={goal.id} className="relative">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-full ${getCategoryColor(goal.category)}`}>
                      <CategoryIcon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {goal.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(goal)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteGoal(goal.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Status and Priority badges */}
                <div className="flex gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <StatusIcon className="h-3 w-3" />
                    {goal.status}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={`${priorityColors[goal.priority]} text-white border-none`}
                  >
                    {goal.priority} priority
                  </Badge>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">
                      {goal.currentValue} / {goal.targetValue} {goal.unit}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                  <div className="text-xs text-muted-foreground text-center">
                    {progressPercentage.toFixed(1)}% complete
                  </div>
                </div>

                {/* Quick progress update */}
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Update progress"
                    className="flex-1"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const value = parseFloat((e.target as HTMLInputElement).value);
                        if (!isNaN(value)) {
                          handleUpdateProgress(goal.id, value);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }
                    }}
                  />
                  <span className="text-sm text-muted-foreground self-center">
                    {goal.unit}
                  </span>
                </div>

                {/* Milestones */}
                {goal.milestones.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Milestones</h4>
                    <div className="space-y-1">
                      {goal.milestones.map((milestone) => (
                        <div key={milestone.id} className="flex items-center gap-2 text-sm">
                          <CheckCircle 
                            className={`h-4 w-4 ${
                              milestone.completed ? 'text-green-500' : 'text-gray-300'
                            }`} 
                          />
                          <span className={milestone.completed ? 'line-through text-muted-foreground' : ''}>
                            {milestone.title} ({milestone.targetValue} {goal.unit})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Timeline */}
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Started: {format(goal.startDate, 'MMM dd')}</span>
                  <span>
                    {daysRemaining > 0 
                      ? `${daysRemaining} days left`
                      : daysRemaining === 0 
                        ? 'Due today'
                        : `${Math.abs(daysRemaining)} days overdue`
                    }
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Edit Goal Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Goal</DialogTitle>
            <DialogDescription>
              Update your fitness goal details and progress.
            </DialogDescription>
          </DialogHeader>
          <GoalForm
            formData={formData}
            setFormData={setFormData}
            onSave={handleEditGoal}
            onCancel={() => {
              resetForm();
              setIsEditDialogOpen(false);
              setSelectedGoal(null);
            }}
            addMilestone={addMilestone}
            updateMilestone={updateMilestone}
            removeMilestone={removeMilestone}
            isEditing={true}
          />
        </DialogContent>
      </Dialog>

      {/* Empty state */}
      {sortedGoals.length === 0 && (
        <Card className="p-8 text-center">
          <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">No goals found</h3>
          <p className="text-muted-foreground mb-4">
            {goals.length === 0 
              ? "Start by creating your first fitness goal to track your progress."
              : "Try adjusting your filters to see more goals."
            }
          </p>
          {showCreateButton && goals.length === 0 && (
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Goal
            </Button>
          )}
        </Card>
      )}
    </div>
  );
}

// Goal Form Component
interface GoalFormProps {
  formData: any;
  setFormData: (data: any) => void;
  onSave: () => void;
  onCancel: () => void;
  addMilestone: () => void;
  updateMilestone: (index: number, field: keyof Milestone, value: any) => void;
  removeMilestone: (index: number) => void;
  isEditing?: boolean;
}

function GoalForm({
  formData,
  setFormData,
  onSave,
  onCancel,
  addMilestone,
  updateMilestone,
  removeMilestone,
  isEditing = false
}: GoalFormProps) {
  const [startDate, setStartDate] = useState<Date | undefined>(formData.startDate);
  const [targetDate, setTargetDate] = useState<Date | undefined>(formData.targetDate);

  return (
    <div className="space-y-6">
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid gap-4">
            <div>
              <Label htmlFor="title">Goal Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Lose 10 pounds"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe your goal in detail..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {goalCategories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}
                >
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
          </div>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <div className="grid gap-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="targetValue">Target Value</Label>
                <Input
                  id="targetValue"
                  type="number"
                  value={formData.targetValue}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetValue: parseFloat(e.target.value) || 0 }))}
                />
              </div>

              <div>
                <Label htmlFor="currentValue">Current Value</Label>
                <Input
                  id="currentValue"
                  type="number"
                  value={formData.currentValue}
                  onChange={(e) => setFormData(prev => ({ ...prev, currentValue: parseFloat(e.target.value) || 0 }))}
                />
              </div>

              <div>
                <Label htmlFor="unit">Unit</Label>
                <Input
                  id="unit"
                  value={formData.unit}
                  onChange={(e) => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                  placeholder="lbs, kg, miles, etc."
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, 'PPP') : 'Pick a date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={(date) => {
                        setStartDate(date);
                        setFormData(prev => ({ ...prev, startDate: date || new Date() }));
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label>Target Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {targetDate ? format(targetDate, 'PPP') : 'Pick a date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={targetDate}
                      onSelect={(date) => {
                        setTargetDate(date);
                        setFormData(prev => ({ ...prev, targetDate: date || new Date() }));
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional notes about your goal..."
                rows={3}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="milestones" className="space-y-4">
          <div className="flex justify-between items-center">
            <Label>Milestones</Label>
            <Button type="button" variant="outline" size="sm" onClick={addMilestone}>
              <Plus className="h-4 w-4 mr-2" />
              Add Milestone
            </Button>
          </div>

          <div className="space-y-3">
            {formData.milestones.map((milestone: Milestone, index: number) => (
              <div key={milestone.id} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Input
                    placeholder="Milestone title"
                    value={milestone.title}
                    onChange={(e) => updateMilestone(index, 'title', e.target.value)}
                  />
                </div>
                <div className="w-24">
                  <Input
                    type="number"
                    placeholder="Value"
                    value={milestone.targetValue}
                    onChange={(e) => updateMilestone(index, 'targetValue', parseFloat(e.target.value) || 0)}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => removeMilestone(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          {formData.milestones.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Target className="h-8 w-8 mx-auto mb-2" />
              <p>No milestones added yet</p>
              <p className="text-sm">Break down your goal into smaller, achievable milestones</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <div className="flex gap-2 justify-end">
        <Button variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button onClick={onSave}>
          <Save className="h-4 w-4 mr-2" />
          {isEditing ? 'Update Goal' : 'Create Goal'}
        </Button>
      </div>
    </div>
  );
}

export default GoalTracker;