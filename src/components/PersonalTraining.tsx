import { useState } from 'react';
import { ArrowLeft, User, Star, Calendar, Clock, DollarSign, Award, TrendingUp, Target, CheckCircle, MessageSquare, Video, Dumbbell, Users, Filter, MapPin, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Progress } from './ui/progress';

interface PersonalTrainingProps {
  onBack: () => void;
}

interface Trainer {
  id: string;
  name: string;
  specialty: string[];
  rating: number;
  reviews: number;
  experience: number;
  price: number;
  availability: string;
  image: string;
  bio: string;
  certifications: string[];
  sessionsCompleted: number;
}

interface Session {
  id: string;
  trainerId: string;
  trainerName: string;
  date: string;
  time: string;
  duration: number;
  type: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  location: string;
  notes?: string;
}

export function PersonalTraining({ onBack }: PersonalTrainingProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [bookedSessions, setBookedSessions] = useState<string[]>(['1', '2']);

  const trainers: Trainer[] = [
    {
      id: '1',
      name: 'Alex Martinez',
      specialty: ['Strength Training', 'Bodybuilding', 'Sports Performance'],
      rating: 4.9,
      reviews: 234,
      experience: 8,
      price: 85,
      availability: 'Mon, Wed, Fri',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lcnxlbnwxfHx8fDE3NjI5MTg0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Former competitive bodybuilder with a passion for helping clients achieve their strength goals.',
      certifications: ['NASM-CPT', 'CSCS', 'Precision Nutrition L1'],
      sessionsCompleted: 1250
    },
    {
      id: '2',
      name: 'Sarah Chen',
      specialty: ['Weight Loss', 'HIIT', 'Functional Training'],
      rating: 4.8,
      reviews: 189,
      experience: 6,
      price: 75,
      availability: 'Tue, Thu, Sat',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBmaXRuZXNzJTIwdHJhaW5lcnxlbnwxfHx8fDE3NjI5MTg0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Specializing in transformative weight loss journeys and high-intensity interval training.',
      certifications: ['ACE-CPT', 'TRX Certified', 'Kettlebell Specialist'],
      sessionsCompleted: 980
    },
    {
      id: '3',
      name: 'Marcus Johnson',
      specialty: ['Athletic Training', 'CrossFit', 'Olympic Lifting'],
      rating: 5.0,
      reviews: 156,
      experience: 10,
      price: 95,
      availability: 'Mon-Sat',
      image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwdHJhaW5lcnxlbnwxfHx8fDE3NjI5MTg0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Elite athletic performance coach working with professional athletes and serious competitors.',
      certifications: ['USAW L2', 'CrossFit L3', 'FMS Certified'],
      sessionsCompleted: 1560
    },
    {
      id: '4',
      name: 'Emma Wilson',
      specialty: ['Yoga', 'Pilates', 'Mobility', 'Rehabilitation'],
      rating: 4.9,
      reviews: 201,
      experience: 7,
      price: 70,
      availability: 'Mon, Wed, Fri, Sun',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwaW5zdHJ1Y3RvcnxlbnwxfHx8fDE3NjI5MTg0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Mind-body specialist focusing on flexibility, core strength, and injury prevention.',
      certifications: ['RYT-500', 'Pilates Mat Certified', 'Pre/Post Natal'],
      sessionsCompleted: 1120
    },
    {
      id: '5',
      name: 'David Kim',
      specialty: ['Senior Fitness', 'Corrective Exercise', 'Balance Training'],
      rating: 4.7,
      reviews: 143,
      experience: 9,
      price: 65,
      availability: 'Mon-Thu',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZml0bmVzcyUyMGNvYWNofGVufDF8fHx8MTc2MjkxODQ5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Specializing in safe, effective training for mature adults and injury recovery.',
      certifications: ['NASM-CES', 'Senior Fitness Specialist', 'Arthritis Foundation Certified'],
      sessionsCompleted: 890
    },
    {
      id: '6',
      name: 'Jessica Torres',
      specialty: ['Boxing', 'MMA', 'Cardio Kickboxing'],
      rating: 4.8,
      reviews: 167,
      experience: 5,
      price: 80,
      availability: 'Tue, Thu, Sat',
      image: 'https://images.unsplash.com/photo-1598971861713-54ad16d9c2b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBib3hpbmclMjB0cmFpbmVyfGVufDF8fHx8MTc2MjkxODQ5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Former amateur boxer bringing high-energy combat sports training to all fitness levels.',
      certifications: ['Boxing Coach L2', 'Muay Thai Instructor', 'CPR/AED'],
      sessionsCompleted: 730
    }
  ];

  const sessions: Session[] = [
    {
      id: '1',
      trainerId: '1',
      trainerName: 'Alex Martinez',
      date: 'Tomorrow',
      time: '9:00 AM',
      duration: 60,
      type: 'Strength Training',
      status: 'upcoming',
      location: 'Training Area A',
      notes: 'Focus on upper body compound movements'
    },
    {
      id: '2',
      trainerId: '2',
      trainerName: 'Sarah Chen',
      date: 'Thu, Nov 14',
      time: '6:00 PM',
      duration: 45,
      type: 'HIIT',
      status: 'upcoming',
      location: 'Studio B'
    },
    {
      id: '3',
      trainerId: '1',
      trainerName: 'Alex Martinez',
      date: 'Nov 10',
      time: '9:00 AM',
      duration: 60,
      type: 'Strength Training',
      status: 'completed',
      location: 'Training Area A',
      notes: 'Great progress on deadlifts - increased weight by 10lbs'
    }
  ];

  const specialties = ['all', 'Strength Training', 'Weight Loss', 'HIIT', 'Yoga', 'Athletic Training', 'Boxing', 'Rehabilitation'];

  const filteredTrainers = selectedSpecialty === 'all' 
    ? trainers 
    : trainers.filter(trainer => trainer.specialty.some(s => s.toLowerCase().includes(selectedSpecialty.toLowerCase())));

  const upcomingSessions = sessions.filter(s => s.status === 'upcoming');
  const completedSessions = sessions.filter(s => s.status === 'completed');

  const totalSessionsThisMonth = 8;
  const totalSpent = 640;
  const nextSession = upcomingSessions[0];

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
          <h1 className="text-4xl text-white mb-2">Personal Training</h1>
          <p className="text-white/50">One-on-one coaching with certified experts</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-purple-600/20 to-purple-700/20 border-purple-500/30 p-6">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="h-8 w-8 text-purple-400" />
            </div>
            <div className="text-3xl text-white mb-1">{totalSessionsThisMonth}</div>
            <div className="text-white/70">Sessions This Month</div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 border-blue-500/30 p-6">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="h-8 w-8 text-blue-400" />
            </div>
            <div className="text-3xl text-white mb-1">${totalSpent}</div>
            <div className="text-white/70">Total Invested</div>
          </Card>

          <Card className="bg-gradient-to-br from-green-600/20 to-green-700/20 border-green-500/30 p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
            <div className="text-3xl text-white mb-1">24</div>
            <div className="text-white/70">Total Sessions</div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-600/20 to-orange-700/20 border-orange-500/30 p-6">
            <div className="flex items-center justify-between mb-2">
              <Zap className="h-8 w-8 text-orange-400" />
            </div>
            <div className="text-3xl text-white mb-1">7</div>
            <div className="text-white/70">Day Streak</div>
          </Card>
        </div>

        {/* Next Session Card */}
        {nextSession && (
          <Card className="bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-purple-600/10 border-purple-500/30 p-6 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <Dumbbell className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-white mb-1">Next Session</h3>
                  <p className="text-white/70">{nextSession.trainerName} • {nextSession.date} at {nextSession.time}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                      {nextSession.type}
                    </Badge>
                    <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                      <MapPin className="h-3 w-3 mr-1" />
                      {nextSession.location}
                    </Badge>
                    <Badge className="bg-white/10 text-white/70 border-white/20">
                      <Clock className="h-3 w-3 mr-1" />
                      {nextSession.duration} min
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message
                </Button>
                <Button variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/20">
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        )}

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="browse" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-purple-300">
              Browse Trainers
            </TabsTrigger>
            <TabsTrigger value="sessions" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-blue-300">
              My Sessions ({upcomingSessions.length})
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-green-300">
              History
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-orange-300">
              Progress
            </TabsTrigger>
          </TabsList>

          {/* Browse Trainers Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Filters */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-white/70">
                  <Filter className="h-5 w-5" />
                  <span>Specialty:</span>
                </div>
                {specialties.map(specialty => (
                  <Button
                    key={specialty}
                    onClick={() => setSelectedSpecialty(specialty)}
                    variant={selectedSpecialty === specialty ? 'default' : 'outline'}
                    size="sm"
                    className={selectedSpecialty === specialty 
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                      : 'border-white/20 text-[rgb(89,22,139)]  hover:bg-white/10'
                    }
                  >
                    {specialty.charAt(0).toUpperCase() + specialty.slice(1)}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Trainers Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {filteredTrainers.map((trainer) => (
                <Card 
                  key={trainer.id}
                  className="bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all overflow-hidden group"
                >
                  <div className="relative h-64">
                    <ImageWithFallback 
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-500/90 text-white border-0 backdrop-blur-sm">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Available
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl text-white mb-1">{trainer.name}</h3>
                      <div className="flex items-center gap-2 text-white/70">
                        <Award className="h-4 w-4 text-yellow-400" />
                        <span>{trainer.experience} years experience</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-lg">{trainer.rating}</span>
                        <span className="text-white/50">({trainer.reviews} reviews)</span>
                      </div>
                      <div className="text-2xl text-white">${trainer.price}<span className="text-white/50">/session</span></div>
                    </div>

                    <p className="text-white/70 mb-4">{trainer.bio}</p>

                    <div className="mb-4">
                      <p className="text-white/50 mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-2">
                        {trainer.specialty.map(spec => (
                          <Badge key={spec} className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-white/50 mb-2">Certifications:</p>
                      <div className="flex flex-wrap gap-2">
                        {trainer.certifications.map(cert => (
                          <Badge key={cert} className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                      <div className="flex items-center gap-2 text-white/70">
                        <Calendar className="h-4 w-4 text-green-400" />
                        <span>{trainer.availability}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/70">
                        <Users className="h-4 w-4 text-blue-400" />
                        <span>{trainer.sessionsCompleted} sessions</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Session
                      </Button>
                      <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        <Video className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Sessions Tab */}
          <TabsContent value="sessions" className="space-y-4">
            {upcomingSessions.map(session => (
              <Card key={session.id} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl text-white">{session.type}</h3>
                      <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                        Confirmed
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-4 gap-4 text-white/70">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-purple-400" />
                        <span>{session.trainerName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-blue-400" />
                        <span>{session.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-green-400" />
                        <span>{session.time} ({session.duration}min)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-orange-400" />
                        <span>{session.location}</span>
                      </div>
                    </div>
                    {session.notes && (
                      <p className="text-white/50 mt-3 italic">Note: {session.notes}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      Reschedule
                    </Button>
                    <Button variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/20">
                      Cancel
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            {completedSessions.map(session => (
              <Card key={session.id} className="bg-white/5 border-white/10 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl text-white">{session.type}</h3>
                      <Badge className="bg-blue-500/30 text-blue-200 border-blue-500/50">
                        Completed
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-4 gap-4 text-white/70 mb-3">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{session.trainerName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{session.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{session.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{session.location}</span>
                      </div>
                    </div>
                    {session.notes && (
                      <p className="text-green-400 italic">✓ {session.notes}</p>
                    )}
                  </div>
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    Book Again
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-white/5 border-white/10 p-6">
                <Target className="h-8 w-8 text-purple-400 mb-4" />
                <div className="text-white/70 mb-2">Strength Goal</div>
                <div className="text-2xl text-white mb-3">Bench Press 225lbs</div>
                <Progress value={75} className="mb-2" />
                <div className="text-white/50">75% Complete</div>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <TrendingUp className="h-8 w-8 text-blue-400 mb-4" />
                <div className="text-white/70 mb-2">Weight Goal</div>
                <div className="text-2xl text-white mb-3">Lost 12 lbs</div>
                <Progress value={60} className="mb-2" />
                <div className="text-white/50">8 lbs to goal</div>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <Zap className="h-8 w-8 text-green-400 mb-4" />
                <div className="text-white/70 mb-2">Consistency</div>
                <div className="text-2xl text-white mb-3">92% Attendance</div>
                <Progress value={92} className="mb-2" />
                <div className="text-white/50">22/24 sessions</div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}