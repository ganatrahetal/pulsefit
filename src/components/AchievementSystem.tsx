import { ArrowLeft, Trophy, Award, Target, Flame, Zap, Star, TrendingUp, Users, Calendar, Dumbbell, Lock, Crown, Medal } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';

interface AchievementSystemProps {
  onBack: () => void;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  progress: number;
  total: number;
  unlocked: boolean;
  unlockedDate?: string;
  points: number;
  category: string;
}

interface Challenge {
  id: string;
  name: string;
  description: string;
  reward: string;
  progress: number;
  total: number;
  endsIn: string;
  participants: number;
  category: string;
}

export function AchievementSystem({ onBack }: AchievementSystemProps) {
  const achievements: Achievement[] = [
    {
      id: '1',
      name: 'Early Bird',
      description: 'Check in before 6 AM for 7 consecutive days',
      icon: Flame,
      rarity: 'rare',
      progress: 5,
      total: 7,
      unlocked: false,
      points: 50,
      category: 'Attendance'
    },
    {
      id: '2',
      name: 'Century Club',
      description: 'Complete 100 workouts',
      icon: Trophy,
      rarity: 'epic',
      progress: 87,
      total: 100,
      unlocked: false,
      points: 100,
      category: 'Workouts'
    },
    {
      id: '3',
      name: 'Perfect Week',
      description: 'Complete all scheduled workouts for a week',
      icon: Star,
      rarity: 'common',
      progress: 7,
      total: 7,
      unlocked: true,
      unlockedDate: '2 days ago',
      points: 25,
      category: 'Consistency'
    },
    {
      id: '4',
      name: 'Iron Warrior',
      description: 'Lift 1,000,000 lbs total volume',
      icon: Dumbbell,
      rarity: 'legendary',
      progress: 678450,
      total: 1000000,
      unlocked: false,
      points: 500,
      category: 'Strength'
    },
    {
      id: '5',
      name: 'Class Enthusiast',
      description: 'Attend 50 fitness classes',
      icon: Users,
      rarity: 'rare',
      progress: 42,
      total: 50,
      unlocked: false,
      points: 75,
      category: 'Classes'
    },
    {
      id: '6',
      name: '30 Day Streak',
      description: 'Check in for 30 consecutive days',
      icon: Calendar,
      rarity: 'epic',
      progress: 30,
      total: 30,
      unlocked: true,
      unlockedDate: '1 week ago',
      points: 150,
      category: 'Attendance'
    },
    {
      id: '7',
      name: 'Nutrition Master',
      description: 'Log meals for 30 consecutive days',
      icon: Target,
      rarity: 'rare',
      progress: 18,
      total: 30,
      unlocked: false,
      points: 60,
      category: 'Nutrition'
    },
    {
      id: '8',
      name: 'PR Champion',
      description: 'Set 10 personal records',
      icon: TrendingUp,
      rarity: 'epic',
      progress: 7,
      total: 10,
      unlocked: false,
      points: 120,
      category: 'Strength'
    },
    {
      id: '9',
      name: 'Lightning Fast',
      description: 'Complete a workout in under 30 minutes',
      icon: Zap,
      rarity: 'common',
      progress: 1,
      total: 1,
      unlocked: true,
      unlockedDate: '3 days ago',
      points: 20,
      category: 'Workouts'
    },
    {
      id: '10',
      name: 'Social Butterfly',
      description: 'Work out with 10 different training partners',
      icon: Users,
      rarity: 'rare',
      progress: 6,
      total: 10,
      unlocked: false,
      points: 50,
      category: 'Social'
    },
    {
      id: '11',
      name: 'Legendary Status',
      description: 'Reach level 50',
      icon: Crown,
      rarity: 'legendary',
      progress: 32,
      total: 50,
      unlocked: false,
      points: 1000,
      category: 'Level'
    },
    {
      id: '12',
      name: 'Class Variety',
      description: 'Try 10 different class types',
      icon: Medal,
      rarity: 'rare',
      progress: 8,
      total: 10,
      unlocked: false,
      points: 65,
      category: 'Classes'
    }
  ];

  const challenges: Challenge[] = [
    {
      id: '1',
      name: 'November Intensity Challenge',
      description: 'Complete 20 high-intensity workouts this month',
      reward: '500 points + Exclusive Badge',
      progress: 12,
      total: 20,
      endsIn: '18 days',
      participants: 342,
      category: 'Monthly'
    },
    {
      id: '2',
      name: 'Thanksgiving Week Sprint',
      description: 'Workout 6 days this week before Thanksgiving',
      reward: '200 points + Free Personal Training Session',
      progress: 4,
      total: 6,
      endsIn: '3 days',
      participants: 156,
      category: 'Weekly'
    },
    {
      id: '3',
      name: 'Cardio King/Queen',
      description: 'Burn 5000 calories through cardio this month',
      reward: '300 points + Protein Shake Voucher',
      progress: 3200,
      total: 5000,
      endsIn: '18 days',
      participants: 289,
      category: 'Monthly'
    },
    {
      id: '4',
      name: 'Class Champion',
      description: 'Attend 15 group classes this month',
      reward: '250 points + Priority Class Booking',
      progress: 9,
      total: 15,
      endsIn: '18 days',
      participants: 201,
      category: 'Monthly'
    }
  ];

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);
  const totalPoints = unlockedAchievements.reduce((sum, a) => sum + a.points, 0);
  const currentLevel = Math.floor(totalPoints / 100) + 1;
  const pointsToNextLevel = (currentLevel * 100) - totalPoints;
  const levelProgress = ((totalPoints % 100) / 100) * 100;

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-500/30 text-gray-200 border-gray-500/50';
      case 'rare': return 'bg-blue-500/30 text-blue-200 border-blue-500/50';
      case 'epic': return 'bg-purple-500/30 text-purple-200 border-purple-500/50';
      case 'legendary': return 'bg-yellow-500/30 text-yellow-200 border-yellow-500/50';
      default: return 'bg-gray-500/30 text-gray-200 border-gray-500/50';
    }
  };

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
          <h1 className="text-4xl text-white mb-2">Achievements & Challenges</h1>
          <p className="text-white/50">Track your progress and unlock rewards</p>
        </div>

        {/* Level & Points Card */}
        <Card className="bg-gradient-to-r from-yellow-600/20 via-orange-600/20 to-yellow-600/20 border-yellow-500/30 p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                <Crown className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl text-white mb-1">Level {currentLevel}</h2>
                <p className="text-white/70">{totalPoints} Total Points</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/70 mb-1">Next Level</div>
              <div className="text-2xl text-white">{pointsToNextLevel} points</div>
            </div>
          </div>
          <Progress value={levelProgress} className="h-3 mb-2" />
          <div className="text-white/70 text-sm">{levelProgress.toFixed(0)}% to Level {currentLevel + 1}</div>
        </Card>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white/5 border-white/10 p-6">
            <Trophy className="h-8 w-8 text-yellow-400 mb-4" />
            <div className="text-3xl text-white mb-1">{unlockedAchievements.length}</div>
            <div className="text-white/70">Achievements Unlocked</div>
          </Card>

          <Card className="bg-white/5 border-white/10 p-6">
            <Target className="h-8 w-8 text-blue-400 mb-4" />
            <div className="text-3xl text-white mb-1">{lockedAchievements.length}</div>
            <div className="text-white/70">In Progress</div>
          </Card>

          <Card className="bg-white/5 border-white/10 p-6">
            <Flame className="h-8 w-8 text-orange-400 mb-4" />
            <div className="text-3xl text-white mb-1">{challenges.length}</div>
            <div className="text-white/70">Active Challenges</div>
          </Card>

          <Card className="bg-white/5 border-white/10 p-6">
            <Star className="h-8 w-8 text-purple-400 mb-4" />
            <div className="text-3xl text-white mb-1">{totalPoints}</div>
            <div className="text-white/70">Lifetime Points</div>
          </Card>
        </div>

        <Tabs defaultValue="achievements" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="achievements" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-purple-300">
              All Achievements
            </TabsTrigger>
            <TabsTrigger value="unlocked" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-green-300">
              Unlocked ({unlockedAchievements.length})
            </TabsTrigger>
            <TabsTrigger value="challenges" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-blue-300">
              Challenges ({challenges.length})
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-orange-300">
              Leaderboard
            </TabsTrigger>
          </TabsList>

          {/* All Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map(achievement => {
                const Icon = achievement.icon;
                const progressPercent = (achievement.progress / achievement.total) * 100;

                return (
                  <Card 
                    key={achievement.id}
                    className={`p-6 transition-all ${
                      achievement.unlocked 
                        ? 'bg-gradient-to-br from-green-600/20 to-green-700/20 border-green-500/30' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                        achievement.unlocked 
                          ? 'bg-gradient-to-br from-green-500 to-green-600' 
                          : 'bg-white/10'
                      }`}>
                        {achievement.unlocked ? (
                          <Icon className="h-8 w-8 text-white" />
                        ) : (
                          <Lock className="h-8 w-8 text-white/50" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg text-white">{achievement.name}</h3>
                          <Badge className={getRarityColor(achievement.rarity)}>
                            {achievement.rarity}
                          </Badge>
                        </div>
                        <p className="text-white/70 mb-3">{achievement.description}</p>
                        
                        {achievement.unlocked ? (
                          <div className="flex items-center justify-between">
                            <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                              ✓ Unlocked {achievement.unlockedDate}
                            </Badge>
                            <div className="text-yellow-400">+{achievement.points} pts</div>
                          </div>
                        ) : (
                          <>
                            <Progress value={progressPercent} className="h-2 mb-2" />
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-white/50">{achievement.progress} / {achievement.total}</span>
                              <span className="text-white/50">{achievement.points} points</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Unlocked Tab */}
          <TabsContent value="unlocked" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {unlockedAchievements.map(achievement => {
                const Icon = achievement.icon;

                return (
                  <Card 
                    key={achievement.id}
                    className="bg-gradient-to-br from-green-600/20 to-green-700/20 border-green-500/30 p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg text-white">{achievement.name}</h3>
                          <Badge className={getRarityColor(achievement.rarity)}>
                            {achievement.rarity}
                          </Badge>
                        </div>
                        <p className="text-white/70 mb-3">{achievement.description}</p>
                        <div className="flex items-center justify-between">
                          <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                            ✓ Unlocked {achievement.unlockedDate}
                          </Badge>
                          <div className="text-yellow-400">+{achievement.points} pts</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-4">
            {challenges.map(challenge => {
              const progressPercent = (challenge.progress / challenge.total) * 100;

              return (
                <Card key={challenge.id} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl text-white">{challenge.name}</h3>
                        <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                          {challenge.category}
                        </Badge>
                      </div>
                      <p className="text-white/70 mb-3">{challenge.description}</p>
                      <div className="flex items-center gap-6 text-white/70 mb-4">
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-yellow-400" />
                          <span>Reward: {challenge.reward}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-blue-400" />
                          <span>{challenge.participants} participants</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-green-400" />
                          <span>Ends in {challenge.endsIn}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Progress value={progressPercent} className="h-3 mb-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">{challenge.progress} / {challenge.total}</span>
                    <span className="text-white">{progressPercent.toFixed(0)}% Complete</span>
                  </div>
                </Card>
              );
            })}
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-4">
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-xl text-white mb-6">Top Members This Month</h3>
              <div className="space-y-4">
                {[
                  { rank: 1, name: 'Sarah M.', points: 3450, level: 35, badge: 'text-yellow-400' },
                  { rank: 2, name: 'Mike T.', points: 3210, level: 33, badge: 'text-gray-300' },
                  { rank: 3, name: 'Jessica L.', points: 2980, level: 30, badge: 'text-orange-400' },
                  { rank: 4, name: 'You', points: totalPoints, level: currentLevel, badge: 'text-purple-400' },
                  { rank: 5, name: 'David K.', points: 2150, level: 22, badge: '' },
                  { rank: 6, name: 'Emma W.', points: 1980, level: 20, badge: '' },
                ].map(member => (
                  <div 
                    key={member.rank}
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      member.name === 'You' 
                        ? 'bg-purple-600/20 border border-purple-500/30' 
                        : 'bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`text-2xl ${member.badge || 'text-white/50'} w-8`}>
                        {member.rank <= 3 ? <Trophy className="h-6 w-6" /> : `#${member.rank}`}
                      </div>
                      <div>
                        <div className="text-lg text-white">{member.name}</div>
                        <div className="text-white/50">Level {member.level}</div>
                      </div>
                    </div>
                    <div className="text-xl text-white">{member.points} pts</div>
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