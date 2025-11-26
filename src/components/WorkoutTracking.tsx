import { useState } from 'react';
import { ArrowLeft, Dumbbell, TrendingUp, Plus, Calendar, Clock, Target, Award, Zap, BarChart3, Play, Pause, Check, ChevronRight, Flame, Timer, Trophy } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface WorkoutTrackingProps {
  onBack: () => void;
}

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight?: number;
  completed: boolean;
  restTime: number;
}

interface WorkoutProgram {
  id: string;
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  frequency: string;
  focus: string;
}

interface WorkoutSession {
  id: string;
  name: string;
  date: string;
  duration: number;
  exercises: number;
  caloriesBurned: number;
  type: string;
}

export function WorkoutTracking({ onBack }: WorkoutTrackingProps) {
  const [activeWorkout, setActiveWorkout] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [workoutTime, setWorkoutTime] = useState(0);

  const todaysWorkout: Exercise[] = [
    { id: '1', name: 'Barbell Bench Press', sets: 4, reps: '8-10', weight: 185, completed: true, restTime: 90 },
    { id: '2', name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', weight: 70, completed: true, restTime: 60 },
    { id: '3', name: 'Cable Flyes', sets: 3, reps: '12-15', completed: false, restTime: 45 },
    { id: '4', name: 'Dips', sets: 3, reps: '10-12', completed: false, restTime: 60 },
    { id: '5', name: 'Push-ups', sets: 3, reps: 'To Failure', completed: false, restTime: 30 }
  ];

  const programs: WorkoutProgram[] = [
    {
      id: '1',
      name: 'Push Pull Legs',
      description: 'Classic muscle building split for balanced development',
      difficulty: 'Intermediate',
      duration: '12 weeks',
      frequency: '6 days/week',
      focus: 'Muscle Building'
    },
    {
      id: '2',
      name: 'Full Body Strength',
      description: 'Build functional strength with compound movements',
      difficulty: 'Beginner',
      duration: '8 weeks',
      frequency: '3 days/week',
      focus: 'Strength'
    },
    {
      id: '3',
      name: 'Athletic Performance',
      description: 'Explosive power and athletic conditioning',
      difficulty: 'Advanced',
      duration: '10 weeks',
      frequency: '5 days/week',
      focus: 'Performance'
    },
    {
      id: '4',
      name: 'Fat Loss Shred',
      description: 'High volume training with metabolic finishers',
      difficulty: 'Intermediate',
      duration: '8 weeks',
      frequency: '5 days/week',
      focus: 'Fat Loss'
    }
  ];

  const recentSessions: WorkoutSession[] = [
    {
      id: '1',
      name: 'Chest & Triceps',
      date: 'Yesterday',
      duration: 62,
      exercises: 8,
      caloriesBurned: 420,
      type: 'Strength'
    },
    {
      id: '2',
      name: 'Back & Biceps',
      date: '2 days ago',
      duration: 58,
      exercises: 7,
      caloriesBurned: 390,
      type: 'Strength'
    },
    {
      id: '3',
      name: 'Leg Day',
      date: '3 days ago',
      duration: 75,
      exercises: 6,
      caloriesBurned: 520,
      type: 'Strength'
    }
  ];

  const weeklyStats = {
    workouts: 5,
    totalTime: 312,
    caloriesBurned: 2150,
    personalRecords: 3
  };

  const strengthProgressData = [
    { week: 'Week 1', benchPress: 185, squat: 225, deadlift: 275 },
    { week: 'Week 2', benchPress: 190, squat: 235, deadlift: 285 },
    { week: 'Week 3', benchPress: 195, squat: 240, deadlift: 295 },
    { week: 'Week 4', benchPress: 200, squat: 250, deadlift: 305 },
    { week: 'Week 5', benchPress: 205, squat: 255, deadlift: 315 },
    { week: 'Week 6', benchPress: 210, squat: 265, deadlift: 325 },
    { week: 'Week 7', benchPress: 215, squat: 270, deadlift: 335 },
    { week: 'Week 8', benchPress: 225, squat: 285, deadlift: 350 }
  ];

  const completedExercises = todaysWorkout.filter(e => e.completed).length;
  const workoutProgress = (completedExercises / todaysWorkout.length) * 100;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button 
            onClick={onBack}
            variant="ghost"
            className="text-white/70 hover:text-white hover:bg-white/5 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-4xl text-white mb-2">Workout Tracking</h1>
          <p className="text-white/50">Track your training and crush your goals</p>
        </div>

        {/* Weekly Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-purple-600/20 to-purple-700/20 border-purple-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Dumbbell className="h-8 w-8 text-purple-400" />
            </div>
            <div className="text-3xl text-white mb-1">{weeklyStats.workouts}</div>
            <div className="text-white/70">Workouts This Week</div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 border-blue-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Timer className="h-8 w-8 text-blue-400" />
            </div>
            <div className="text-3xl text-white mb-1">{weeklyStats.totalTime}m</div>
            <div className="text-white/70">Training Time</div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-600/20 to-orange-700/20 border-orange-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Flame className="h-8 w-8 text-orange-400" />
            </div>
            <div className="text-3xl text-white mb-1">{weeklyStats.caloriesBurned}</div>
            <div className="text-white/70">Calories Burned</div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-600/20 to-yellow-700/20 border-yellow-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Trophy className="h-8 w-8 text-yellow-400" />
            </div>
            <div className="text-3xl text-white mb-1">{weeklyStats.personalRecords}</div>
            <div className="text-white/70">Personal Records</div>
          </Card>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="today" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-purple-300">
              Today's Workout
            </TabsTrigger>
            <TabsTrigger value="programs" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-blue-300">
              Programs
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-green-300">
              History
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-orange-300">
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Today's Workout Tab */}
          <TabsContent value="today" className="space-y-6">
            {/* Workout Progress Card */}
            <Card className="bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-purple-600/10 border-purple-500/30 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl text-white mb-1">Chest & Triceps</h2>
                  <p className="text-white/70">Push Day • Est. 60 minutes</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl text-white mb-1">{completedExercises}/{todaysWorkout.length}</div>
                  <div className="text-white/70">Exercises</div>
                </div>
              </div>
              <Progress value={workoutProgress} className="h-3 mb-4" />
              <div className="flex gap-2">
                {!activeWorkout ? (
                  <Button 
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                    onClick={() => setActiveWorkout(true)}
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Start Workout
                  </Button>
                ) : (
                  <Button 
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                    onClick={() => setActiveWorkout(false)}
                  >
                    <Pause className="h-5 w-5 mr-2" />
                    Pause Workout
                  </Button>
                )}
                <Button variant="outline" className="border-white/20 text-[rgb(89,22,139)]  hover:bg-white/10">
                  <Calendar className="h-4 w-4 mr-2" />
                  Reschedule
                </Button>
              </div>
            </Card>

            {/* Exercise List */}
            <div className="space-y-3">
              {todaysWorkout.map((exercise, index) => (
                <Card 
                  key={exercise.id}
                  className={`p-6 transition-all ${
                    exercise.completed 
                      ? 'bg-green-600/10 border-green-500/30' 
                      : activeWorkout && index === currentExerciseIndex
                      ? 'bg-purple-600/20 border-purple-500/50 ring-2 ring-purple-500/50'
                      : 'bg-white/5 text-[rgb(89,22,139)] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        exercise.completed ? 'bg-green-500' : 'bg-white/10'
                      }`}>
                        {exercise.completed ? (
                          <Check className="h-6 w-6 text-white" />
                        ) : (
                          <span className="text-white">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl text-white mb-2">{exercise.name}</h3>
                        <div className="flex items-center gap-6 text-white/70">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-purple-400" />
                            <span>{exercise.sets} sets × {exercise.reps} reps</span>
                          </div>
                          {exercise.weight && (
                            <div className="flex items-center gap-2">
                              <Dumbbell className="h-4 w-4 text-blue-400" />
                              <span>{exercise.weight} lbs</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-green-400" />
                            <span>{exercise.restTime}s rest</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!exercise.completed && (
                        <Button 
                          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Complete
                        </Button>
                      )}
                      <Button variant="outline" className="border-white/20 text-[rgb(89,22,139)]  hover:bg-white/10">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Button className="w-full bg-white/5 border border-white/20 text-white hover:bg-white/10">
              <Plus className="h-4 w-4 mr-2" />
              Add Exercise
            </Button>
          </TabsContent>

          {/* Programs Tab */}
          <TabsContent value="programs" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {programs.map(program => (
                <Card key={program.id} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl text-white mb-2">{program.name}</h3>
                      <p className="text-white/70">{program.description}</p>
                    </div>
                    <Badge className={
                      program.difficulty === 'Beginner' ? 'bg-green-500/30 text-green-200 border-green-500/50' :
                      program.difficulty === 'Intermediate' ? 'bg-orange-500/30 text-orange-200 border-orange-500/50' :
                      'bg-red-500/30 text-red-200 border-red-500/50'
                    }>
                      {program.difficulty}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-white/10">
                    <div>
                      <div className="text-white/50 text-sm mb-1">Duration</div>
                      <div className="text-white">{program.duration}</div>
                    </div>
                    <div>
                      <div className="text-white/50 text-sm mb-1">Frequency</div>
                      <div className="text-white">{program.frequency}</div>
                    </div>
                    <div>
                      <div className="text-white/50 text-sm mb-1">Focus</div>
                      <div className="text-white">{program.focus}</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                      Start Program
                    </Button>
                    <Button variant="outline" className="border-white/20 hover:bg-white/10 text-[rgb(255,144,0)]">
                      Preview
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            {recentSessions.map(session => (
              <Card key={session.id} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl text-white">{session.name}</h3>
                      <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                        {session.type}
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-4 gap-4 text-white/70">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{session.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{session.duration} minutes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Dumbbell className="h-4 w-4" />
                        <span>{session.exercises} exercises</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Flame className="h-4 w-4" />
                        <span>{session.caloriesBurned} kcal</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="border-white/20 text-[rgb(255,144,0)] hover:bg-white/10">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-white/5 border-white/10 p-6">
                <TrendingUp className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-white/70 mb-2">Bench Press PR</div>
                <div className="text-3xl text-white mb-2">225 lbs</div>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  +15 lbs this month
                </Badge>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <Award className="h-8 w-8 text-yellow-400 mb-4" />
                <div className="text-white/70 mb-2">Workout Streak</div>
                <div className="text-3xl text-white mb-2">14 Days</div>
                <Badge className="bg-yellow-500/30 text-yellow-200 border-yellow-500/50">
                  Personal Best!
                </Badge>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <Zap className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-white/70 mb-2">Total Volume</div>
                <div className="text-3xl text-white mb-2">45,230 lbs</div>
                <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                  This week
                </Badge>
              </Card>
            </div>

            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-xl text-white mb-6">Strength Progress</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={strengthProgressData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                      dataKey="week" 
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      label={{ value: 'Weight (lbs)', angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.7)' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0,0,0,0.9)', 
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend 
                      wrapperStyle={{ color: '#fff' }}
                      iconType="line"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="benchPress" 
                      name="Bench Press"
                      stroke="#a855f7" 
                      strokeWidth={3}
                      dot={{ fill: '#a855f7', r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="squat" 
                      name="Squat"
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="deadlift" 
                      name="Deadlift"
                      stroke="#f97316" 
                      strokeWidth={3}
                      dot={{ fill: '#f97316', r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}