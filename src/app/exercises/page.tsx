'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Plus, Dumbbell, Heart, Zap, Target, Clock, BarChart3, BookOpen, Star, Play } from 'lucide-react';
import { ExerciseLibrary } from '@/components/ExerciseLibrary';

export const metadata: Metadata = {
  title: 'Exercise Library - FitTracker',
  description: 'Browse and discover exercises for your workouts',
};

interface Exercise {
  id: string;
  name: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'sports';
  muscleGroups: string[];
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  calories: number; // per session
  description: string;
  instructions: string[];
  tips: string[];
  image?: string;
  videoUrl?: string;
  isFavorite?: boolean;
}

const exerciseCategories = [
  { id: 'all', name: 'All Exercises', icon: BookOpen },
  { id: 'strength', name: 'Strength Training', icon: Dumbbell },
  { id: 'cardio', name: 'Cardio', icon: Heart },
  { id: 'flexibility', name: 'Flexibility', icon: Zap },
  { id: 'sports', name: 'Sports', icon: Target },
];

const difficultyLevels = [
  { id: 'all', name: 'All Levels' },
  { id: 'beginner', name: 'Beginner' },
  { id: 'intermediate', name: 'Intermediate' },
  { id: 'advanced', name: 'Advanced' },
];

const equipmentTypes = [
  'None (Bodyweight)',
  'Dumbbells',
  'Barbell',
  'Resistance Bands',
  'Kettlebell',
  'Pull-up Bar',
  'Yoga Mat',
  'Treadmill',
  'Stationary Bike',
  'Rowing Machine',
];

const sampleExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    category: 'strength',
    muscleGroups: ['Chest', 'Shoulders', 'Triceps', 'Core'],
    equipment: ['None (Bodyweight)'],
    difficulty: 'beginner',
    duration: 10,
    calories: 50,
    description: 'A classic bodyweight exercise that targets the chest, shoulders, and triceps.',
    instructions: [
      'Start in a plank position with hands slightly wider than shoulders',
      'Lower your body until chest nearly touches the floor',
      'Push back up to starting position',
      'Keep your core engaged throughout the movement'
    ],
    tips: [
      'Keep your body in a straight line',
      'Don\'t let your hips sag or pike up',
      'Breathe out as you push up'
    ],
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Deadlifts',
    category: 'strength',
    muscleGroups: ['Hamstrings', 'Glutes', 'Lower Back', 'Traps'],
    equipment: ['Barbell'],
    difficulty: 'intermediate',
    duration: 15,
    calories: 80,
    description: 'A compound movement that works multiple muscle groups, particularly the posterior chain.',
    instructions: [
      'Stand with feet hip-width apart, bar over mid-foot',
      'Bend at hips and knees to grip the bar',
      'Keep chest up and back straight',
      'Drive through heels to lift the bar',
      'Stand tall, then lower with control'
    ],
    tips: [
      'Keep the bar close to your body',
      'Engage your lats to protect your back',
      'Don\'t round your back'
    ],
    isFavorite: false,
  },
  {
    id: '3',
    name: 'Running',
    category: 'cardio',
    muscleGroups: ['Legs', 'Core', 'Cardiovascular System'],
    equipment: ['None (Bodyweight)'],
    difficulty: 'beginner',
    duration: 30,
    calories: 300,
    description: 'A fundamental cardiovascular exercise that improves endurance and burns calories.',
    instructions: [
      'Start with a 5-minute warm-up walk',
      'Begin running at a comfortable pace',
      'Maintain steady breathing',
      'Land on the balls of your feet',
      'Cool down with a 5-minute walk'
    ],
    tips: [
      'Start slowly and build up distance gradually',
      'Wear proper running shoes',
      'Stay hydrated'
    ],
    isFavorite: true,
  },
  {
    id: '4',
    name: 'Yoga Flow',
    category: 'flexibility',
    muscleGroups: ['Full Body', 'Core', 'Balance'],
    equipment: ['Yoga Mat'],
    difficulty: 'beginner',
    duration: 20,
    calories: 60,
    description: 'A sequence of yoga poses that improves flexibility, balance, and mindfulness.',
    instructions: [
      'Start in mountain pose',
      'Flow through sun salutation sequence',
      'Hold each pose for 5-8 breaths',
      'Focus on smooth transitions',
      'End in savasana (corpse pose)'
    ],
    tips: [
      'Listen to your body and don\'t force poses',
      'Focus on your breathing',
      'Use props if needed'
    ],
    isFavorite: false,
  },
  {
    id: '5',
    name: 'Basketball Shooting',
    category: 'sports',
    muscleGroups: ['Arms', 'Shoulders', 'Core', 'Legs'],
    equipment: ['Basketball', 'Hoop'],
    difficulty: 'intermediate',
    duration: 25,
    calories: 150,
    description: 'Practice shooting techniques to improve accuracy and form in basketball.',
    instructions: [
      'Start close to the basket',
      'Use proper shooting form (BEEF: Balance, Eyes, Elbow, Follow-through)',
      'Practice free throws',
      'Move to different positions around the court',
      'Focus on consistency'
    ],
    tips: [
      'Keep your shooting hand under the ball',
      'Use your legs for power',
      'Follow through with a flick of the wrist'
    ],
    isFavorite: false,
  },
];

