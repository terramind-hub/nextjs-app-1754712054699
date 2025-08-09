'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Plus, Dumbbell, Heart, Zap, Target, Clock, BarChart3, BookOpen, Star, Play, X, Edit, Trash2, Eye, ChevronDown, ChevronUp } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  muscleGroups: string[];
  equipment: string[];
  instructions: string[];
  tips: string[];
  duration?: number;
  sets?: number;
  reps?: string;
  calories?: number;
  description: string;
  isFavorite: boolean;
}

interface ExerciseLibraryProps {
  exercises?: Exercise[];
  onAddToWorkout?: (exercise: Exercise) => void;
  onToggleFavorite?: (exerciseId: string) => void;
  onAddExercise?: (exercise: Exercise) => void;
  onEditExercise?: (exercise: Exercise) => void;
  onDeleteExercise?: (exerciseId: string) => void;
}

const defaultExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['chest', 'shoulders', 'triceps'],
    equipment: ['bodyweight'],
    instructions: [
      'Start in a plank position with hands slightly wider than shoulders',
      'Lower your body until chest nearly touches the floor',
      'Push back up to starting position',
      'Keep your core tight throughout the movement'
    ],
    tips: [
      'Keep your body in a straight line',
      'Don\'t let your hips sag',
      'Breathe out as you push up'
    ],
    sets: 3,
    reps: '8-12',
    calories: 50,
    description: 'A classic bodyweight exercise that targets the chest, shoulders, and triceps.',
    isFavorite: false
  },
  {
    id: '2',
    name: 'Running',
    category: 'cardio',
    difficulty: 'beginner',
    muscleGroups: ['legs', 'glutes', 'core'],
    equipment: ['none'],
    instructions: [
      'Start with a 5-minute warm-up walk',
      'Begin running at a comfortable pace',
      'Maintain steady breathing',
      'Cool down with a 5-minute walk'
    ],
    tips: [
      'Land on the middle of your foot',
      'Keep your posture upright',
      'Stay hydrated'
    ],
    duration: 30,
    calories: 300,
    description: 'An excellent cardiovascular exercise that improves endurance and burns calories.',
    isFavorite: true
  },
  {
    id: '3',
    name: 'Yoga Flow',
    category: 'flexibility',
    difficulty: 'intermediate',
    muscleGroups: ['full body'],
    equipment: ['yoga mat'],
    instructions: [
      'Start in mountain pose',
      'Flow through sun salutation sequence',
      'Hold each pose for 5-8 breaths',
      'End in savasana for relaxation'
    ],
    tips: [
      'Focus on your breathing',
      'Don\'t force poses',
      'Listen to your body'
    ],
    duration: 45,
    calories: 150,
    description: 'A flowing sequence of yoga poses that improves flexibility and mindfulness.',
    isFavorite: false
  },
  {
    id: '4',
    name: 'Squats',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['quadriceps', 'glutes', 'hamstrings'],
    equipment: ['bodyweight'],
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body as if sitting back into a chair',
      'Keep your chest up and knees behind toes',
      'Push through heels to return to standing'
    ],
    tips: [
      'Keep your weight on your heels',
      'Don\'t let knees cave inward',
      'Go as low as comfortable'
    ],
    sets: 3,
    reps: '12-15',
    calories: 60,
    description: 'A fundamental lower body exercise that builds strength and power.',
    isFavorite: true
  },
  {
    id: '5',
    name: 'Plank',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['core', 'shoulders', 'back'],
    equipment: ['bodyweight'],
    instructions: [
      'Start in a push-up position',
      'Lower to forearms, keeping body straight',
      'Hold position while breathing normally',
      'Keep core engaged throughout'
    ],
    tips: [
      'Don\'t let hips sag or pike up',
      'Keep neck neutral',
      'Start with shorter holds and build up'
    ],
    duration: 60,
    calories: 25,
    description: 'An isometric core exercise that builds stability and strength.',
    isFavorite: false
  }
];

const exerciseCategories = [
  { value: 'all', label: 'All Categories' },
  { value: 'strength', label: 'Strength Training' },
  { value: 'cardio', label: 'Cardiovascular' },
  { value: 'flexibility', label: 'Flexibility & Mobility' },
  { value: 'sports', label: 'Sports Specific' }
];

const difficultyLevels = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];

