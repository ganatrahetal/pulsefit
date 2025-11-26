import { useState } from 'react';
import { ArrowLeft, User, TrendingUp, Camera, Calendar, Target, Award, Edit, Save, X, Plus, BarChart3, Scale, Ruler, Zap, Heart, Activity } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';

interface MemberProfileProps {
  onBack: () => void;
}

interface BodyMetric {
  date: string;
  weight: number;
  bodyFat?: number;
  muscle?: number;
}

interface Measurement {
  date: string;
  chest?: number;
  waist?: number;
  hips?: number;
  biceps?: number;
  thighs?: number;
}

interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
  category: string;
}

export function MemberProfile({ onBack }: MemberProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  const profileData = {
    name: 'Alex Rivera',
    email: 'alex.rivera@email.com',
    phone: '+1 (555) 123-4567',
    memberSince: 'January 2024',
    membershipType: 'Premium Elite',
    birthdate: 'March 15, 1992',
    emergencyContact: 'Sarah Rivera - (555) 987-6543',
    fitnessLevel: 'Intermediate',
    preferences: ['Strength Training', 'HIIT', 'Yoga']
  };

  const bodyMetrics: BodyMetric[] = [
    { date: 'Nov 12', weight: 175, bodyFat: 18.5, muscle: 142 },
    { date: 'Nov 5', weight: 176.5, bodyFat: 19.2, muscle: 141 },
    { date: 'Oct 29', weight: 178, bodyFat: 19.8, muscle: 140 },
    { date: 'Oct 22', weight: 179, bodyFat: 20.3, muscle: 139 },
    { date: 'Oct 15', weight: 180.5, bodyFat: 20.8, muscle: 138 },
  ];

  const measurements: Measurement[] = [
    { date: 'Nov 12', chest: 42, waist: 32, hips: 38, biceps: 15.5, thighs: 24 },
    { date: 'Oct 15', chest: 41, waist: 33, hips: 39, biceps: 15, thighs: 24.5 },
    { date: 'Sep 15', chest: 40, waist: 34, hips: 39.5, biceps: 14.5, thighs: 25 },
  ];

  const goals: Goal[] = [
    {
      id: '1',
      title: 'Target Weight',
      target: 170,
      current: 175,
      unit: 'lbs',
      deadline: 'Dec 31, 2024',
      category: 'Weight Loss'
    },
    {
      id: '2',
      title: 'Body Fat Percentage',
      target: 15,
      current: 18.5,
      unit: '%',
      deadline: 'Dec 31, 2024',
      category: 'Body Composition'
    },
    {
      id: '3',
      title: 'Bench Press',
      target: 225,
      current: 205,
      unit: 'lbs',
      deadline: 'Jan 31, 2025',
      category: 'Strength'
    },
    {
      id: '4',
      title: 'Mile Time',
      target: 7,
      current: 8.5,
      unit: 'min',
      deadline: 'Feb 28, 2025',
      category: 'Cardio'
    }
  ];

  const stats = {
    totalWorkouts: 87,
    totalCalories: 45230,
    averageWorkoutTime: 58,
    longestStreak: 14,
    currentStreak: 7,
    achievements: 12,
    level: 24,
    points: 2480
  };

  const currentWeight = bodyMetrics[0].weight;
  const startWeight = bodyMetrics[bodyMetrics.length - 1].weight;
  const weightChange = startWeight - currentWeight;
  const weightProgress = (weightChange / (startWeight - 170)) * 100;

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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl text-white mb-2">My Profile</h1>
              <p className="text-white/50">Manage your information and track your progress</p>
            </div>
            <Button 
              onClick={() => setIsEditing(!isEditing)}
              className={isEditing 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white'
              }
            >
              {isEditing ? (
                <><X className="h-4 w-4 mr-2" /> Cancel</>
              ) : (
                <><Edit className="h-4 w-4 mr-2" /> Edit Profile</>
              )}
            </Button>
          </div>
        </div>

        {/* Profile Card */}
        <Card className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-white/10 p-8 mb-8">
          <div className="flex items-start gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-white/20">
                <AvatarFallback className="bg-gradient-to-br from-purple-600 to-blue-600 text-white text-4xl">
                  AR
                </AvatarFallback>
              </Avatar>
              <Button 
                size="sm" 
                className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0 bg-white text-purple-900 hover:bg-white/90"
              >
                <Camera className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1">
              <h2 className="text-3xl text-white mb-2">{profileData.name}</h2>
              <div className="flex items-center gap-4 mb-4">
                <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                  {profileData.membershipType}
                </Badge>
                <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                  Level {stats.level}
                </Badge>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  {profileData.fitnessLevel}
                </Badge>
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-white/70">
                <div>
                  <p className="text-white/50">Email</p>
                  <p className="text-white">{profileData.email}</p>
                </div>
                <div>
                  <p className="text-white/50">Phone</p>
                  <p className="text-white">{profileData.phone}</p>
                </div>
                <div>
                  <p className="text-white/50">Member Since</p>
                  <p className="text-white">{profileData.memberSince}</p>
                </div>
                <div>
                  <p className="text-white/50">Emergency Contact</p>
                  <p className="text-white">{profileData.emergencyContact}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white/5 border-white/10 p-6">
            <Activity className="h-8 w-8 text-purple-400 mb-4" />
            <div className="text-3xl text-white mb-1">{stats.totalWorkouts}</div>
            <div className="text-white/70">Total Workouts</div>
          </Card>

          <Card className="bg-white/5 border-white/10 p-6">
            <Zap className="h-8 w-8 text-orange-400 mb-4" />
            <div className="text-3xl text-white mb-1">{stats.totalCalories.toLocaleString()}</div>
            <div className="text-white/70">Calories Burned</div>
          </Card>

          <Card className="bg-white/5 border-white/10 p-6">
            <Award className="h-8 w-8 text-yellow-400 mb-4" />
            <div className="text-3xl text-white mb-1">{stats.achievements}</div>
            <div className="text-white/70">Achievements</div>
          </Card>

          <Card className="bg-white/5 border-white/10 p-6">
            <TrendingUp className="h-8 w-8 text-green-400 mb-4" />
            <div className="text-3xl text-white mb-1">{stats.currentStreak}</div>
            <div className="text-white/70">Day Streak</div>
          </Card>
        </div>

        <Tabs defaultValue="metrics" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="metrics" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-purple-300">
              Body Metrics
            </TabsTrigger>
            <TabsTrigger value="measurements" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-blue-300">
              Measurements
            </TabsTrigger>
            <TabsTrigger value="goals" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-green-300">
              Goals ({goals.length})
            </TabsTrigger>
            <TabsTrigger value="photos" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-orange-300">
              Progress Photos
            </TabsTrigger>
          </TabsList>

          {/* Body Metrics Tab */}
          <TabsContent value="metrics" className="space-y-6">
            {/* Current Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 border-blue-500/30 p-6">
                <div className="flex items-center justify-between mb-4">
                  <Scale className="h-8 w-8 text-blue-400" />
                  <span className="text-green-400">-{weightChange.toFixed(1)} lbs</span>
                </div>
                <div className="text-3xl text-white mb-1">{currentWeight} lbs</div>
                <div className="text-white/70">Current Weight</div>
                <Progress value={weightProgress} className="h-2 mt-4" />
                <div className="text-white/50 text-sm mt-2">{(100 - weightProgress).toFixed(0)}% to goal</div>
              </Card>

              <Card className="bg-gradient-to-br from-orange-600/20 to-orange-700/20 border-orange-500/30 p-6">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="h-8 w-8 text-orange-400" />
                  <TrendingUp className="h-5 w-5 text-green-400" />
                </div>
                <div className="text-3xl text-white mb-1">{bodyMetrics[0].bodyFat}%</div>
                <div className="text-white/70">Body Fat</div>
                <div className="text-white/50 text-sm mt-4">
                  {(bodyMetrics[bodyMetrics.length - 1].bodyFat! - bodyMetrics[0].bodyFat!).toFixed(1)}% decrease
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-green-600/20 to-green-700/20 border-green-500/30 p-6">
                <div className="flex items-center justify-between mb-4">
                  <Heart className="h-8 w-8 text-green-400" />
                  <TrendingUp className="h-5 w-5 text-green-400" />
                </div>
                <div className="text-3xl text-white mb-1">{bodyMetrics[0].muscle} lbs</div>
                <div className="text-white/70">Muscle Mass</div>
                <div className="text-white/50 text-sm mt-4">
                  +{(bodyMetrics[0].muscle! - bodyMetrics[bodyMetrics.length - 1].muscle!).toFixed(1)} lbs gained
                </div>
              </Card>
            </div>

            {/* History */}
            <Card className="bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl text-white">Weight History</h3>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Entry
                </Button>
              </div>

              <div className="space-y-3">
                {bodyMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex items-center gap-4">
                      <Calendar className="h-5 w-5 text-purple-400" />
                      <div>
                        <div className="text-white">{metric.date}</div>
                        <div className="text-white/50 text-sm">
                          {metric.bodyFat}% BF • {metric.muscle}lbs Muscle
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl text-white">{metric.weight} lbs</div>
                      {index < bodyMetrics.length - 1 && (
                        <div className={`text-sm ${
                          metric.weight < bodyMetrics[index + 1].weight 
                            ? 'text-green-400' 
                            : 'text-red-400'
                        }`}>
                          {metric.weight < bodyMetrics[index + 1].weight ? '↓' : '↑'} 
                          {Math.abs(metric.weight - bodyMetrics[index + 1].weight).toFixed(1)} lbs
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Measurements Tab */}
          <TabsContent value="measurements" className="space-y-6">
            <Card className="bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl text-white">Body Measurements</h3>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Measurement
                </Button>
              </div>

              <div className="space-y-6">
                {measurements.map((measurement, index) => (
                  <div key={index}>
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="h-5 w-5 text-purple-400" />
                      <h4 className="text-lg text-white">{measurement.date}</h4>
                    </div>
                    <div className="grid md:grid-cols-5 gap-4">
                      <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <Ruler className="h-5 w-5 text-blue-400 mb-2" />
                        <div className="text-2xl text-white">{measurement.chest}"</div>
                        <div className="text-white/50">Chest</div>
                      </div>
                      <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <Ruler className="h-5 w-5 text-purple-400 mb-2" />
                        <div className="text-2xl text-white">{measurement.waist}"</div>
                        <div className="text-white/50">Waist</div>
                      </div>
                      <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <Ruler className="h-5 w-5 text-green-400 mb-2" />
                        <div className="text-2xl text-white">{measurement.hips}"</div>
                        <div className="text-white/50">Hips</div>
                      </div>
                      <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <Ruler className="h-5 w-5 text-orange-400 mb-2" />
                        <div className="text-2xl text-white">{measurement.biceps}"</div>
                        <div className="text-white/50">Biceps</div>
                      </div>
                      <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <Ruler className="h-5 w-5 text-red-400 mb-2" />
                        <div className="text-2xl text-white">{measurement.thighs}"</div>
                        <div className="text-white/50">Thighs</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              {goals.map(goal => {
                const progress = (goal.current / goal.target) * 100;
                const isReversed = goal.unit === 'lbs' && goal.category === 'Weight Loss' || goal.unit === '%' && goal.category === 'Body Composition' || goal.unit === 'min';
                const actualProgress = isReversed ? 100 - progress : progress;

                return (
                  <Card key={goal.id} className="bg-white/5 border-white/10 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl text-white mb-1">{goal.title}</h3>
                        <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                          {goal.category}
                        </Badge>
                      </div>
                      <Target className="h-8 w-8 text-purple-400" />
                    </div>

                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-3xl text-white">{goal.current}</span>
                      <span className="text-white/50">/ {goal.target} {goal.unit}</span>
                    </div>

                    <Progress value={Math.min(actualProgress, 100)} className="h-3 mb-4" />

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/50">Deadline: {goal.deadline}</span>
                      <span className="text-white">{actualProgress.toFixed(0)}% Complete</span>
                    </div>
                  </Card>
                );
              })}
            </div>

            <Button className="w-full bg-white/5 border border-white/20 text-white hover:bg-white/10 h-16">
              <Plus className="h-5 w-5 mr-2" />
              Add New Goal
            </Button>
          </TabsContent>

          {/* Progress Photos Tab */}
          <TabsContent value="photos" className="space-y-6">
            <Card className="bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl text-white">Progress Photos</h3>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                  <Camera className="h-4 w-4 mr-2" />
                  Upload Photo
                </Button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { date: 'Nov 12, 2024', label: 'Current' },
                  { date: 'Oct 12, 2024', label: '1 Month' },
                  { date: 'Sep 12, 2024', label: '2 Months' },
                  { date: 'Aug 12, 2024', label: '3 Months' },
                  { date: 'Jul 12, 2024', label: '4 Months' },
                  { date: 'Jun 12, 2024', label: 'Start' },
                ].map((photo, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-[3/4] rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">
                      <Camera className="h-12 w-12 text-white/30" />
                    </div>
                    <div className="mt-3 text-center">
                      <div className="text-white">{photo.label}</div>
                      <div className="text-white/50 text-sm">{photo.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}