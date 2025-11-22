import React, { useState, useEffect } from 'react';
import { Dumbbell, TrendingUp, Target, Calendar, Award, Play, Pause, RotateCcw, Clock, Flame, Activity, Heart, Zap, Trophy, ChevronRight, Plus, Check, X, BarChart3, Apple, User, Home, Settings } from 'lucide-react';

// Mock Data
const WORKOUT_PROGRAMS = [
  {
    id: 1,
    name: "Full Body Blast",
    duration: "30 min",
    difficulty: "Intermediate",
    calories: 350,
    exercises: 8,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
    category: "strength"
  },
  {
    id: 2,
    name: "HIIT Cardio",
    duration: "20 min",
    difficulty: "Advanced",
    calories: 400,
    exercises: 6,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop",
    category: "cardio"
  },
  {
    id: 3,
    name: "Yoga Flow",
    duration: "45 min",
    difficulty: "Beginner",
    calories: 200,
    exercises: 12,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    category: "flexibility"
  },
  {
    id: 4,
    name: "Core Crusher",
    duration: "25 min",
    difficulty: "Intermediate",
    calories: 280,
    exercises: 10,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop",
    category: "strength"
  }
];

const EXERCISES = [
  { id: 1, name: "Burpees", duration: 45, rest: 15, sets: 3, calories: 12 },
  { id: 2, name: "Push-ups", duration: 40, rest: 20, sets: 3, calories: 8 },
  { id: 3, name: "Mountain Climbers", duration: 45, rest: 15, sets: 3, calories: 10 },
  { id: 4, name: "Squats", duration: 50, rest: 15, sets: 3, calories: 9 },
  { id: 5, name: "Plank Hold", duration: 60, rest: 20, sets: 2, calories: 7 },
  { id: 6, name: "Jumping Jacks", duration: 45, rest: 15, sets: 3, calories: 11 },
  { id: 7, name: "Lunges", duration: 50, rest: 15, sets: 3, calories: 10 },
  { id: 8, name: "High Knees", duration: 40, rest: 15, sets: 3, calories: 12 }
];

const ACHIEVEMENTS = [
  { id: 1, name: "First Workout", icon: Trophy, unlocked: true, date: "2024-11-15" },
  { id: 2, name: "7 Day Streak", icon: Flame, unlocked: true, date: "2024-11-20" },
  { id: 3, name: "100 Workouts", icon: Award, unlocked: false, progress: 45 },
  { id: 4, name: "5000 Calories", icon: Zap, unlocked: false, progress: 3200 },
  { id: 5, name: "30 Day Streak", icon: Calendar, unlocked: false, progress: 7 }
];