const equipmentTypes = [
  'bodyweight', 'dumbbells', 'barbell', 'resistance bands', 'kettlebell',
  'medicine ball', 'yoga mat', 'pull-up bar', 'bench', 'none'
];

const muscleGroupOptions = [
  'chest', 'back', 'shoulders', 'biceps', 'triceps', 'core', 'quadriceps',
  'hamstrings', 'glutes', 'calves', 'legs', 'full body'
];

function getCategoryColor(category: string): string {
  const colors = {
    strength: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    cardio: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    flexibility: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    sports: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
  };
  return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
}

function getDifficultyColor(difficulty: string): string {
  const colors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  };
  return colors[difficulty as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
}

function getCategoryIcon(category: string) {
  const icons = {
    strength: Dumbbell,
    cardio: Heart,
    flexibility: Zap,
    sports: Target
  };
  return icons[category as keyof typeof icons] || BookOpen;
}

export function ExerciseLibrary({
  exercises = defaultExercises,
  onAddToWorkout,
  onToggleFavorite,
  onAddExercise,
  onEditExercise,
  onDeleteExercise
}: ExerciseLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [expandedExercise, setExpandedExercise] = useState<string | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // New exercise form state
  const [newExercise, setNewExercise] = useState<Partial<Exercise>>({
    name: '',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: [],
    equipment: [],
    instructions: [''],
    tips: [''],
    description: '',
    isFavorite: false
  });

  // Filter exercises based on search and filters
  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.muscleGroups.some(muscle => muscle.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;
    const matchesEquipment = selectedEquipment === 'all' || exercise.equipment.includes(selectedEquipment);
    const matchesFavorites = !showFavoritesOnly || exercise.isFavorite;

    return matchesSearch && matchesCategory && matchesDifficulty && matchesEquipment && matchesFavorites;
  });

  const handleToggleFavorite = (exerciseId: string) => {
    if (onToggleFavorite) {
      onToggleFavorite(exerciseId);
    }
  };

  const handleAddToWorkout = (exercise: Exercise) => {
    if (onAddToWorkout) {
      onAddToWorkout(exercise);
    }
  };

  const handleEditExercise = (exercise: Exercise) => {
    setEditingExercise(exercise);
    setNewExercise(exercise);
    setIsAddDialogOpen(true);
  };

  const handleDeleteExercise = (exerciseId: string) => {
    if (onDeleteExercise) {
      onDeleteExercise(exerciseId);
    }
  };

  const handleSaveExercise = () => {
    if (newExercise.name && newExercise.description) {
      const exerciseToSave: Exercise = {
        id: editingExercise?.id || Date.now().toString(),
        name: newExercise.name,
        category: newExercise.category || 'strength',
        difficulty: newExercise.difficulty || 'beginner',
        muscleGroups: newExercise.muscleGroups || [],
        equipment: newExercise.equipment || [],
        instructions: newExercise.instructions?.filter(inst => inst.trim()) || [],
        tips: newExercise.tips?.filter(tip => tip.trim()) || [],
        description: newExercise.description,
        duration: newExercise.duration,
        sets: newExercise.sets,
        reps: newExercise.reps,
        calories: newExercise.calories,
        isFavorite: newExercise.isFavorite || false
      };

      if (editingExercise && onEditExercise) {
        onEditExercise(exerciseToSave);
      } else if (onAddExercise) {
        onAddExercise(exerciseToSave);
      }

      resetForm();
    }
  };

  const resetForm = () => {
    setNewExercise({
      name: '',
      category: 'strength',
      difficulty: 'beginner',
      muscleGroups: [],
      equipment: [],
      instructions: [''],
      tips: [''],
      description: '',
      isFavorite: false
    });
    setEditingExercise(null);
    setIsAddDialogOpen(false);
  };

  const addInstruction = () => {
    setNewExercise(prev => ({
      ...prev,
      instructions: [...(prev.instructions || []), '']
    }));
  };

  const updateInstruction = (index: number, value: string) => {
    setNewExercise(prev => ({
      ...prev,
      instructions: prev.instructions?.map((inst, i) => i === index ? value : inst) || []
    }));
  };

  const removeInstruction = (index: number) => {
    setNewExercise(prev => ({
      ...prev,
      instructions: prev.instructions?.filter((_, i) => i !== index) || []
    }));
  };

  const addTip = () => {
    setNewExercise(prev => ({
      ...prev,
      tips: [...(prev.tips || []), '']
    }));
  };

  const updateTip = (index: number, value: string) => {
    setNewExercise(prev => ({
      ...prev,
      tips: prev.tips?.map((tip, i) => i === index ? value : tip) || []
    }));
  };

  const removeTip = (index: number) => {
    setNewExercise(prev => ({
      ...prev,
      tips: prev.tips?.filter((_, i) => i !== index) || []
    }));
  };

  const addMuscleGroup = (muscleGroup: string) => {
    if (!newExercise.muscleGroups?.includes(muscleGroup)) {
      setNewExercise(prev => ({
        ...prev,
        muscleGroups: [...(prev.muscleGroups || []), muscleGroup]
      }));
    }
  };

  const removeMuscleGroup = (muscleGroup: string) => {
    setNewExercise(prev => ({
      ...prev,
      muscleGroups: prev.muscleGroups?.filter(mg => mg !== muscleGroup) || []
    }));
  };

  const addEquipment = (equipment: string) => {
    if (!newExercise.equipment?.includes(equipment)) {
      setNewExercise(prev => ({
        ...prev,
        equipment: [...(prev.equipment || []), equipment]
      }));
    }
  };

  const removeEquipment = (equipment: string) => {
    setNewExercise(prev => ({
      ...prev,
      equipment: prev.equipment?.filter(eq => eq !== equipment) || []
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Exercise Library</h2>
          <p className="text-muted-foreground">
            Browse and manage your exercise collection
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            Grid
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            List
          </Button>
          {onAddExercise && (
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Exercise
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingExercise ? 'Edit Exercise' : 'Add New Exercise'}
                  </DialogTitle>
                  <DialogDescription>
                    {editingExercise ? 'Update the exercise details below.' : 'Create a new exercise for your library.'}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Exercise Name</Label>
                      <Input
                        id="name"
                        value={newExercise.name || ''}
                        onChange={(e) => setNewExercise(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter exercise name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={newExercise.category || 'strength'}
                        onValueChange={(value) => setNewExercise(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {exerciseCategories.slice(1).map(category => (
                            <SelectItem key={category.value} value={category.value}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="difficulty">Difficulty</Label>
                      <Select
                        value={newExercise.difficulty || 'beginner'}
                        onValueChange={(value) => setNewExercise(prev => ({ ...prev, difficulty: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {difficultyLevels.slice(1).map(level => (
                            <SelectItem key={level.value} value={level.value}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="calories">Calories (optional)</Label>
                      <Input
                        id="calories"
                        type="number"
                        value={newExercise.calories || ''}
                        onChange={(e) => setNewExercise(prev => ({ ...prev, calories: parseInt(e.target.value) || undefined }))}
                        placeholder="Estimated calories"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={newExercise.description || ''}
                      onChange={(e) => setNewExercise(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe the exercise..."
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Muscle Groups</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {newExercise.muscleGroups?.map(muscle => (
                        <Badge key={muscle} variant="secondary" className="cursor-pointer">
                          {muscle}
                          <X
                            className="h-3 w-3 ml-1"
                            onClick={() => removeMuscleGroup(muscle)}
                          />
                        </Badge>
                      ))}
                    </div>
                    <Select onValueChange={addMuscleGroup}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Add muscle group" />
                      </SelectTrigger>
                      <SelectContent>
                        {muscleGroupOptions.map(muscle => (
                          <SelectItem key={muscle} value={muscle}>
                            {muscle}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Equipment</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {newExercise.equipment?.map(equipment => (
                        <Badge key={equipment} variant="outline" className="cursor-pointer">
                          {equipment}
                          <X
                            className="h-3 w-3 ml-1"
                            onClick={() => removeEquipment(equipment)}
                          />
                        </Badge>
                      ))}
                    </div>
                    <Select onValueChange={addEquipment}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Add equipment" />
                      </SelectTrigger>
                      <SelectContent>
                        {equipmentTypes.map(equipment => (
                          <SelectItem key={equipment} value={equipment}>
                            {equipment}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center">
                      <Label>Instructions</Label>
                      <Button type="button" variant="outline" size="sm" onClick={addInstruction}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-2 mt-2">
                      {newExercise.instructions?.map((instruction, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={instruction}
                            onChange={(e) => updateInstruction(index, e.target.value)}
                            placeholder={`Step ${index + 1}`}
                          />
                          {newExercise.instructions!.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeInstruction(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center">
                      <Label>Tips</Label>
                      <Button type="button" variant="outline" size="sm" onClick={addTip}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-2 mt-2">
                      {newExercise.tips?.map((tip, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={tip}
                            onChange={(e) => updateTip(index, e.target.value)}
                            placeholder={`Tip ${index + 1}`}
                          />
                          {newExercise.tips!.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeTip(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={resetForm}>
                      Cancel
                    </Button>
                    <Button onClick={handleSaveExercise}>
                      {editingExercise ? 'Update Exercise' : 'Add Exercise'}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search exercises..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {exerciseCategories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {difficultyLevels.map(level => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="equipment">Equipment</Label>
              <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Equipment</SelectItem>
                  {equipmentTypes.map(equipment => (
                    <SelectItem key={equipment} value={equipment}>
                      {equipment}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <Button
              variant={showFavoritesOnly ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            >
              <Star className={`h-4 w-4 mr-2 ${showFavoritesOnly ? 'fill-current' : ''}`} />
              Favorites Only
            </Button>
            <div className="text-sm text-muted-foreground">
              {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exercise Grid/List */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {filteredExercises.map(exercise => {
          const CategoryIcon = getCategoryIcon(exercise.category);
          const isExpanded = expandedExercise === exercise.id;
          
          return (
            <Card key={exercise.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <CategoryIcon className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-lg">{exercise.name}</CardTitle>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleFavorite(exercise.id)}
                    >
                      <Star className={`h-4 w-4 ${exercise.isFavorite ? 'fill-current text-yellow-500' : ''}`} />
                    </Button>
                    {onEditExercise && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditExercise(exercise)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                    {onDeleteExercise && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteExercise(exercise.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Badge className={getCategoryColor(exercise.category)}>
                    {exercise.category}
                  </Badge>
                  <Badge className={getDifficultyColor(exercise.difficulty)}>
                    {exercise.difficulty}
                  </Badge>
                  {exercise.calories && (
                    <Badge variant="outline">
                      <Flame className="h-3 w-3 mr-1" />
                      {exercise.calories} cal
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <CardDescription className="mb-4">
                  {exercise.description}
                </CardDescription>

                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium mb-1">Muscle Groups</div>
                    <div className="flex flex-wrap gap-1">
                      {exercise.muscleGroups.map(muscle => (
                        <Badge key={muscle} variant="secondary" className="text-xs">
                          {muscle}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium mb-1">Equipment</div>
                    <div className="flex flex-wrap gap-1">
                      {exercise.equipment.map(equipment => (
                        <Badge key={equipment} variant="outline" className="text-xs">
                          {equipment}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {(exercise.sets || exercise.duration) && (
                    <div className="flex gap-4 text-sm">
                      {exercise.sets && (
                        <div className="flex items-center gap-1">
                          <BarChart3 className="h-4 w-4" />
                          {exercise.sets} sets
                        </div>
                      )}
                      {exercise.reps && (
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4" />
                          {exercise.reps} reps
                        </div>
                      )}
                      {exercise.duration && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {exercise.duration} min
                        </div>
                      )}
                    </div>
                  )}

                  {/* Expandable Instructions */}
                  {exercise.instructions.length > 0 && (
                    <div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpandedExercise(isExpanded ? null : exercise.id)}
                        className="p-0 h-auto font-medium"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Instructions
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 ml-1" />
                        ) : (
                          <ChevronDown className="h-4 w-4 ml-1" />
                        )}
                      </Button>
                      
                      {isExpanded && (
                        <div className="mt-3 space-y-3">
                          <div>
                            <div className="text-sm font-medium mb-2">Instructions</div>
                            <ol className="text-sm space-y-1 list-decimal list-inside">
                              {exercise.instructions.map((instruction, index) => (
                                <li key={index}>{instruction}</li>
                              ))}
                            </ol>
                          </div>
                          
                          {exercise.tips.length > 0 && (
                            <div>
                              <div className="text-sm font-medium mb-2">Tips</div>
                              <ul className="text-sm space-y-1 list-disc list-inside">
                                {exercise.tips.map((tip, index) => (
                                  <li key={index}>{tip}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    {onAddToWorkout && (
                      <Button
                        size="sm"
                        onClick={() => handleAddToWorkout(exercise)}
                        className="flex-1"
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add to Workout
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setExpandedExercise(isExpanded ? null : exercise.id)}
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredExercises.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search terms.
            </p>
            {onAddExercise && (
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Exercise
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default ExerciseLibrary;