function getCategoryColor(category: string) {
  switch (category) {
    case 'strength':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    case 'cardio':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    case 'flexibility':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'sports':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
}

function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case 'beginner':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'intermediate':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case 'advanced':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
}

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>(sampleExercises);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Filter exercises based on search and filters
  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.muscleGroups.some(muscle => muscle.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;
    const matchesEquipment = selectedEquipment === 'all' || exercise.equipment.includes(selectedEquipment);
    const matchesFavorites = !showFavoritesOnly || exercise.isFavorite;

    return matchesSearch && matchesCategory && matchesDifficulty && matchesEquipment && matchesFavorites;
  });

  const toggleFavorite = (exerciseId: string) => {
    setExercises(exercises.map(exercise =>
      exercise.id === exerciseId
        ? { ...exercise, isFavorite: !exercise.isFavorite }
        : exercise
    ));
  };

  const handleAddExercise = (newExercise: Omit<Exercise, 'id'>) => {
    const exercise: Exercise = {
      ...newExercise,
      id: Date.now().toString(),
    };
    setExercises([...exercises, exercise]);
    setIsAddDialogOpen(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Exercise Library</h1>
            <p className="text-muted-foreground">
              Discover and learn new exercises for your fitness journey
            </p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Exercise
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Exercise</DialogTitle>
                <DialogDescription>
                  Create a custom exercise for your workout library
                </DialogDescription>
              </DialogHeader>
              <ExerciseForm onSubmit={handleAddExercise} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search */}
            <div className="space-y-2">
              <Label htmlFor="search">Search exercises</Label>
              <Input
                id="search"
                placeholder="Search by name or muscle group..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {exerciseCategories.map(category => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Difficulty</Label>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {difficultyLevels.map(level => (
                      <SelectItem key={level.id} value={level.id}>
                        {level.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Equipment</Label>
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

              <div className="space-y-2">
                <Label>Favorites</Label>
                <Button
                  variant={showFavoritesOnly ? "default" : "outline"}
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  className="w-full"
                >
                  <Star className={`h-4 w-4 mr-2 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                  {showFavoritesOnly ? 'Favorites Only' : 'Show All'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map(exercise => (
            <Card key={exercise.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{exercise.name}</CardTitle>
                    <div className="flex gap-2">
                      <Badge className={getCategoryColor(exercise.category)}>
                        {exercise.category}
                      </Badge>
                      <Badge className={getDifficultyColor(exercise.difficulty)}>
                        {exercise.difficulty}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(exercise.id);
                    }}
                  >
                    <Star className={`h-4 w-4 ${exercise.isFavorite ? 'fill-current text-yellow-500' : ''}`} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {exercise.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Target className="h-4 w-4" />
                    <span className="font-medium">Targets:</span>
                    <span className="text-muted-foreground">
                      {exercise.muscleGroups.slice(0, 2).join(', ')}
                      {exercise.muscleGroups.length > 2 && ` +${exercise.muscleGroups.length - 2} more`}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{exercise.duration} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BarChart3 className="h-4 w-4" />
                      <span>{exercise.calories} cal</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {exercise.equipment.map(item => (
                      <Badge key={item} variant="outline" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setSelectedExercise(exercise)}
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Details
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Play className="h-4 w-4 mr-2" />
                    Start
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredExercises.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search terms or filters
              </p>
              <Button variant="outline" onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedDifficulty('all');
                setSelectedEquipment('all');
                setShowFavoritesOnly(false);
              }}>
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Exercise Detail Dialog */}
        <Dialog open={!!selectedExercise} onOpenChange={() => setSelectedExercise(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedExercise && (
              <>
                <DialogHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <DialogTitle className="text-2xl">{selectedExercise.name}</DialogTitle>
                      <div className="flex gap-2 mt-2">
                        <Badge className={getCategoryColor(selectedExercise.category)}>
                          {selectedExercise.category}
                        </Badge>
                        <Badge className={getDifficultyColor(selectedExercise.difficulty)}>
                          {selectedExercise.difficulty}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(selectedExercise.id)}
                    >
                      <Star className={`h-5 w-5 ${selectedExercise.isFavorite ? 'fill-current text-yellow-500' : ''}`} />
                    </Button>
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  <p className="text-muted-foreground">{selectedExercise.description}</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Duration
                      </h4>
                      <p>{selectedExercise.duration} minutes</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Calories
                      </h4>
                      <p>{selectedExercise.calories} per session</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Target Muscle Groups
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedExercise.muscleGroups.map(muscle => (
                        <Badge key={muscle} variant="outline">{muscle}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Dumbbell className="h-4 w-4" />
                      Equipment Needed
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedExercise.equipment.map(item => (
                        <Badge key={item} variant="outline">{item}</Badge>
                      ))}
                    </div>
                  </div>

                  <Tabs defaultValue="instructions" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="instructions">Instructions</TabsTrigger>
                      <TabsTrigger value="tips">Tips</TabsTrigger>
                    </TabsList>
                    <TabsContent value="instructions" className="space-y-3">
                      <h4 className="font-semibold">How to perform:</h4>
                      <ol className="list-decimal list-inside space-y-2">
                        {selectedExercise.instructions.map((instruction, index) => (
                          <li key={index} className="text-sm">{instruction}</li>
                        ))}
                      </ol>
                    </TabsContent>
                    <TabsContent value="tips" className="space-y-3">
                      <h4 className="font-semibold">Pro Tips:</h4>
                      <ul className="list-disc list-inside space-y-2">
                        {selectedExercise.tips.map((tip, index) => (
                          <li key={index} className="text-sm">{tip}</li>
                        ))}
                      </ul>
                    </TabsContent>
                  </Tabs>

                  <div className="flex gap-2">
                    <Button className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Start Exercise
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Add to Workout
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

// Exercise Form Component
function ExerciseForm({ onSubmit }: { onSubmit: (exercise: Omit<Exercise, 'id'>) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'strength' as Exercise['category'],
    muscleGroups: [] as string[],
    equipment: [] as string[],
    difficulty: 'beginner' as Exercise['difficulty'],
    duration: 10,
    calories: 50,
    description: '',
    instructions: [''],
    tips: [''],
  });

  const [muscleGroupInput, setMuscleGroupInput] = useState('');
  const [equipmentInput, setEquipmentInput] = useState('');

  const addMuscleGroup = () => {
    if (muscleGroupInput.trim() && !formData.muscleGroups.includes(muscleGroupInput.trim())) {
      setFormData({
        ...formData,
        muscleGroups: [...formData.muscleGroups, muscleGroupInput.trim()]
      });
      setMuscleGroupInput('');
    }
  };

  const removeMuscleGroup = (muscle: string) => {
    setFormData({
      ...formData,
      muscleGroups: formData.muscleGroups.filter(m => m !== muscle)
    });
  };

  const addEquipment = () => {
    if (equipmentInput.trim() && !formData.equipment.includes(equipmentInput.trim())) {
      setFormData({
        ...formData,
        equipment: [...formData.equipment, equipmentInput.trim()]
      });
      setEquipmentInput('');
    }
  };

  const removeEquipment = (equipment: string) => {
    setFormData({
      ...formData,
      equipment: formData.equipment.filter(e => e !== equipment)
    });
  };

  const addInstruction = () => {
    setFormData({
      ...formData,
      instructions: [...formData.instructions, '']
    });
  };

  const updateInstruction = (index: number, value: string) => {
    const newInstructions = [...formData.instructions];
    newInstructions[index] = value;
    setFormData({
      ...formData,
      instructions: newInstructions
    });
  };

  const removeInstruction = (index: number) => {
    setFormData({
      ...formData,
      instructions: formData.instructions.filter((_, i) => i !== index)
    });
  };

  const addTip = () => {
    setFormData({
      ...formData,
      tips: [...formData.tips, '']
    });
  };

  const updateTip = (index: number, value: string) => {
    const newTips = [...formData.tips];
    newTips[index] = value;
    setFormData({
      ...formData,
      tips: newTips
    });
  };

  const removeTip = (index: number) => {
    setFormData({
      ...formData,
      tips: formData.tips.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.description.trim()) {
      onSubmit({
        ...formData,
        instructions: formData.instructions.filter(i => i.trim()),
        tips: formData.tips.filter(t => t.trim()),
        isFavorite: false,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Exercise Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter exercise name"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={formData.category} onValueChange={(value: Exercise['category']) => setFormData({ ...formData, category: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="strength">Strength Training</SelectItem>
              <SelectItem value="cardio">Cardio</SelectItem>
              <SelectItem value="flexibility">Flexibility</SelectItem>
              <SelectItem value="sports">Sports</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select value={formData.difficulty} onValueChange={(value: Exercise['difficulty']) => setFormData({ ...formData, difficulty: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Input
            id="duration"
            type="number"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
            min="1"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="calories">Calories (per session)</Label>
          <Input
            id="calories"
            type="number"
            value={formData.calories}
            onChange={(e) => setFormData({ ...formData, calories: parseInt(e.target.value) || 0 })}
            min="1"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe the exercise"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Muscle Groups</Label>
        <div className="flex gap-2">
          <Input
            value={muscleGroupInput}
            onChange={(e) => setMuscleGroupInput(e.target.value)}
            placeholder="Add muscle group"
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMuscleGroup())}
          />
          <Button type="button" onClick={addMuscleGroup}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.muscleGroups.map(muscle => (
            <Badge key={muscle} variant="outline" className="cursor-pointer" onClick={() => removeMuscleGroup(muscle)}>
              {muscle} ×
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Equipment</Label>
        <div className="flex gap-2">
          <Input
            value={equipmentInput}
            onChange={(e) => setEquipmentInput(e.target.value)}
            placeholder="Add equipment"
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addEquipment())}
          />
          <Button type="button" onClick={addEquipment}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.equipment.map(equipment => (
            <Badge key={equipment} variant="outline" className="cursor-pointer" onClick={() => removeEquipment(equipment)}>
              {equipment} ×
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label>Instructions</Label>
          <Button type="button" variant="outline" size="sm" onClick={addInstruction}>
            <Plus className="h-4 w-4 mr-2" />
            Add Step
          </Button>
        </div>
        <div className="space-y-2">
          {formData.instructions.map((instruction, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={instruction}
                onChange={(e) => updateInstruction(index, e.target.value)}
                placeholder={`Step ${index + 1}`}
              />
              {formData.instructions.length > 1 && (
                <Button type="button" variant="outline" size="sm" onClick={() => removeInstruction(index)}>
                  ×
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label>Tips</Label>
          <Button type="button" variant="outline" size="sm" onClick={addTip}>
            <Plus className="h-4 w-4 mr-2" />
            Add Tip
          </Button>
        </div>
        <div className="space-y-2">
          {formData.tips.map((tip, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={tip}
                onChange={(e) => updateTip(index, e.target.value)}
                placeholder={`Tip ${index + 1}`}
              />
              {formData.tips.length > 1 && (
                <Button type="button" variant="outline" size="sm" onClick={() => removeTip(index)}>
                  ×
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          Add Exercise
        </Button>
      </div>
    </form>
  );
}