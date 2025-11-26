import { useState } from 'react';
import { LogOut, Users, TrendingUp, DollarSign, Activity, Calendar, Lock, CreditCard, AlertCircle, CheckCircle, Clock, Settings, UserPlus, Trash2, Edit, Search, Filter, Download, Mail, Phone, MapPin, BarChart3, PieChart, Zap, Target, Award, Dumbbell, ShoppingBag, Bell, Video, Shield, Wifi, Thermometer, Droplets, Lightbulb, Package } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AdminDashboardProps {
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month' | 'year'>('today');
  const [searchTerm, setSearchTerm] = useState('');

  const stats = {
    today: {
      checkIns: 487,
      activeMembers: 342,
      revenue: 2845,
      occupancy: 68,
      newMembers: 12,
      classAttendance: 156,
    },
    week: {
      checkIns: 3241,
      activeMembers: 1876,
      revenue: 18420,
      occupancy: 72,
      newMembers: 58,
      classAttendance: 892,
    },
    month: {
      checkIns: 12847,
      activeMembers: 4521,
      revenue: 67850,
      occupancy: 71,
      newMembers: 284,
      classAttendance: 3764,
    },
    year: {
      checkIns: 156478,
      activeMembers: 10284,
      revenue: 824500,
      occupancy: 69,
      newMembers: 2847,
      classAttendance: 42156,
    }
  };

  const currentStats = stats[selectedPeriod];

  // Revenue trend data
  const revenueData = [
    { month: 'Jan', revenue: 68400, members: 9420, classes: 3250 },
    { month: 'Feb', revenue: 72100, members: 9680, classes: 3420 },
    { month: 'Mar', revenue: 75800, members: 9890, classes: 3680 },
    { month: 'Apr', revenue: 78200, members: 10050, classes: 3840 },
    { month: 'May', revenue: 81500, members: 10180, classes: 4020 },
    { month: 'Jun', revenue: 79800, members: 10120, classes: 3920 },
    { month: 'Jul', revenue: 83200, members: 10240, classes: 4180 },
    { month: 'Aug', revenue: 86500, members: 10350, classes: 4320 },
    { month: 'Sep', revenue: 84300, members: 10280, classes: 4150 },
    { month: 'Oct', revenue: 88700, members: 10420, classes: 4480 },
    { month: 'Nov', revenue: 91200, members: 10540, classes: 4620 },
    { month: 'Dec', revenue: 94800, members: 10680, classes: 4850 }
  ];

  // Check-in patterns by hour
  const checkInPatterns = [
    { hour: '5 AM', checkIns: 45 },
    { hour: '6 AM', checkIns: 128 },
    { hour: '7 AM', checkIns: 186 },
    { hour: '8 AM', checkIns: 142 },
    { hour: '9 AM', checkIns: 98 },
    { hour: '10 AM', checkIns: 76 },
    { hour: '11 AM', checkIns: 64 },
    { hour: '12 PM', checkIns: 112 },
    { hour: '1 PM', checkIns: 89 },
    { hour: '2 PM', checkIns: 71 },
    { hour: '3 PM', checkIns: 83 },
    { hour: '4 PM', checkIns: 124 },
    { hour: '5 PM', checkIns: 198 },
    { hour: '6 PM', checkIns: 246 },
    { hour: '7 PM', checkIns: 218 },
    { hour: '8 PM', checkIns: 156 },
    { hour: '9 PM', checkIns: 87 }
  ];

  // Membership distribution
  const membershipTypes = [
    { name: 'Premium', value: 4280, color: '#a855f7' },
    { name: 'Standard', value: 3640, color: '#3b82f6' },
    { name: 'Basic', value: 1890, color: '#10b981' },
    { name: 'Day Pass', value: 474, color: '#f59e0b' }
  ];

  // Revenue by category
  const revenueByCategory = [
    { category: 'Memberships', amount: 68500, percentage: 83 },
    { category: 'Personal Training', amount: 8400, percentage: 10 },
    { category: 'Classes', amount: 3200, percentage: 4 },
    { category: 'Retail & Food', amount: 2450, percentage: 3 }
  ];

  const recentCheckIns = [
    { id: 1, name: 'Alex Rivera', time: '2 min ago', method: 'QR Code', status: 'success', image: 'https://images.unsplash.com/photo-1662549905044-e3f71c293989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwc3RhZmYlMjB0ZWFtfGVufDF8fHx8MTc2MjkyMTc2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', memberType: 'Premium' },
    { id: 2, name: 'Sarah Johnson', time: '5 min ago', method: 'Facial Recognition', status: 'success', memberType: 'Standard' },
    { id: 3, name: 'Mike Chen', time: '8 min ago', method: 'QR Code', status: 'success', memberType: 'Premium' },
    { id: 4, name: 'Emma Davis', time: '12 min ago', method: 'Card', status: 'success', memberType: 'Basic' },
    { id: 5, name: 'James Wilson', time: '15 min ago', method: 'QR Code', status: 'success', memberType: 'Standard' },
    { id: 6, name: 'Lisa Park', time: '18 min ago', method: 'Facial Recognition', status: 'success', memberType: 'Premium' },
    { id: 7, name: 'David Kim', time: '22 min ago', method: 'QR Code', status: 'success', memberType: 'Standard' },
    { id: 8, name: 'Maria Garcia', time: '25 min ago', method: 'Card', status: 'success', memberType: 'Basic' }
  ];

  const allMembers = [
    { id: 1, name: 'Alex Rivera', email: 'alex.rivera@email.com', phone: '+1 (555) 123-4567', memberType: 'Premium', status: 'Active', joinDate: 'Jan 2024', lastCheckIn: '2 min ago', visits: 124 },
    { id: 2, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 (555) 234-5678', memberType: 'Standard', status: 'Active', joinDate: 'Feb 2024', lastCheckIn: '5 min ago', visits: 98 },
    { id: 3, name: 'Mike Chen', email: 'mchen@email.com', phone: '+1 (555) 345-6789', memberType: 'Premium', status: 'Active', joinDate: 'Dec 2023', lastCheckIn: '8 min ago', visits: 156 },
    { id: 4, name: 'Emma Davis', email: 'emma.d@email.com', phone: '+1 (555) 456-7890', memberType: 'Basic', status: 'Active', joinDate: 'Mar 2024', lastCheckIn: '12 min ago', visits: 67 },
    { id: 5, name: 'James Wilson', email: 'jwilson@email.com', phone: '+1 (555) 567-8901', memberType: 'Standard', status: 'Active', joinDate: 'Jan 2024', lastCheckIn: '15 min ago', visits: 112 },
    { id: 6, name: 'Lisa Park', email: 'lpark@email.com', phone: '+1 (555) 678-9012', memberType: 'Premium', status: 'Active', joinDate: 'Nov 2023', lastCheckIn: '18 min ago', visits: 187 },
    { id: 7, name: 'David Kim', email: 'dkim@email.com', phone: '+1 (555) 789-0123', memberType: 'Standard', status: 'Pending', joinDate: 'Oct 2024', lastCheckIn: '22 min ago', visits: 45 },
    { id: 8, name: 'Maria Garcia', email: 'mgarcia@email.com', phone: '+1 (555) 890-1234', memberType: 'Basic', status: 'Active', joinDate: 'Sep 2024', lastCheckIn: '25 min ago', visits: 34 }
  ];

  const staffMembers = [
    { id: 1, name: 'Sarah Kim', role: 'Head Trainer', specialization: 'HIIT & Strength', status: 'On Duty', schedule: 'Mon-Fri, 6AM-2PM', clients: 28, rating: 4.9 },
    { id: 2, name: 'Mike Chen', role: 'Yoga Instructor', specialization: 'Yoga & Meditation', status: 'On Duty', schedule: 'Tue-Sat, 8AM-4PM', clients: 35, rating: 4.8 },
    { id: 3, name: 'Lisa Park', role: 'Spin Instructor', specialization: 'Cycling & Cardio', status: 'Off Duty', schedule: 'Mon-Fri, 4PM-9PM', clients: 42, rating: 4.9 },
    { id: 4, name: 'John Martinez', role: 'Personal Trainer', specialization: 'Bodybuilding', status: 'On Duty', schedule: 'Wed-Sun, 7AM-3PM', clients: 24, rating: 4.7 },
    { id: 5, name: 'Emily Taylor', role: 'Nutritionist', specialization: 'Diet Planning', status: 'On Duty', schedule: 'Mon-Fri, 9AM-5PM', clients: 31, rating: 4.8 },
    { id: 6, name: 'Chris Anderson', role: 'Front Desk', specialization: 'Customer Service', status: 'On Duty', schedule: 'Mon-Fri, 6AM-2PM', clients: 0, rating: 4.6 }
  ];

  const lockerStatus = {
    available: 142,
    occupied: 89,
    reserved: 23,
    maintenance: 8,
  };

  const recentTransactions = [
    { id: 1, member: 'Alex Rivera', item: 'Protein Shake', amount: 6.50, time: '10 min ago', type: 'Food' },
    { id: 2, member: 'Sarah Johnson', item: 'Wallet Top-up', amount: 50.00, time: '25 min ago', type: 'Top-up' },
    { id: 3, member: 'Mike Chen', item: 'Sports Drink', amount: 3.99, time: '35 min ago', type: 'Beverage' },
    { id: 4, member: 'Emma Davis', item: 'Energy Bar', amount: 4.50, time: '42 min ago', type: 'Food' },
    { id: 5, member: 'James Wilson', item: 'Gym Merchandise', amount: 29.99, time: '1 hour ago', type: 'Retail' },
    { id: 6, member: 'Lisa Park', item: 'Personal Training Session', amount: 75.00, time: '1 hour ago', type: 'Service' },
    { id: 7, member: 'David Kim', item: 'Smoothie Bowl', amount: 8.50, time: '2 hours ago', type: 'Food' },
    { id: 8, member: 'Maria Garcia', item: 'BCAA Drink', amount: 4.99, time: '2 hours ago', type: 'Supplement' }
  ];

  const alerts = [
    { id: 1, type: 'warning', message: 'Locker #45 requires maintenance', time: '30 min ago', priority: 'Medium' },
    { id: 2, type: 'info', message: 'Peak hours starting soon - 6 PM rush expected', time: '1 hour ago', priority: 'Low' },
    { id: 3, type: 'success', message: 'All payment systems operational', time: '2 hours ago', priority: 'Low' },
    { id: 4, type: 'warning', message: 'Treadmill #12 reported issue', time: '3 hours ago', priority: 'High' },
    { id: 5, type: 'info', message: 'Monthly revenue target 95% achieved', time: '4 hours ago', priority: 'Low' }
  ];

  const upcomingClasses = [
    { id: 1, name: 'HIIT Training', time: '6:00 PM', instructor: 'Sarah Kim', booked: 17, capacity: 20, duration: '45 min', room: 'Studio A' },
    { id: 2, name: 'Yoga Flow', time: '6:30 PM', instructor: 'Mike Chen', booked: 22, capacity: 25, duration: '60 min', room: 'Studio B' },
    { id: 3, name: 'Spin Class', time: '7:00 PM', instructor: 'Lisa Park', booked: 28, capacity: 30, duration: '45 min', room: 'Cycling Studio' },
    { id: 4, name: 'Strength Training', time: '7:30 PM', instructor: 'John Martinez', booked: 12, capacity: 15, duration: '60 min', room: 'Strength Zone' },
    { id: 5, name: 'Pilates', time: '8:00 PM', instructor: 'Emily Taylor', booked: 14, capacity: 20, duration: '50 min', room: 'Studio A' }
  ];

  const equipmentStatus = [
    { id: 1, name: 'Treadmills', total: 24, available: 18, inUse: 5, maintenance: 1, utilization: 21 },
    { id: 2, name: 'Ellipticals', total: 12, available: 8, inUse: 4, maintenance: 0, utilization: 33 },
    { id: 3, name: 'Bikes', total: 30, available: 22, inUse: 8, maintenance: 0, utilization: 27 },
    { id: 4, name: 'Rowing Machines', total: 8, available: 5, inUse: 3, maintenance: 0, utilization: 38 },
    { id: 5, name: 'Weight Benches', total: 16, available: 10, inUse: 6, maintenance: 0, utilization: 38 },
    { id: 6, name: 'Cable Machines', total: 10, available: 6, inUse: 4, maintenance: 0, utilization: 40 }
  ];

  const facilityMetrics = {
    temperature: 72,
    humidity: 45,
    airQuality: 'Excellent',
    wifiConnected: 124,
    camerasFunctional: 45,
    lightsOn: 142,
    emergencyExits: 'Clear'
  };

  const filteredMembers = allMembers.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getMemberTypeColor = (type: string) => {
    switch (type) {
      case 'Premium': return 'bg-purple-500/30 text-purple-200 border-purple-500/50';
      case 'Standard': return 'bg-blue-500/30 text-blue-200 border-blue-500/50';
      case 'Basic': return 'bg-green-500/30 text-green-200 border-green-500/50';
      default: return 'bg-orange-500/30 text-orange-200 border-orange-500/50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500/30 text-green-200 border-green-500/50';
      case 'Pending': return 'bg-orange-500/30 text-orange-200 border-orange-500/50';
      case 'Inactive': return 'bg-red-500/30 text-red-200 border-red-500/50';
      default: return 'bg-gray-500/30 text-gray-200 border-gray-500/50';
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-[1920px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl text-white mb-2">
              PULSE<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">FIT</span> Admin
            </h1>
            <p className="text-white/50">Comprehensive Facility Management Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <Button
                onClick={() => setSelectedPeriod('today')}
                variant={selectedPeriod === 'today' ? 'default' : 'outline'}
                className={selectedPeriod === 'today' 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all' 
                  : 'border-white/20 text-[rgb(89,22,139)] hover:bg-white/10'
                }
              >
                Today
              </Button>
              <Button
                onClick={() => setSelectedPeriod('week')}
                variant={selectedPeriod === 'week' ? 'default' : 'outline'}
                className={selectedPeriod === 'week' 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all' 
                  : 'border-white/20 text-[rgb(89,22,139)] hover:bg-white/10'
                }
              >
                Week
              </Button>
              <Button
                onClick={() => setSelectedPeriod('month')}
                variant={selectedPeriod === 'month' ? 'default' : 'outline'}
                className={selectedPeriod === 'month' 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all' 
                  : 'border-white/20 text-[rgb(89,22,139)] hover:bg-white/10'
                }
              >
                Month
              </Button>
              <Button
                onClick={() => setSelectedPeriod('year')}
                variant={selectedPeriod === 'year' ? 'default' : 'outline'}
                className={selectedPeriod === 'year' 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all' 
                  : 'border-white/20 text-[rgb(89,22,139)] hover:bg-white/10'
                }
              >
                Year
              </Button>
            </div>
            <Button variant="outline" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all">
              <Download className="h-4 w-4 mr-2" />
              Export Report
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

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-purple-600/20 to-purple-700/20 border-purple-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Users className="h-8 w-8 text-purple-400" />
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <div className="text-3xl text-white mb-1">{currentStats.checkIns.toLocaleString()}</div>
            <div className="text-white/70">Check-ins</div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 border-blue-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Activity className="h-8 w-8 text-blue-400" />
              <Badge className="bg-green-500/30 text-green-200 border-green-500/50 text-xs">
                Active
              </Badge>
            </div>
            <div className="text-3xl text-white mb-1">{currentStats.activeMembers.toLocaleString()}</div>
            <div className="text-white/70">Active Members</div>
          </Card>

          <Card className="bg-gradient-to-br from-green-600/20 to-green-700/20 border-green-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="h-8 w-8 text-green-400" />
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <div className="text-3xl text-white mb-1">${currentStats.revenue.toLocaleString()}</div>
            <div className="text-white/70">Revenue</div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-600/20 to-orange-700/20 border-orange-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Target className="h-8 w-8 text-orange-400" />
              <span className="text-white/70">{currentStats.occupancy}%</span>
            </div>
            <div className="text-3xl text-white mb-1">{currentStats.occupancy}%</div>
            <div className="text-white/70">Occupancy</div>
            <Progress value={currentStats.occupancy} className="h-2 mt-2" />
          </Card>

          <Card className="bg-gradient-to-br from-pink-600/20 to-pink-700/20 border-pink-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <UserPlus className="h-8 w-8 text-pink-400" />
              <Badge className="bg-pink-500/30 text-pink-200 border-pink-500/50 text-xs">
                New
              </Badge>
            </div>
            <div className="text-3xl text-white mb-1">{currentStats.newMembers}</div>
            <div className="text-white/70">New Members</div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-600/20 to-yellow-700/20 border-yellow-500/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8 text-yellow-400" />
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <div className="text-3xl text-white mb-1">{currentStats.classAttendance}</div>
            <div className="text-white/70">Class Attendance</div>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="analytics" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-purple-300">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="members" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-blue-300">
              <Users className="h-4 w-4 mr-2" />
              Members
            </TabsTrigger>
            <TabsTrigger value="staff" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-green-300">
              <Shield className="h-4 w-4 mr-2" />
              Staff
            </TabsTrigger>
            <TabsTrigger value="classes" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-orange-300">
              <Calendar className="h-4 w-4 mr-2" />
              Classes
            </TabsTrigger>
            <TabsTrigger value="facility" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-pink-300">
              <Settings className="h-4 w-4 mr-2" />
              Facility
            </TabsTrigger>
            <TabsTrigger value="finance" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-yellow-300">
              <DollarSign className="h-4 w-4 mr-2" />
              Finance
            </TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Revenue Trend Chart */}
              <Card className="lg:col-span-2 bg-white/5 border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Revenue & Growth Trends</h3>
                  <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                    +12.4% vs last year
                  </Badge>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorMembers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                      <YAxis stroke="rgba(255,255,255,0.5)" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0,0,0,0.9)', 
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        name="Revenue ($)"
                        stroke="#a855f7" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorRevenue)" 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="members" 
                        name="Total Members"
                        stroke="#3b82f6" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorMembers)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Membership Distribution */}
              <Card className="bg-white/5 border-white/10 p-6">
                <h3 className="text-xl text-white mb-6">Membership Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={membershipTypes}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {membershipTypes.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0,0,0,0.9)', 
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '8px'
                        }}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 mt-4">
                  {membershipTypes.map((type) => (
                    <div key={type.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                        <span className="text-white/70">{type.name}</span>
                      </div>
                      <span className="text-white">{type.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Check-in Patterns */}
              <Card className="lg:col-span-3 bg-white/5 border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Check-in Patterns by Hour</h3>
                  <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                    Peak: 6 PM (246 check-ins)
                  </Badge>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={checkInPatterns}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="hour" stroke="rgba(255,255,255,0.5)" />
                      <YAxis stroke="rgba(255,255,255,0.5)" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0,0,0,0.9)', 
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="checkIns" name="Check-ins" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Recent Check-ins */}
              <Card className="lg:col-span-2 bg-white/5 border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Real-time Check-ins</h3>
                  <Badge className="bg-green-500/30 text-green-200 border-green-500/50 animate-pulse">
                    Live
                  </Badge>
                </div>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {recentCheckIns.map((checkIn) => (
                    <div
                      key={checkIn.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                          <span className="text-white">
                            {checkIn.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-white">{checkIn.name}</p>
                            <Badge className={getMemberTypeColor(checkIn.memberType)}>
                              {checkIn.memberType}
                            </Badge>
                          </div>
                          <p className="text-white/50">{checkIn.time} • {checkIn.method}</p>
                        </div>
                      </div>
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Alerts & System Status */}
              <Card className="bg-white/5 border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">System Alerts</h3>
                  <Bell className="h-5 w-5 text-orange-400" />
                </div>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="p-4 rounded-lg bg-white/5 border border-white/10"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className={`h-5 w-5 flex-shrink-0 ${
                          alert.type === 'warning' ? 'text-orange-400' :
                          alert.type === 'info' ? 'text-blue-400' :
                          'text-green-400'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-white">{alert.message}</p>
                            <Badge className={
                              alert.priority === 'High' ? 'bg-red-500/30 text-red-200 border-red-500/50' :
                              alert.priority === 'Medium' ? 'bg-orange-500/30 text-orange-200 border-orange-500/50' :
                              'bg-blue-500/30 text-blue-200 border-blue-500/50'
                            }>
                              {alert.priority}
                            </Badge>
                          </div>
                          <p className="text-white/50">{alert.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Members Management Tab */}
          <TabsContent value="members" className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                <Input
                  type="text"
                  placeholder="Search members by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-white/40"
                />
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                <UserPlus className="h-4 w-4 mr-2" />
                Add Member
              </Button>
              <Button variant="outline" className="border-white/20 text-[rgb(89,22,139)] hover:bg-white/10">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>

            <Card className="bg-white/5 border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 text-white/70">Member</th>
                      <th className="text-left p-4 text-white/70">Contact</th>
                      <th className="text-left p-4 text-white/70">Type</th>
                      <th className="text-left p-4 text-white/70">Status</th>
                      <th className="text-left p-4 text-white/70">Join Date</th>
                      <th className="text-left p-4 text-white/70">Last Check-in</th>
                      <th className="text-left p-4 text-white/70">Visits</th>
                      <th className="text-left p-4 text-white/70">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map((member) => (
                      <tr key={member.id} className="border-b border-white/10 hover:bg-white/5 transition-all">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                              <span className="text-white text-sm">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <p className="text-white">{member.name}</p>
                              <p className="text-white/50 text-sm">ID: #{member.id.toString().padStart(4, '0')}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-white/70">
                              <Mail className="h-3 w-3" />
                              <span className="text-sm">{member.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-white/70">
                              <Phone className="h-3 w-3" />
                              <span className="text-sm">{member.phone}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge className={getMemberTypeColor(member.memberType)}>
                            {member.memberType}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge className={getStatusColor(member.status)}>
                            {member.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-white/70">{member.joinDate}</td>
                        <td className="p-4 text-white/70">{member.lastCheckIn}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Activity className="h-4 w-4 text-purple-400" />
                            <span className="text-white">{member.visits}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" className="border-white/20 text-[rgb(230,121,0)] hover:bg-white/10">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="border-white/20 text-[rgb(0,123,163)] hover:bg-white/10 font-normal">
                              <Mail className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="border-white/20 text-red-400 hover:bg-red-500/10">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Member Statistics */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-purple-600/10 to-purple-700/10 border-purple-500/30 p-6">
                <Users className="h-8 w-8 text-purple-400 mb-4" />
                <div className="text-3xl text-white mb-1">10,284</div>
                <div className="text-white/70">Total Members</div>
                <Badge className="mt-2 bg-green-500/30 text-green-200 border-green-500/50">
                  +284 this month
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-blue-600/10 to-blue-700/10 border-blue-500/30 p-6">
                <Activity className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-3xl text-white mb-1">87%</div>
                <div className="text-white/70">Active Rate</div>
                <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: '87%' }} />
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-green-600/10 to-green-700/10 border-green-500/30 p-6">
                <Target className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-3xl text-white mb-1">12.4</div>
                <div className="text-white/70">Avg Visits/Month</div>
                <Badge className="mt-2 bg-green-500/30 text-green-200 border-green-500/50">
                  +1.2 vs last month
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-orange-600/10 to-orange-700/10 border-orange-500/30 p-6">
                <Award className="h-8 w-8 text-orange-400 mb-4" />
                <div className="text-3xl text-white mb-1">94%</div>
                <div className="text-white/70">Retention Rate</div>
                <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: '94%' }} />
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Staff Management Tab */}
          <TabsContent value="staff" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-white">Staff & Trainers</h3>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                <UserPlus className="h-4 w-4 mr-2" />
                Add Staff Member
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {staffMembers.map((staff) => (
                <Card key={staff.id} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                  <div className="relative mb-4">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-4">
                      <ImageWithFallback 
                        src="https://images.unsplash.com/photo-1662549905044-e3f71c293989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwc3RhZmYlMjB0ZWFtfGVufDF8fHx8MTc2MjkyMTc2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt={staff.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <Badge className={
                      staff.status === 'On Duty' 
                        ? 'absolute top-0 right-0 bg-green-500/30 text-green-200 border-green-500/50' 
                        : 'absolute top-0 right-0 bg-gray-500/30 text-gray-200 border-gray-500/50'
                    }>
                      {staff.status}
                    </Badge>
                  </div>

                  <div className="text-center mb-4">
                    <h4 className="text-xl text-white mb-1">{staff.name}</h4>
                    <p className="text-purple-400 mb-2">{staff.role}</p>
                    <p className="text-white/50 text-sm">{staff.specialization}</p>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-white/70">Schedule</span>
                      <span className="text-white text-sm">{staff.schedule}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-white/70">Clients</span>
                      <span className="text-white">{staff.clients}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-white/70">Rating</span>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-yellow-400" />
                        <span className="text-white">{staff.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-white/20">
                      View Profile
                    </Button>
                    <Button variant="outline" className="border-white/20 text-[rgb(0,123,163)] hover:bg-white/10">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Staff Statistics */}
            <div className="grid md:grid-cols-4 gap-6 mt-8">
              <Card className="bg-gradient-to-br from-purple-600/10 to-purple-700/10 border-purple-500/30 p-6">
                <Shield className="h-8 w-8 text-purple-400 mb-4" />
                <div className="text-3xl text-white mb-1">24</div>
                <div className="text-white/70">Total Staff</div>
              </Card>

              <Card className="bg-gradient-to-br from-blue-600/10 to-blue-700/10 border-blue-500/30 p-6">
                <Users className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-3xl text-white mb-1">18</div>
                <div className="text-white/70">On Duty Now</div>
              </Card>

              <Card className="bg-gradient-to-br from-green-600/10 to-green-700/10 border-green-500/30 p-6">
                <Award className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-3xl text-white mb-1">4.8</div>
                <div className="text-white/70">Avg Rating</div>
              </Card>

              <Card className="bg-gradient-to-br from-orange-600/10 to-orange-700/10 border-orange-500/30 p-6">
                <Target className="h-8 w-8 text-orange-400 mb-4" />
                <div className="text-3xl text-white mb-1">892</div>
                <div className="text-white/70">Active Clients</div>
              </Card>
            </div>
          </TabsContent>

          {/* Classes Management Tab */}
          <TabsContent value="classes" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-white">Upcoming Classes</h3>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Class
              </Button>
            </div>

            <div className="space-y-4">
              {upcomingClasses.map((cls) => (
                <Card key={cls.id} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                          <Calendar className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl text-white mb-1">{cls.name}</h4>
                          <div className="flex items-center gap-4 text-white/70">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{cls.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              <span>{cls.instructor}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              <span>{cls.room}</span>
                            </div>
                            <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                              {cls.duration}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-white/70">
                          <span>{cls.booked}/{cls.capacity} booked</span>
                          <span>{Math.round((cls.booked / cls.capacity) * 100)}% capacity</span>
                        </div>
                        <Progress value={(cls.booked / cls.capacity) * 100} className="h-2" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 ml-6">
                      <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                        View Details
                      </Button>
                      <Button variant="outline" className="border-white/20 text-[rgb(230,121,0)] hover:bg-white/10">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Class Statistics */}
            <div className="grid md:grid-cols-4 gap-6 mt-8">
              <Card className="bg-gradient-to-br from-purple-600/10 to-purple-700/10 border-purple-500/30 p-6">
                <Calendar className="h-8 w-8 text-purple-400 mb-4" />
                <div className="text-3xl text-white mb-1">156</div>
                <div className="text-white/70">Classes Today</div>
              </Card>

              <Card className="bg-gradient-to-br from-blue-600/10 to-blue-700/10 border-blue-500/30 p-6">
                <Users className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-3xl text-white mb-1">1,247</div>
                <div className="text-white/70">Total Attendance</div>
              </Card>

              <Card className="bg-gradient-to-br from-green-600/10 to-green-700/10 border-green-500/30 p-6">
                <TrendingUp className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-3xl text-white mb-1">82%</div>
                <div className="text-white/70">Avg Occupancy</div>
              </Card>

              <Card className="bg-gradient-to-br from-orange-600/10 to-orange-700/10 border-orange-500/30 p-6">
                <Award className="h-8 w-8 text-orange-400 mb-4" />
                <div className="text-3xl text-white mb-1">4.7</div>
                <div className="text-white/70">Avg Rating</div>
              </Card>
            </div>
          </TabsContent>

          {/* Facility Management Tab */}
          <TabsContent value="facility" className="space-y-6">
            {/* Equipment Status */}
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-xl text-white mb-6">Equipment Status & Utilization</h3>
              <div className="space-y-4">
                {equipmentStatus.map((equipment) => (
                  <div key={equipment.id} className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Dumbbell className="h-6 w-6 text-purple-400" />
                        <div>
                          <h4 className="text-white">{equipment.name}</h4>
                          <p className="text-white/50 text-sm">Total: {equipment.total} units</p>
                        </div>
                      </div>
                      <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                        {equipment.utilization}% utilization
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div className="text-center p-2 rounded bg-green-500/10 border border-green-500/20">
                        <div className="text-2xl text-green-400">{equipment.available}</div>
                        <div className="text-white/50 text-sm">Available</div>
                      </div>
                      <div className="text-center p-2 rounded bg-blue-500/10 border border-blue-500/20">
                        <div className="text-2xl text-blue-400">{equipment.inUse}</div>
                        <div className="text-white/50 text-sm">In Use</div>
                      </div>
                      <div className="text-center p-2 rounded bg-red-500/10 border border-red-500/20">
                        <div className="text-2xl text-red-400">{equipment.maintenance}</div>
                        <div className="text-white/50 text-sm">Maintenance</div>
                      </div>
                    </div>
                    <Progress value={equipment.utilization} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Facility Metrics */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-orange-600/10 to-orange-700/10 border-orange-500/30 p-6">
                <Thermometer className="h-8 w-8 text-orange-400 mb-4" />
                <div className="text-3xl text-white mb-1">{facilityMetrics.temperature}°F</div>
                <div className="text-white/70">Temperature</div>
                <Badge className="mt-2 bg-green-500/30 text-green-200 border-green-500/50">
                  Optimal
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-blue-600/10 to-blue-700/10 border-blue-500/30 p-6">
                <Droplets className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-3xl text-white mb-1">{facilityMetrics.humidity}%</div>
                <div className="text-white/70">Humidity</div>
                <Badge className="mt-2 bg-green-500/30 text-green-200 border-green-500/50">
                  Normal
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-green-600/10 to-green-700/10 border-green-500/30 p-6">
                <Zap className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-3xl text-white mb-1">{facilityMetrics.airQuality}</div>
                <div className="text-white/70">Air Quality</div>
                <Badge className="mt-2 bg-green-500/30 text-green-200 border-green-500/50">
                  Excellent
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-purple-600/10 to-purple-700/10 border-purple-500/30 p-6">
                <Wifi className="h-8 w-8 text-purple-400 mb-4" />
                <div className="text-3xl text-white mb-1">{facilityMetrics.wifiConnected}</div>
                <div className="text-white/70">WiFi Devices</div>
                <Badge className="mt-2 bg-green-500/30 text-green-200 border-green-500/50">
                  Connected
                </Badge>
              </Card>
            </div>

            {/* Locker Status */}
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-xl text-white mb-6">Locker System Status</h3>
              <div className="grid md:grid-cols-4 gap-6 mb-6">
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <Lock className="h-8 w-8 text-green-400 mb-4" />
                  <div className="text-3xl text-white mb-1">{lockerStatus.available}</div>
                  <div className="text-white/70">Available</div>
                </div>

                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <Lock className="h-8 w-8 text-purple-400 mb-4" />
                  <div className="text-3xl text-white mb-1">{lockerStatus.occupied}</div>
                  <div className="text-white/70">Occupied</div>
                </div>

                <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <Lock className="h-8 w-8 text-orange-400 mb-4" />
                  <div className="text-3xl text-white mb-1">{lockerStatus.reserved}</div>
                  <div className="text-white/70">Reserved</div>
                </div>

                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <Lock className="h-8 w-8 text-red-400 mb-4" />
                  <div className="text-3xl text-white mb-1">{lockerStatus.maintenance}</div>
                  <div className="text-white/70">Maintenance</div>
                </div>
              </div>

              <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-4">
                <div className="h-full flex">
                  <div 
                    className="bg-purple-500" 
                    style={{ width: `${(lockerStatus.occupied / 262) * 100}%` }} 
                  />
                  <div 
                    className="bg-orange-500" 
                    style={{ width: `${(lockerStatus.reserved / 262) * 100}%` }} 
                  />
                </div>
              </div>
              <div className="flex items-center gap-6 text-white/70">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <span>Occupied ({Math.round((lockerStatus.occupied / 262) * 100)}%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span>Reserved ({Math.round((lockerStatus.reserved / 262) * 100)}%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span>Available ({Math.round((lockerStatus.available / 262) * 100)}%)</span>
                </div>
              </div>
            </Card>

            {/* Security & Monitoring */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-600/10 to-blue-700/10 border-blue-500/30 p-6">
                <Video className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-3xl text-white mb-1">{facilityMetrics.camerasFunctional}</div>
                <div className="text-white/70 mb-2">Cameras Online</div>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  All Functional
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-600/10 to-yellow-700/10 border-yellow-500/30 p-6">
                <Lightbulb className="h-8 w-8 text-yellow-400 mb-4" />
                <div className="text-3xl text-white mb-1">{facilityMetrics.lightsOn}</div>
                <div className="text-white/70 mb-2">Lights Active</div>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  Optimal
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-green-600/10 to-green-700/10 border-green-500/30 p-6">
                <Shield className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-3xl text-white mb-1">{facilityMetrics.emergencyExits}</div>
                <div className="text-white/70 mb-2">Emergency Status</div>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  All Clear
                </Badge>
              </Card>
            </div>
          </TabsContent>

          {/* Finance Tab */}
          <TabsContent value="finance" className="space-y-6">
            {/* Revenue by Category */}
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-xl text-white mb-6">Revenue Breakdown</h3>
              <div className="space-y-4">
                {revenueByCategory.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white">{item.category}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-white/70">{item.percentage}%</span>
                        <span className="text-white">${item.amount.toLocaleString()}</span>
                      </div>
                    </div>
                    <Progress value={item.percentage} className="h-3" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Transactions */}
            <Card className="bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl text-white">Recent Transactions</h3>
                <Button variant="outline" className="border-white/20 text-[rgb(89,22,139)] hover:bg-white/10">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
              <div className="space-y-3">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-white">{transaction.member}</p>
                          <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50 text-xs">
                            {transaction.type}
                          </Badge>
                        </div>
                        <p className="text-white/50">{transaction.item} • {transaction.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl text-green-400">${transaction.amount.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Financial Summary */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-green-600/10 to-green-700/10 border-green-500/30 p-6">
                <DollarSign className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-3xl text-white mb-1">$824K</div>
                <div className="text-white/70 mb-2">Annual Revenue</div>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  +18.2% YoY
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-blue-600/10 to-blue-700/10 border-blue-500/30 p-6">
                <TrendingUp className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-3xl text-white mb-1">$68.7K</div>
                <div className="text-white/70 mb-2">Monthly Revenue</div>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  +5.4% MoM
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-purple-600/10 to-purple-700/10 border-purple-500/30 p-6">
                <Package className="h-8 w-8 text-purple-400 mb-4" />
                <div className="text-3xl text-white mb-1">$2,845</div>
                <div className="text-white/70 mb-2">Today's Revenue</div>
                <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                  On track
                </Badge>
              </Card>

              <Card className="bg-gradient-to-br from-orange-600/10 to-orange-700/10 border-orange-500/30 p-6">
                <ShoppingBag className="h-8 w-8 text-orange-400 mb-4" />
                <div className="text-3xl text-white mb-1">1,247</div>
                <div className="text-white/70 mb-2">Transactions</div>
                <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                  This month
                </Badge>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
