import { useState } from 'react';
import { ArrowLeft, Calendar, Clock, Users, Star, MapPin, TrendingUp, Filter, User2, Flame } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ClassBookingProps {
  onNavigate: (view: string) => void;
  onBack: () => void;
}

interface Class {
  id: string;
  name: string;
  instructor: string;
  time: string;
  duration: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  spotsTotal: number;
  spotsAvailable: number;
  location: string;
  category: string;
  rating: number;
  isBooked: boolean;
  image?: string;
}

export function ClassBooking({ onBack }: ClassBookingProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [bookedClasses, setBookedClasses] = useState<string[]>(['1', '5']);

  const classes: Class[] = [
    {
      id: '1',
      name: 'HIIT Training',
      instructor: 'Sarah Kim',
      time: 'Today, 6:00 PM',
      duration: 45,
      level: 'Intermediate',
      spotsTotal: 20,
      spotsAvailable: 3,
      location: 'Studio A',
      category: 'Cardio',
      rating: 4.8,
      isBooked: true,
      image: 'https://images.unsplash.com/photo-1643142313247-412cded394c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMHdvcmtvdXR8ZW58MXx8fHwxNzYyODc3Mzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '2',
      name: 'Yoga Flow',
      instructor: 'Mike Chen',
      time: 'Tomorrow, 7:00 AM',
      duration: 60,
      level: 'Beginner',
      spotsTotal: 25,
      spotsAvailable: 8,
      location: 'Studio B',
      category: 'Yoga',
      rating: 4.9,
      isBooked: false,
      image: 'https://images.unsplash.com/photo-1626444231642-6bd985bca16a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwY2xhc3MlMjB5b2dhfGVufDF8fHx8MTc2MjkxODI0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '3',
      name: 'Spin Class',
      instructor: 'Lisa Park',
      time: 'Tomorrow, 6:30 PM',
      duration: 45,
      level: 'Intermediate',
      spotsTotal: 30,
      spotsAvailable: 2,
      location: 'Cycling Studio',
      category: 'Cycling',
      rating: 4.7,
      isBooked: false,
      image: 'https://images.unsplash.com/photo-1760031670160-4da44e9596d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlubmluZyUyMGNsYXNzJTIwY3ljbGluZ3xlbnwxfHx8fDE3NjI5MTgyNDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '4',
      name: 'Power Lifting',
      instructor: 'James Wilson',
      time: 'Tomorrow, 8:00 AM',
      duration: 90,
      level: 'Advanced',
      spotsTotal: 12,
      spotsAvailable: 5,
      location: 'Weight Room',
      category: 'Strength',
      rating: 4.9,
      isBooked: false,
      image: 'https://images.unsplash.com/photo-1744551472900-d23f4997e1cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlcmxpZnRpbmclMjBzdHJlbmd0aCUyMHRyYWluaW5nfGVufDF8fHx8MTc2MjkyMDI2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '5',
      name: 'Pilates Core',
      instructor: 'Emma Davis',
      time: 'Today, 5:00 PM',
      duration: 50,
      level: 'Beginner',
      spotsTotal: 15,
      spotsAvailable: 6,
      location: 'Studio C',
      category: 'Pilates',
      rating: 4.6,
      isBooked: true,
      image: 'https://images.unsplash.com/photo-1602827114685-efbb2717da9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxhdGVzJTIwY2xhc3MlMjBzdHVkaW98ZW58MXx8fHwxNzYyOTIwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '6',
      name: 'Boxing Bootcamp',
      instructor: 'Marcus Lee',
      time: 'Tomorrow, 7:00 PM',
      duration: 60,
      level: 'Intermediate',
      spotsTotal: 18,
      spotsAvailable: 4,
      location: 'Boxing Ring',
      category: 'Boxing',
      rating: 4.8,
      isBooked: false,
      image: 'https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBmaXRuZXNzJTIwY2xhc3N8ZW58MXx8fHwxNzYyOTIwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
  ];

  const handleBookClass = (classId: string) => {
    if (bookedClasses.includes(classId)) {
      setBookedClasses(bookedClasses.filter(id => id !== classId));
    } else {
      setBookedClasses([...bookedClasses, classId]);
    }
  };

  const filteredClasses = selectedFilter === 'all' 
    ? classes 
    : classes.filter(cls => cls.category.toLowerCase() === selectedFilter);

  const myBookedClasses = classes.filter(cls => bookedClasses.includes(cls.id));

  const categories = ['all', 'cardio', 'yoga', 'strength', 'cycling', 'boxing', 'pilates'];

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
          <h1 className="text-4xl text-white mb-2">Class Booking</h1>
          <p className="text-white/50">Reserve your spot in upcoming classes</p>
        </div>

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="browse" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-purple-300">
              Browse Classes
            </TabsTrigger>
            <TabsTrigger value="booked" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-blue-300">
              My Bookings ({myBookedClasses.length})
            </TabsTrigger>
            <TabsTrigger value="schedule" className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-green-300">
              Weekly Schedule
            </TabsTrigger>
          </TabsList>

          {/* Browse Classes Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Filters */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-white/70">
                  <Filter className="h-5 w-5" />
                  <span>Filter:</span>
                </div>
                {categories.map(category => (
                  <Button
                    key={category}
                    onClick={() => setSelectedFilter(category)}
                    variant={selectedFilter === category ? 'default' : 'outline'}
                    size="sm"
                    className={selectedFilter === category 
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                      : 'border-white/20 text-[rgb(89,22,139)]  hover:bg-white/10'
                    }
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Classes Grid - Enhanced */}
            <div className="grid md:grid-cols-2 gap-6">
              {filteredClasses.map((classItem) => {
                const isBooked = bookedClasses.includes(classItem.id);
                const isFull = classItem.spotsAvailable === 0;
                const fillPercentage = ((classItem.spotsTotal - classItem.spotsAvailable) / classItem.spotsTotal) * 100;
                
                return (
                  <Card 
                    key={classItem.id}
                    className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-sm p-0 hover:bg-white/10 transition-all group"
                  >
                    {/* Class Image */}
                    {classItem.image && (
                      <div className="relative h-48 overflow-hidden">
                        <ImageWithFallback 
                          src={classItem.image}
                          alt={classItem.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                        <div className="absolute top-4 right-4 flex gap-2">
                          <Badge 
                            className={
                              classItem.level === 'Beginner' 
                                ? 'bg-green-500/90 text-white border-0 backdrop-blur-sm' 
                                : classItem.level === 'Intermediate'
                                ? 'bg-orange-500/90 text-white border-0 backdrop-blur-sm'
                                : 'bg-red-500/90 text-white border-0 backdrop-blur-sm'
                            }
                          >
                            {classItem.level}
                          </Badge>
                        </div>
                        {isBooked && (
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-purple-500/90 text-white border-0 backdrop-blur-sm">
                              Booked
                            </Badge>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-2xl text-white mb-2">{classItem.name}</h3>
                          <div className="flex items-center gap-2 text-white/70 mb-3">
                            <User2 className="h-4 w-4" />
                            <span>{classItem.instructor}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-white/10">
                        <div className="flex items-center gap-2 text-white/70">
                          <Clock className="h-4 w-4 text-purple-400" />
                          <div>
                            <p className="text-white">{classItem.time}</p>
                            <p className="text-xs text-white/50">{classItem.duration} min</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-white/70">
                          <MapPin className="h-4 w-4 text-blue-400" />
                          <div>
                            <p className="text-white">{classItem.location}</p>
                            <p className="text-xs text-white/50">{classItem.category}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-purple-400" />
                              <span className="text-white">
                                {classItem.spotsAvailable}/{classItem.spotsTotal} spots
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                              <span className="text-white">{classItem.rating}</span>
                            </div>
                          </div>
                          {fillPercentage > 80 && (
                            <div className="flex items-center gap-1 text-orange-400">
                              <Flame className="h-4 w-4" />
                              <span className="text-xs">Filling fast!</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all"
                            style={{ width: `${fillPercentage}%` }}
                          />
                        </div>
                      </div>

                      <Button
                        onClick={() => handleBookClass(classItem.id)}
                        disabled={isFull && !isBooked}
                        size="lg"
                        className={
                          isBooked
                            ? 'w-full bg-red-600 hover:bg-red-700 text-white'
                            : isFull
                            ? 'w-full bg-white/10 text-white/50 cursor-not-allowed'
                            : 'w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg'
                        }
                      >
                        {isBooked ? 'Cancel Booking' : isFull ? 'Class Full' : 'Book Now'}
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* My Bookings Tab */}
          <TabsContent value="booked" className="space-y-6">
            {myBookedClasses.length === 0 ? (
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-12 text-center">
                <Calendar className="h-16 w-16 text-white/30 mx-auto mb-4" />
                <h3 className="text-2xl text-white mb-2">No Bookings Yet</h3>
                <p className="text-white/50 mb-6">Start booking classes to see them here</p>
                <Button
                  onClick={() => document.querySelector('[value="browse"]')?.dispatchEvent(new Event('click', { bubbles: true }))}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                >
                  Browse Classes
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {myBookedClasses.map((classItem) => (
                  <Card 
                    key={classItem.id}
                    className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border-purple-500/30 backdrop-blur-sm p-6 hover:from-purple-600/20 hover:to-blue-600/20 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex gap-6 items-center flex-1">
                        {classItem.image && (
                          <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                            <ImageWithFallback 
                              src={classItem.image}
                              alt={classItem.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-2xl text-white">{classItem.name}</h3>
                            <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                              Confirmed
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white/70">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{classItem.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User2 className="h-4 w-4" />
                              <span>{classItem.instructor}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              <span>{classItem.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              <span>{classItem.duration} min</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleBookClass(classItem.id)}
                        variant="outline"
                        className="border-red-500/50 text-red-400 hover:bg-red-500/20"
                      >
                        Cancel
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Weekly Schedule Tab */}
          <TabsContent value="schedule" className="space-y-6">
            <div className="grid gap-6">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, dayIndex) => (
                <Card key={day} className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
                  <h3 className="text-xl text-white mb-4">{day}</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {classes.slice(0, 3).map((classItem, index) => (
                      <div
                        key={`${day}-${index}`}
                        className="p-4 rounded-lg bg-white/5 border border-white/10"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                            {classItem.category}
                          </Badge>
                          <span className="text-white/70">{Math.floor(Math.random() * 12) + 6}:00 AM</span>
                        </div>
                        <h4 className="text-white mb-1">{classItem.name}</h4>
                        <p className="text-white/70">{classItem.instructor}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}