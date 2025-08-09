'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, X, Clock, Dumbbell, Heart, Zap, Target, Save, RotateCcw } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  distance?: number;
  restTime?: number;
  notes?: string;
}

interface Workout {
  id: string;
  name: string;
  type: 'strength' | 'cardio' | 'flexibility' | 'sports';
  duration: number;
  exercises: Exercise[];
  notes?: string;
  date: string;
  calories?: number;
}

interface WorkoutFormProps {
  workout?: Workout;
  onSave: (workout: Workout) => void;
  onCancel?: () => void;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const workoutTypes = [
  { value: 'strength', label: 'Strength Training', icon: Dumbbell },
  { value: 'cardio', label: 'Cardio', icon: Heart },
  { value: 'flexibility', label: 'Flexibility', icon: Zap },
  { value: 'sports', label: 'Sports', icon: Target },
];

const commonExercises = {
  strength: [
    'Push-ups', 'Pull-ups', 'Squats', 'Deadlifts', 'Bench Press', 'Overhead Press',
    'Rows', 'Lunges', 'Dips', 'Planks', 'Bicep Curls', 'Tricep Extensions'
  ],
  cardio: [
    'Running', 'Cycling', 'Swimming', 'Rowing', 'Elliptical', 'Treadmill',
    'Jump Rope', 'Burpees', 'Mountain Climbers', 'High Knees', 'Jumping Jacks'
  ],
  flexibility: [
    'Forward Fold', 'Downward Dog', 'Cat-Cow', 'Pigeon Pose', 'Child\'s Pose',
    'Warrior I', 'Warrior II', 'Triangle Pose', 'Seated Twist', 'Hip Flexor Stretch'
  ],
  sports: [
    'Basketball', 'Soccer', 'Tennis', 'Volleyball', 'Baseball', 'Football',
    'Hockey', 'Golf', 'Badminton', 'Table Tennis', 'Martial Arts'
  ]
};

export function WorkoutForm({ workout, onSave, onCancel, isOpen, onOpenChange }: WorkoutFormProps) {
  const [formData, setFormData] = useState<Workout>(() => ({
    id: workout?.id || '',
    name: workout?.name || '',
    type: workout?.type || 'strength',
    duration: workout?.duration || 0,
    exercises: workout?.exercises || [],
    notes: workout?.notes || '',
    date: workout?.date || new Date().toISOString().split('T')[0],
    calories: workout?.calories || 0,
  }));

  const [currentExercise, setCurrentExercise] = useState<Exercise>({
    id: '',
    name: '',
    sets: 1,
    reps: 1,
    weight: 0,
    duration: 0,
    distance: 0,
    restTime: 60,
    notes: '',
  });

  const [showExerciseForm, setShowExerciseForm] = useState(false);
  const [editingExerciseIndex, setEditingExerciseIndex] = useState<number | null>(null);

  const handleInputChange = (field: keyof Workout, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleExerciseChange = (field: keyof Exercise, value: any) => {
    setCurrentExercise(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addExercise = () => {
    if (!currentExercise.name.trim()) return;

    const exercise: Exercise = {
      ...currentExercise,
      id: editingExerciseIndex !== null ? formData.exercises[editingExerciseIndex].id : Date.now().toString(),
    };

    if (editingExerciseIndex !== null) {
      const updatedExercises = [...formData.exercises];
      updatedExercises[editingExerciseIndex] = exercise;
      setFormData(prev => ({ ...prev, exercises: updatedExercises }));
      setEditingExerciseIndex(null);
    } else {
      setFormData(prev => ({
        ...prev,
        exercises: [...prev.exercises, exercise]
      }));
    }

    resetExerciseForm();
    setShowExerciseForm(false);
  };

  const editExercise = (index: number) => {
    const exercise = formData.exercises[index];
    setCurrentExercise(exercise);
    setEditingExerciseIndex(index);
    setShowExerciseForm(true);
  };

  const removeExercise = (index: number) => {
    setFormData(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index)
    }));
  };

  const resetExerciseForm = () => {
    setCurrentExercise({
      id: '',
      name: '',
      sets: 1,
      reps: 1,
      weight: 0,
      duration: 0,
      distance: 0,
      restTime: 60,
      notes: '',
    });
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;

    const workoutToSave: Workout = {
      ...formData,
      id: formData.id || Date.now().toString(),
    };

    onSave(workoutToSave);
    
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const getWorkoutTypeIcon = (type: string) => {
    const workoutType = workoutTypes.find(t => t.value === type);
    return workoutType?.icon || Dumbbell;
  };

  const isCardioWorkout = formData.type === 'cardio';
  const isStrengthWorkout = formData.type === 'strength';

  const FormContent = () => (
    <div className="space-y-6">
      {/* Basic Workout Info */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="workout-name">Workout Name</Label>
          <Input
            id="workout-name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Enter workout name"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="workout-type">Workout Type</Label>
            <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {workoutTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="workout-date">Date</Label>
            <Input
              id="workout-date"
              type="date"
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="workout-duration">Duration (minutes)</Label>
            <Input
              id="workout-duration"
              type="number"
              value={formData.duration}
              onChange={(e) => handleInputChange('duration', parseInt(e.target.value) || 0)}
              placeholder="0"
              min="0"
            />
          </div>

          <div>
            <Label htmlFor="workout-calories">Calories Burned</Label>
            <Input
              id="workout-calories"
              type="number"
              value={formData.calories}
              onChange={(e) => handleInputChange('calories', parseInt(e.target.value) || 0)}
              placeholder="0"
              min="0"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="workout-notes">Notes</Label>
          <Textarea
            id="workout-notes"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Add any notes about this workout..."
            rows={3}
          />
        </div>
      </div>

      {/* Exercises Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Exercises</h3>
          <Button
            onClick={() => setShowExerciseForm(true)}
            size="sm"
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Exercise
          </Button>
        </div>

        {/* Exercise List */}
        <div className="space-y-2">
          {formData.exercises.map((exercise, index) => (
            <Card key={exercise.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-medium">{exercise.name}</h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                    {isStrengthWorkout && (
                      <>
                        <span>{exercise.sets} sets</span>
                        <span>{exercise.reps} reps</span>
                        {exercise.weight && exercise.weight > 0 && (
                          <span>{exercise.weight} lbs</span>
                        )}
                      </>
                    )}
                    {isCardioWorkout && (
                      <>
                        {exercise.duration && exercise.duration > 0 && (
                          <span>{exercise.duration} min</span>
                        )}
                        {exercise.distance && exercise.distance > 0 && (
                          <span>{exercise.distance} miles</span>
                        )}
                      </>
                    )}
                    {exercise.restTime && exercise.restTime > 0 && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {exercise.restTime}s rest
                      </span>
                    )}
                  </div>
                  {exercise.notes && (
                    <p className="text-sm text-muted-foreground mt-1">{exercise.notes}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => editExercise(index)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeExercise(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {formData.exercises.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Dumbbell className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No exercises added yet</p>
              <p className="text-sm">Click "Add Exercise" to get started</p>
            </div>
          )}
        </div>

        {/* Exercise Form Dialog */}
        <Dialog open={showExerciseForm} onOpenChange={setShowExerciseForm}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingExerciseIndex !== null ? 'Edit Exercise' : 'Add Exercise'}
              </DialogTitle>
              <DialogDescription>
                {editingExerciseIndex !== null 
                  ? 'Update the exercise details below.'
                  : 'Add a new exercise to your workout.'
                }
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="exercise-name">Exercise Name</Label>
                <Select
                  value={currentExercise.name}
                  onValueChange={(value) => handleExerciseChange('name', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select or type exercise name" />
                  </SelectTrigger>
                  <SelectContent>
                    {commonExercises[formData.type as keyof typeof commonExercises]?.map((exercise) => (
                      <SelectItem key={exercise} value={exercise}>
                        {exercise}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  className="mt-2"
                  value={currentExercise.name}
                  onChange={(e) => handleExerciseChange('name', e.target.value)}
                  placeholder="Or type custom exercise name"
                />
              </div>

              {isStrengthWorkout && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exercise-sets">Sets</Label>
                    <Input
                      id="exercise-sets"
                      type="number"
                      value={currentExercise.sets}
                      onChange={(e) => handleExerciseChange('sets', parseInt(e.target.value) || 1)}
                      min="1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="exercise-reps">Reps</Label>
                    <Input
                      id="exercise-reps"
                      type="number"
                      value={currentExercise.reps}
                      onChange={(e) => handleExerciseChange('reps', parseInt(e.target.value) || 1)}
                      min="1"
                    />
                  </div>
                </div>
              )}

              {isStrengthWorkout && (
                <div>
                  <Label htmlFor="exercise-weight">Weight (lbs)</Label>
                  <Input
                    id="exercise-weight"
                    type="number"
                    value={currentExercise.weight}
                    onChange={(e) => handleExerciseChange('weight', parseInt(e.target.value) || 0)}
                    min="0"
                    step="5"
                  />
                </div>
              )}

              {isCardioWorkout && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="exercise-duration">Duration (min)</Label>
                    <Input
                      id="exercise-duration"
                      type="number"
                      value={currentExercise.duration}
                      onChange={(e) => handleExerciseChange('duration', parseInt(e.target.value) || 0)}
                      min="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="exercise-distance">Distance (miles)</Label>
                    <Input
                      id="exercise-distance"
                      type="number"
                      value={currentExercise.distance}
                      onChange={(e) => handleExerciseChange('distance', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.1"
                    />
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="exercise-rest">Rest Time (seconds)</Label>
                <Input
                  id="exercise-rest"
                  type="number"
                  value={currentExercise.restTime}
                  onChange={(e) => handleExerciseChange('restTime', parseInt(e.target.value) || 0)}
                  min="0"
                  step="15"
                />
              </div>

              <div>
                <Label htmlFor="exercise-notes">Notes</Label>
                <Textarea
                  id="exercise-notes"
                  value={currentExercise.notes}
                  onChange={(e) => handleExerciseChange('notes', e.target.value)}
                  placeholder="Add notes about this exercise..."
                  rows={2}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowExerciseForm(false);
                    setEditingExerciseIndex(null);
                    resetExerciseForm();
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={addExercise}>
                  {editingExerciseIndex !== null ? 'Update' : 'Add'} Exercise
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-2 pt-4 border-t">
        <Button variant="outline" onClick={handleCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Workout
        </Button>
      </div>
    </div>
  );

  // If used as a standalone component (not in a dialog)
  if (isOpen === undefined) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {React.createElement(getWorkoutTypeIcon(formData.type), { className: "h-5 w-5" })}
            {workout ? 'Edit Workout' : 'Create New Workout'}
          </CardTitle>
          <CardDescription>
            {workout ? 'Update your workout details below.' : 'Plan and track your workout session.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FormContent />
        </CardContent>
      </Card>
    );
  }

  // If used within a dialog
  return <FormContent />;
}

export default WorkoutForm;