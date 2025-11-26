import { Scan, Lock, CreditCard, Calendar, Dumbbell, TrendingUp, Clock, Flame, LogOut, QrCode, Award, Target, Apple, Trophy, Users, ChefHat, BarChart3, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MemberDashboardProps {
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

const mockMemberData = {
  name: 'Alex Rivera',
  membershipType: 'Premium Elite',
  memberSince: 'Jan 2024',
  points: 2480,
  checkIns: 42,
  streak: 12,
  walletBalance: 45.50,
  upcomingClasses: [
    { name: 'HIIT Training', time: 'Today, 6:00 PM', instructor: 'Sarah Kim', spotsLeft: 3 },
    { name: 'Yoga Flow', time: 'Tomorrow, 7:00 AM', instructor: 'Mike Chen', spotsLeft: 8 },
    { name: 'Spin Class', time: 'Tomorrow, 6:30 PM', instructor: 'Lisa Park', spotsLeft: 2 },
  ],
  recentActivity: [
    { type: 'check-in', text: 'Checked in at Main Gym', time: '2 hours ago' },
    { type: 'payment', text: 'Protein Shake - $6.50', time: '2 hours ago' },
    { type: 'class', text: 'Completed HIIT Training', time: 'Yesterday' },
  ],
  goals: {
    weeklyVisits: { current: 4, target: 5 },
    monthlyCalories: { current: 8500, target: 12000 },
  }
};

export function MemberDashboard({ onNavigate, onLogout }: MemberDashboardProps) {
  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl text-white mb-2">
              PULSE<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">FIT</span>
            </h1>
            <p className="text-white/50">Member Dashboard</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => onNavigate('profile')}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all"
            >
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
            <Button 
              variant="outline" 
              onClick={onLogout}
              className="border-white/20 text-[rgb(89,22,139)] hover:bg-white/10"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Profile Card with Hero Image */}
        <Card className="relative overflow-hidden bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-white/10 backdrop-blur-sm p-0 mb-8">
          <div className="absolute inset-0 opacity-20">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1761971975769-97e598bf526b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjI5MDU4OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Gym background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <Avatar className="h-20 w-20 border-2 border-white/20">
                  <AvatarFallback className="bg-gradient-to-br from-purple-600 to-blue-600 text-white text-2xl">
                    AR
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl text-white mb-1">{mockMemberData.name}</h2>
                  <div className="flex items-center gap-3 text-white/70 mb-3">
                    <span>{mockMemberData.membershipType}</span>
                    <span>•</span>
                    <span>Member since {mockMemberData.memberSince}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                      <Flame className="h-5 w-5 text-orange-400" />
                      <span className="text-white">{mockMemberData.streak} day streak</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                      <Award className="h-5 w-5 text-yellow-400" />
                      <span className="text-white">{mockMemberData.points} points</span>
                    </div>
                  </div>
                </div>
              </div>
              <Button 
                onClick={() => onNavigate('checkin')}
                size="lg"
                className="bg-white text-purple-900 hover:bg-white/90 shadow-lg"
              >
                <QrCode className="h-5 w-5 mr-2" />
                My QR Code
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Actions - Enhanced */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card 
            onClick={() => onNavigate('checkin')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-purple-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Scan className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-white mb-1">Check In</h3>
              <p className="text-white/50">Scan to enter</p>
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('lockers')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-blue-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Lock className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-white mb-1">Lockers</h3>
              <p className="text-white/50">Manage access</p>
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('payment')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-pink-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <CreditCard className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-white mb-1">Wallet</h3>
              <p className="text-white/50">${mockMemberData.walletBalance}</p>
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('classes')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 to-green-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Calendar className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="text-white mb-1">Classes</h3>
              <p className="text-white/50">Book now</p>
            </div>
          </Card>
        </div>

        {/* Additional Features Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card 
            onClick={() => onNavigate('training')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-orange-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6 text-orange-400" />
              </div>
              <h3 className="text-white mb-1">Personal Training</h3>
              <p className="text-white/50">Book sessions</p>
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('nutrition')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-red-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Apple className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-white mb-1">Nutrition</h3>
              <p className="text-white/50">Track meals</p>
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('workouts')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/20 to-cyan-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BarChart3 className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-white mb-1">Workouts</h3>
              <p className="text-white/50">Track progress</p>
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('achievements')}
            className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 p-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Trophy className="h-6 w-6 text-yellow-400" />
              </div>
              <h3 className="text-white mb-1">Achievements</h3>
              <p className="text-white/50">View rewards</p>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-6">
            {/* Goals Progress - Enhanced */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Target className="h-6 w-6 text-purple-400" />
                  <h3 className="text-xl text-white">This Week's Goals</h3>
                </div>
                <span className="text-white/50">4/7 days</span>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/70">Gym Visits</span>
                    <span className="text-white">{mockMemberData.goals.weeklyVisits.current}/{mockMemberData.goals.weeklyVisits.target}</span>
                  </div>
                  <Progress 
                    value={(mockMemberData.goals.weeklyVisits.current / mockMemberData.goals.weeklyVisits.target) * 100} 
                    className="h-3 bg-white/10"
                  />
                  <p className="text-white/50 mt-2">1 more visit to reach your goal!</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/70">Calories Burned</span>
                    <span className="text-white">{mockMemberData.goals.monthlyCalories.current.toLocaleString()}/{mockMemberData.goals.monthlyCalories.target.toLocaleString()}</span>
                  </div>
                  <Progress 
                    value={(mockMemberData.goals.monthlyCalories.current / mockMemberData.goals.monthlyCalories.target) * 100} 
                    className="h-3 bg-white/10"
                  />
                  <p className="text-white/50 mt-2">Great progress! Keep it up!</p>
                </div>
              </div>
            </Card>

            {/* Upcoming Classes - Enhanced with Images */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl text-white">Upcoming Classes</h3>
                <Button 
                  onClick={() => onNavigate('classes')}
                  variant="ghost" 
                  className="text-purple-400 hover:text-purple-300 hover:bg-white/5"
                >
                  View All
                </Button>
              </div>
              
              <div className="space-y-4">
                {mockMemberData.upcomingClasses.map((cls, index) => (
                  <div key={index} className="relative overflow-hidden rounded-xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-all group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-purple-500 to-blue-500">
                        <div className="w-full h-full flex items-center justify-center">
                          <Dumbbell className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">{cls.name}</h4>
                        <div className="flex items-center gap-3 text-white/50">
                          <Clock className="h-4 w-4" />
                          <span>{cls.time}</span>
                          <span>•</span>
                          <span>{cls.instructor}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                          <span className="text-purple-300">{cls.spotsLeft} spots left</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-6">Recent Activity</h3>
              
              <div className="space-y-4">
                {mockMemberData.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      {activity.type === 'check-in' && <Scan className="h-4 w-4 text-purple-400" />}
                      {activity.type === 'payment' && <CreditCard className="h-4 w-4 text-pink-400" />}
                      {activity.type === 'class' && <Dumbbell className="h-4 w-4 text-green-400" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-white/90">{activity.text}</p>
                      <p className="text-white/40">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Stats - Enhanced */}
            <Card className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 to-blue-600/10 border-white/10 backdrop-blur-sm p-6">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
              <h3 className="text-xl text-white mb-6 relative z-10">This Month</h3>
              
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-white/70">Total Check-ins</span>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <span className="text-2xl text-white">{mockMemberData.checkIns}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-white/70">Longest Streak</span>
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-orange-400" />
                    <span className="text-2xl text-white">{mockMemberData.streak}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-white/70">Reward Points</span>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-yellow-400" />
                    <span className="text-2xl text-white">{mockMemberData.points}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}