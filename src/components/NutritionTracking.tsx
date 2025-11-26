import { useState } from 'react';
import { ArrowLeft, Apple, TrendingUp, Target, Plus, Flame, Droplet, Drumstick, Wheat, Calendar, ChefHat, BookOpen, Camera, BarChart3, Award, Clock, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NutritionTrackingProps {
  onBack: () => void;
}

interface Meal {
  id: string;
  name: string;
  time: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  image?: string;
}

interface MealPlan {
  id: string;
  name: string;
  description: string;
  dailyCalories: number;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  image: string;
  meals: number;
}

export function NutritionTracking({ onBack }: NutritionTrackingProps) {
  const [selectedDate] = useState(new Date().toLocaleDateString());
  const [searchQuery, setSearchQuery] = useState('');

  const dailyGoals = {
    calories: 2200,
    protein: 165,
    carbs: 220,
    fats: 73
  };

  const consumed = {
    calories: 1650,
    protein: 125,
    carbs: 180,
    fats: 55
  };

  const todaysMeals: Meal[] = [
    {
      id: '1',
      name: 'Protein Oatmeal Bowl',
      time: '7:30 AM',
      calories: 450,
      protein: 35,
      carbs: 55,
      fats: 12,
      type: 'breakfast',
      image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYXRtZWFsJTIwYm93bHxlbnwxfHx8fDE3NjI5MTg2ODl8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '2',
      name: 'Grilled Chicken Salad',
      time: '12:30 PM',
      calories: 550,
      protein: 45,
      carbs: 40,
      fats: 22,
      type: 'lunch',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwc2FsYWR8ZW58MXx8fHwxNzYyOTE4Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '3',
      name: 'Greek Yogurt & Berries',
      time: '3:00 PM',
      calories: 250,
      protein: 20,
      carbs: 35,
      fats: 8,
      type: 'snack',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2d1cnQlMjBiZXJyaWVzfGVufDF8fHx8MTc2MjkxODY4OXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '4',
      name: 'Salmon & Sweet Potato',
      time: '6:30 PM',
      calories: 400,
      protein: 25,
      carbs: 50,
      fats: 13,
      type: 'dinner',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBkaW5uZXJ8ZW58MXx8fHwxNzYyOTE4Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const mealPlans: MealPlan[] = [
    {
      id: '1',
      name: 'High Protein Muscle Building',
      description: 'Designed for muscle gain with optimal protein distribution throughout the day',
      dailyCalories: 2800,
      duration: '4 weeks',
      difficulty: 'Medium',
      image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWVhbHxlbnwxfHx8fDE3NjI5MTg2ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      meals: 5
    },
    {
      id: '2',
      name: 'Lean & Clean Fat Loss',
      description: 'Balanced macros for sustainable fat loss while maintaining muscle mass',
      dailyCalories: 1800,
      duration: '6 weeks',
      difficulty: 'Easy',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZHxlbnwxfHx8fDE3NjI5MTg2ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      meals: 4
    },
    {
      id: '3',
      name: 'Athletic Performance',
      description: 'Fuel your workouts with optimized carb timing and recovery nutrition',
      dailyCalories: 3000,
      duration: '8 weeks',
      difficulty: 'Advanced',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWVhbHxlbnwxfHx8fDE3NjI5MTg2ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      meals: 6
    },
    {
      id: '4',
      name: 'Vegetarian Power',
      description: 'Plant-based nutrition for strength and endurance',
      dailyCalories: 2200,
      duration: '4 weeks',
      difficulty: 'Medium',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFyaWFuJTIwZm9vZHxlbnwxfHx8fDE3NjI5MTg2ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      meals: 5
    }
  ];

  const weeklyStats = {
    avgCalories: 2150,
    avgProtein: 158,
    daysOnTrack: 5,
    totalMeals: 21
  };

  const caloriesPercent = (consumed.calories / dailyGoals.calories) * 100;
  const proteinPercent = (consumed.protein / dailyGoals.protein) * 100;
  const carbsPercent = (consumed.carbs / dailyGoals.carbs) * 100;
  const fatsPercent = (consumed.fats / dailyGoals.fats) * 100;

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
          <h1 className="text-4xl text-white mb-2">Nutrition Tracking</h1>
          <p className="text-white/50">Track your meals and reach your nutrition goals</p>
        </div>

        {/* Daily Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-orange-600/20 to-orange-700/20 border-orange-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Flame className="h-8 w-8 text-orange-400" />
              <span className="text-white/70">{caloriesPercent.toFixed(0)}%</span>
            </div>
            <div className="text-3xl text-white mb-1">{consumed.calories}</div>
            <div className="text-white/70 mb-2">of {dailyGoals.calories} kcal</div>
            <Progress value={caloriesPercent} className="h-2" />
          </Card>

          <Card className="bg-gradient-to-br from-red-600/20 to-red-700/20 border-red-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Drumstick className="h-8 w-8 text-red-400" />
              <span className="text-white/70">{proteinPercent.toFixed(0)}%</span>
            </div>
            <div className="text-3xl text-white mb-1">{consumed.protein}g</div>
            <div className="text-white/70 mb-2">of {dailyGoals.protein}g protein</div>
            <Progress value={proteinPercent} className="h-2" />
          </Card>

          <Card className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 border-blue-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Wheat className="h-8 w-8 text-blue-400" />
              <span className="text-white/70">{carbsPercent.toFixed(0)}%</span>
            </div>
            <div className="text-3xl text-white mb-1">{consumed.carbs}g</div>
            <div className="text-white/70 mb-2">of {dailyGoals.carbs}g carbs</div>
            <Progress value={carbsPercent} className="h-2" />
          </Card>

          <Card className="bg-gradient-to-br from-yellow-600/20 to-yellow-700/20 border-yellow-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Droplet className="h-8 w-8 text-yellow-400" />
              <span className="text-white/70">{fatsPercent.toFixed(0)}%</span>
            </div>
            <div className="text-3xl text-white mb-1">{consumed.fats}g</div>
            <div className="text-white/70 mb-2">of {dailyGoals.fats}g fats</div>
            <Progress value={fatsPercent} className="h-2" />
          </Card>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="today" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-purple-300">
              Today's Meals
            </TabsTrigger>
            <TabsTrigger value="plans" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-blue-300">
              Meal Plans
            </TabsTrigger>
            <TabsTrigger value="recipes" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-green-300">
              Recipes
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-orange-300">
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Today's Meals Tab */}
          <TabsContent value="today" className="space-y-6">
            <Card className="bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-purple-400" />
                  <h2 className="text-xl text-white">{selectedDate}</h2>
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Meal
                </Button>
              </div>

              <div className="space-y-4">
                {todaysMeals.map(meal => (
                  <div key={meal.id} className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                    {meal.image && (
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback 
                          src={meal.image}
                          alt={meal.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg text-white">{meal.name}</h3>
                        <Badge className={
                          meal.type === 'breakfast' ? 'bg-orange-500/30 text-orange-200 border-orange-500/50' :
                          meal.type === 'lunch' ? 'bg-green-500/30 text-green-200 border-green-500/50' :
                          meal.type === 'dinner' ? 'bg-blue-500/30 text-blue-200 border-blue-500/50' :
                          'bg-purple-500/30 text-purple-200 border-purple-500/50'
                        }>
                          {meal.type}
                        </Badge>
                        <div className="flex items-center gap-1 text-white/50">
                          <Clock className="h-3 w-3" />
                          <span className="text-sm">{meal.time}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-white/50">Calories: </span>
                          <span className="text-white">{meal.calories}</span>
                        </div>
                        <div>
                          <span className="text-white/50">Protein: </span>
                          <span className="text-white">{meal.protein}g</span>
                        </div>
                        <div>
                          <span className="text-white/50">Carbs: </span>
                          <span className="text-white">{meal.carbs}g</span>
                        </div>
                        <div>
                          <span className="text-white/50">Fats: </span>
                          <span className="text-white">{meal.fats}g</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                      Edit
                    </Button>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <Button className="w-full bg-white/5 border border-white/20 text-white hover:bg-white/10">
                  <Camera className="h-4 w-4 mr-2" />
                  Scan Meal with Camera
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Meal Plans Tab */}
          <TabsContent value="plans" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {mealPlans.map(plan => (
                <Card key={plan.id} className="bg-white/5 border-white/10 p-0 overflow-hidden hover:bg-white/10 transition-all group">
                  <div className="relative h-48">
                    <ImageWithFallback 
                      src={plan.image}
                      alt={plan.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <Badge className={
                        plan.difficulty === 'Easy' ? 'bg-green-500/90 text-white border-0' :
                        plan.difficulty === 'Medium' ? 'bg-orange-500/90 text-white border-0' :
                        'bg-red-500/90 text-white border-0'
                      }>
                        {plan.difficulty}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl text-white mb-2">{plan.name}</h3>
                    <p className="text-white/70 mb-4">{plan.description}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div>
                        <div className="text-white/50 text-sm mb-1">Daily Calories</div>
                        <div className="text-white">{plan.dailyCalories}</div>
                      </div>
                      <div>
                        <div className="text-white/50 text-sm mb-1">Duration</div>
                        <div className="text-white">{plan.duration}</div>
                      </div>
                      <div>
                        <div className="text-white/50 text-sm mb-1">Meals/Day</div>
                        <div className="text-white">{plan.meals}</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                        Start Plan
                      </Button>
                      <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        Preview
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Recipes Tab */}
          <TabsContent value="recipes" className="space-y-6">
            <Card className="bg-white/5 border-white/10 p-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                  <Input 
                    placeholder="Search recipes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                  <BookOpen className="h-4 w-4 mr-2" />
                  My Recipes
                </Button>
              </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Card key={i} className="bg-white/5 border-white/10 p-4 hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <ChefHat className="h-5 w-5 text-purple-400" />
                    <h3 className="text-white">Recipe {i}</h3>
                  </div>
                  <p className="text-white/50 mb-3">Quick healthy recipe perfect for meal prep</p>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                      <Clock className="h-3 w-3 mr-1" />
                      30 min
                    </Badge>
                    <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      View
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="bg-white/5 border-white/10 p-6">
                <TrendingUp className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-white/70 mb-2">Avg Daily Calories</div>
                <div className="text-3xl text-white">{weeklyStats.avgCalories}</div>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <Drumstick className="h-8 w-8 text-red-400 mb-4" />
                <div className="text-white/70 mb-2">Avg Protein</div>
                <div className="text-3xl text-white">{weeklyStats.avgProtein}g</div>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <Award className="h-8 w-8 text-yellow-400 mb-4" />
                <div className="text-white/70 mb-2">Days On Track</div>
                <div className="text-3xl text-white">{weeklyStats.daysOnTrack}/7</div>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <Apple className="h-8 w-8 text-purple-400 mb-4" />
                <div className="text-white/70 mb-2">Total Meals</div>
                <div className="text-3xl text-white">{weeklyStats.totalMeals}</div>
              </Card>
            </div>

            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-xl text-white mb-4">Weekly Nutrition Trends</h3>
              <div className="h-64 flex items-center justify-center text-white/50">
                <BarChart3 className="h-16 w-16 mb-2" />
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}