export default function FitProApp() {
  const [view, setView] = useState('home');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [workoutInProgress, setWorkoutInProgress] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [workoutStats, setWorkoutStats] = useState({
    totalWorkouts: 45,
    weekStreak: 7,
    totalCalories: 3200,
    totalMinutes: 1280,
    weeklyData: [
      { day: 'Mon', calories: 320, minutes: 35 },
      { day: 'Tue', calories: 280, minutes: 30 },
      { day: 'Wed', calories: 350, minutes: 40 },
      { day: 'Thu', calories: 0, minutes: 0 },
      { day: 'Fri', calories: 400, minutes: 45 },
      { day: 'Sat', calories: 380, minutes: 42 },
      { day: 'Sun', calories: 320, minutes: 38 }
    ]
  });
  const [completedToday, setCompletedToday] = useState([]);

  // Timer Logic
  useEffect(() => {
    if (workoutInProgress && !isPaused && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeRemaining === 0 && workoutInProgress) {
      handleExerciseComplete();
    }
  }, [workoutInProgress, isPaused, timeRemaining]);

  const startWorkout = (workout) => {
    setSelectedWorkout(workout);
    setWorkoutInProgress(true);
    setCurrentExerciseIndex(0);
    setIsResting(false);
    setTimeRemaining(EXERCISES[0].duration);
  };

  const handleExerciseComplete = () => {
    if (isResting) {
      // Rest complete, move to next exercise
      if (currentExerciseIndex < EXERCISES.length - 1) {
        const nextIndex = currentExerciseIndex + 1;
        setCurrentExerciseIndex(nextIndex);
        setIsResting(false);
        setTimeRemaining(EXERCISES[nextIndex].duration);
      } else {
        // Workout complete!
        completeWorkout();
      }
    } else {
      // Exercise complete, start rest
      setIsResting(true);
      setTimeRemaining(EXERCISES[currentExerciseIndex].rest);
    }
  };

  const completeWorkout = () => {
    const caloriesBurned = selectedWorkout.calories;
    setWorkoutStats(prev => ({
      ...prev,
      totalWorkouts: prev.totalWorkouts + 1,
      totalCalories: prev.totalCalories + caloriesBurned,
      totalMinutes: prev.totalMinutes + parseInt(selectedWorkout.duration)
    }));
    setCompletedToday([...completedToday, selectedWorkout.id]);
    setWorkoutInProgress(false);
    setView('complete');
  };

  const skipExercise = () => {
    if (currentExerciseIndex < EXERCISES.length - 1) {
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      setIsResting(false);
      setTimeRemaining(EXERCISES[nextIndex].duration);
    } else {
      completeWorkout();
    }
  };

  const quitWorkout = () => {
    setWorkoutInProgress(false);
    setView('home');
    setSelectedWorkout(null);
  };

  // Views
  const HomeView = () => (
    <div className="space-y-6">
      {/* Hero Stats Card */}
      <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome Back!</h2>
            <p className="opacity-90">Keep crushing your goals 💪</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
            <Flame className="text-yellow-300" size={32} />
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={20} />
              <span className="text-sm opacity-80">Streak</span>
            </div>
            <p className="text-3xl font-bold">{workoutStats.weekStreak}</p>
            <p className="text-xs opacity-80">days</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Flame size={20} />
              <span className="text-sm opacity-80">Calories</span>
            </div>
            <p className="text-3xl font-bold">{workoutStats.totalCalories}</p>
            <p className="text-xs opacity-80">burned</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Trophy size={20} />
              <span className="text-sm opacity-80">Workouts</span>
            </div>
            <p className="text-3xl font-bold">{workoutStats.totalWorkouts}</p>
            <p className="text-xs opacity-80">completed</p>
          </div>
        </div>
      </div>

      {/* Quick Start */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Today's Challenge</h3>
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="text-xl font-bold mb-1">30-Minute Power Hour</h4>
              <p className="opacity-90 text-sm">Full body workout • 350 cal</p>
            </div>
            <Target size={40} className="opacity-80" />
          </div>
          <button
            onClick={() => startWorkout(WORKOUT_PROGRAMS[0])}
            className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold hover:bg-blue-50 transition flex items-center justify-center gap-2"
          >
            <Play size={20} />
            Start Now
          </button>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Workout Programs</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 mb-4">
          <button className="px-6 py-2 bg-purple-600 text-white rounded-full font-medium whitespace-nowrap">
            All
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full font-medium whitespace-nowrap hover:bg-gray-200 transition">
            Strength
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full font-medium whitespace-nowrap hover:bg-gray-200 transition">
            Cardio
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full font-medium whitespace-nowrap hover:bg-gray-200 transition">
            Flexibility
          </button>
        </div>

        {/* Workout Cards */}
        <div className="grid gap-4">
          {WORKOUT_PROGRAMS.map(workout => (
            <div
              key={workout.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer"
              onClick={() => {
                setSelectedWorkout(workout);
                setView('workout-detail');
              }}
            >
              <div className="relative h-40">
                <img src={workout.image} alt={workout.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white">
                  <h4 className="text-lg font-bold">{workout.name}</h4>
                </div>
                {completedToday.includes(workout.id) && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <Check size={16} />
                    Done
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1 text-gray-600">
                    <Clock size={16} />
                    {workout.duration}
                  </span>
                  <span className="flex items-center gap-1 text-gray-600">
                    <Activity size={16} />
                    {workout.exercises} exercises
                  </span>
                  <span className="flex items-center gap-1 text-orange-500 font-medium">
                    <Flame size={16} />
                    {workout.calories} cal
                  </span>
                </div>
                <div className="mt-3">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    workout.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    workout.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {workout.difficulty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const WorkoutDetailView = () => (
    <div className="space-y-6">
      <button
        onClick={() => setView('home')}
        className="text-purple-600 font-medium hover:underline"
      >
        ← Back
      </button>

      {/* Workout Header */}
      <div className="relative h-64 rounded-3xl overflow-hidden">
        <img src={selectedWorkout.image} alt={selectedWorkout.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h2 className="text-3xl font-bold mb-2">{selectedWorkout.name}</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {selectedWorkout.duration}
            </span>
            <span className="flex items-center gap-1">
              <Flame size={16} />
              {selectedWorkout.calories} cal
            </span>
            <span className="flex items-center gap-1">
              <Activity size={16} />
              {selectedWorkout.exercises} exercises
            </span>
          </div>
        </div>
      </div>

      {/* Workout Info */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-bold mb-4">About This Workout</h3>
        <p className="text-gray-700 mb-4">
          A comprehensive {selectedWorkout.difficulty.toLowerCase()} level workout designed to 
          {selectedWorkout.category === 'strength' ? ' build muscle and increase strength' :
           selectedWorkout.category === 'cardio' ? ' boost cardiovascular endurance and burn calories' :
           ' improve flexibility and reduce stress'}.
          Perfect for those looking to achieve their fitness goals efficiently.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-purple-50 rounded-xl p-4">
            <p className="text-sm text-gray-600 mb-1">Difficulty</p>
            <p className="text-lg font-bold text-purple-600">{selectedWorkout.difficulty}</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4">
            <p className="text-sm text-gray-600 mb-1">Equipment</p>
            <p className="text-lg font-bold text-orange-600">None needed</p>
          </div>
        </div>
      </div>

      {/* Exercise List */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-bold mb-4">Exercises ({EXERCISES.length})</h3>
        <div className="space-y-3">
          {EXERCISES.map((exercise, index) => (
            <div key={exercise.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-bold">{exercise.name}</h4>
                  <p className="text-sm text-gray-600">{exercise.duration}s • {exercise.sets} sets</p>
                </div>
              </div>
              <ChevronRight className="text-gray-400" size={20} />
            </div>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={() => startWorkout(selectedWorkout)}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition shadow-lg flex items-center justify-center gap-2"
      >
        <Play size={24} />
        Start Workout
      </button>
    </div>
  );

  const WorkoutActiveView = () => {
    const currentExercise = EXERCISES[currentExerciseIndex];
    const progress = ((currentExerciseIndex + 1) / EXERCISES.length) * 100;
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 -m-4 p-4 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 text-white">
          <button onClick={quitWorkout} className="p-2 hover:bg-white/10 rounded-full transition">
            <X size={28} />
          </button>
          <div className="text-center">
            <p className="text-sm opacity-80">Exercise {currentExerciseIndex + 1}/{EXERCISES.length}</p>
            <div className="w-48 h-2 bg-white/20 rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <button onClick={skipExercise} className="text-sm font-medium hover:bg-white/10 px-3 py-2 rounded-full transition">
            Skip
          </button>
        </div>

        {/* Main Timer */}
        <div className="flex-1 flex flex-col items-center justify-center text-white">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-center mb-2">{currentExercise.name}</h2>
            <p className="text-xl opacity-90 text-center">
              {isResting ? '🧘 Rest Time' : '💪 Let\'s Go!'}
            </p>
          </div>

          {/* Circular Timer */}
          <div className="relative w-72 h-72 mb-8">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="144"
                cy="144"
                r="136"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="16"
                fill="none"
              />
              <circle
                cx="144"
                cy="144"
                r="136"
                stroke="white"
                strokeWidth="16"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 136}`}
                strokeDashoffset={`${2 * Math.PI * 136 * (1 - timeRemaining / (isResting ? currentExercise.rest : currentExercise.duration))}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-7xl font-bold">{timeRemaining}</p>
                <p className="text-2xl opacity-80 mt-2">seconds</p>
              </div>
            </div>
          </div>

          {/* Exercise Info */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 w-full max-w-md">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm opacity-80 mb-1">Sets</p>
                <p className="text-2xl font-bold">{currentExercise.sets}</p>
              </div>
              <div>
                <p className="text-sm opacity-80 mb-1">Duration</p>
                <p className="text-2xl font-bold">{currentExercise.duration}s</p>
              </div>
              <div>
                <p className="text-sm opacity-80 mb-1">Calories</p>
                <p className="text-2xl font-bold">{currentExercise.calories}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="w-20 h-20 bg-white text-purple-600 rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition"
          >
            {isPaused ? <Play size={32} /> : <Pause size={32} />}
          </button>
          <button
            onClick={() => setTimeRemaining(isResting ? currentExercise.rest : currentExercise.duration)}
            className="w-20 h-20 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-white/30 transition"
          >
            <RotateCcw size={28} />
          </button>
        </div>
      </div>
    );
  };

  const WorkoutCompleteView = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-emerald-600 -m-4 p-4 flex flex-col items-center justify-center text-white">
      <div className="text-center mb-8">
        <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy size={64} className="text-yellow-300" />
        </div>
        <h2 className="text-4xl font-bold mb-4">Workout Complete! 🎉</h2>
        <p className="text-xl opacity-90">You crushed it! Great job staying committed.</p>
      </div>

      {/* Stats */}
      <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 w-full max-w-md mb-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock size={24} />
              <span className="text-sm opacity-80">Duration</span>
            </div>
            <p className="text-3xl font-bold">{selectedWorkout.duration}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Flame size={24} />
              <span className="text-sm opacity-80">Calories</span>
            </div>
            <p className="text-3xl font-bold">{selectedWorkout.calories}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Activity size={24} />
              <span className="text-sm opacity-80">Exercises</span>
            </div>
            <p className="text-3xl font-bold">{EXERCISES.length}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Heart size={24} />
              <span className="text-sm opacity-80">Streak</span>
            </div>
            <p className="text-3xl font-bold">{workoutStats.weekStreak}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3 w-full max-w-md">
        <button
          onClick={() => {
            setView('home');
            setSelectedWorkout(null);
          }}
          className="w-full bg-white text-green-600 py-4 rounded-2xl font-bold text-lg hover:bg-green-50 transition"
        >
          Back to Home
        </button>
        <button
          onClick={() => setView('stats')}
          className="w-full bg-white/20 backdrop-blur-sm text-white py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition"
        >
          View Progress
        </button>
      </div>
    </div>
  );

  const StatsView = () => {
    const maxCalories = Math.max(...workoutStats.weeklyData.map(d => d.calories));
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Your Progress</h2>
          <button
            onClick={() => setView('home')}
            className="text-purple-600 font-medium hover:underline"
          >
            ← Back
          </button>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
            <Dumbbell size={32} className="mb-3" />
            <p className="text-3xl font-bold mb-1">{workoutStats.totalWorkouts}</p>
            <p className="text-sm opacity-90">Total Workouts</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white shadow-lg">
            <Flame size={32} className="mb-3" />
            <p className="text-3xl font-bold mb-1">{workoutStats.totalCalories}</p>
            <p className="text-sm opacity-90">Calories Burned</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white shadow-lg">
            <Clock size={32} className="mb-3" />
            <p className="text-3xl font-bold mb-1">{workoutStats.totalMinutes}</p>
            <p className="text-sm opacity-90">Minutes Trained</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
            <Calendar size={32} className="mb-3" />
            <p className="text-3xl font-bold mb-1">{workoutStats.weekStreak}</p>
            <p className="text-sm opacity-90">Day Streak</p>
          </div>
        </div>

        {/* Weekly Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-6">This Week</h3>
          <div className="flex items-end justify-between h-48 gap-2">
            {workoutStats.weeklyData.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-gray-100 rounded-t-lg overflow-hidden relative" style={{ height: '100%' }}>
                  <div
                    className="absolute bottom-0 w-full bg-gradient-to-t from-purple-600 to-pink-500 rounded-t-lg transition-all duration-500"
                    style={{ height: `${maxCalories > 0 ? (day.calories / maxCalories) * 100 : 0}%` }}
                  />
                </div>
                <p className="text-xs font-medium text-gray-600 mt-2">{day.day}</p>
                <p className="text-xs text-gray-400">{day.calories}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4">Achievements</h3>
          <div className="space-y-3">
            {ACHIEVEMENTS.map(achievement => {
              const IconComponent = achievement.icon;
              return (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-xl ${
                    achievement.unlocked ? 'bg-gradient-to-r from-yellow-100 to-orange-100' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.unlocked ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : 'bg-gray-200'
                      }`}>
                        <IconComponent 
                          size={24} 
                          className={achievement.unlocked ? 'text-white' : 'text-gray-400'} 
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">{achievement.name}</h4>
                        {achievement.unlocked ? (
                          <p className="text-sm text-gray-600">Unlocked on {achievement.date}</p>
                        ) : (
                          <p className="text-sm text-gray-600">
                            Progress: {achievement.progress} / {achievement.id === 3 ? '100' : achievement.id === 4 ? '5000' : '30'}
                          </p>
                        )}
                      </div>
                    </div>
                    {achievement.unlocked && (
                      <Check className="text-green-600" size={24} />
                    )}
                  </div>
                  {!achievement.unlocked && (
                    <div className="mt-3 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-pink-600 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(achievement.progress / (achievement.id === 3 ? 100 : achievement.id === 4 ? 5000 : 30)) * 100}%`
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Main Render
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {workoutInProgress ? (
        <WorkoutActiveView />
      ) : view === 'home' ? (
        <HomeView />
      ) : view === 'workout-detail' ? (
        <WorkoutDetailView />
      ) : view === 'complete' ? (
        <WorkoutCompleteView />
      ) : view === 'stats' ? (
        <StatsView />
      ) : (
        <HomeView />
      )}

      {/* Bottom Navigation */}
      {!workoutInProgress && view !== 'complete' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
          <div className="flex justify-around items-center max-w-md mx-auto">
            <button
              onClick={() => setView('home')}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
                view === 'home' ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <Home size={24} />
              <span className="text-xs font-medium">Home</span>
            </button>
            <button
              onClick={() => setView('stats')}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
                view === 'stats' ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <BarChart3 size={24} />
              <span className="text-xs font-medium">Stats</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-2 rounded-xl transition text-gray-400">
              <User size={24} />
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

