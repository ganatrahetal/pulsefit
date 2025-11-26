import { useState } from 'react';
import { ArrowLeft, Lock, LockOpen, MapPin, Clock, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface LockerSystemProps {
  onNavigate: (view: string) => void;
  onBack: () => void;
}

type LockerStatus = 'available' | 'occupied' | 'reserved' | 'mine';

interface Locker {
  id: string;
  number: number;
  status: LockerStatus;
  size: 'small' | 'medium' | 'large';
  section: string;
}

export function LockerSystem({ onBack }: LockerSystemProps) {
  const [selectedLocker, setSelectedLocker] = useState<Locker | null>(null);
  const [myLocker, setMyLocker] = useState<Locker | null>({
    id: 'L-142',
    number: 142,
    status: 'mine',
    size: 'medium',
    section: 'A'
  });
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);

  // Generate lockers for demonstration
  const generateLockers = (): Locker[] => {
    const lockers: Locker[] = [];
    const sections = ['A', 'B', 'C', 'D'];
    const sizes: ('small' | 'medium' | 'large')[] = ['small', 'medium', 'large'];
    
    sections.forEach((section, sectionIndex) => {
      for (let i = 1; i <= 50; i++) {
        const lockerNumber = sectionIndex * 50 + i;
        const status: LockerStatus = 
          lockerNumber === 142 ? 'mine' :
          Math.random() > 0.7 ? 'available' :
          Math.random() > 0.5 ? 'occupied' : 'reserved';
        
        lockers.push({
          id: `L-${lockerNumber}`,
          number: lockerNumber,
          status,
          size: sizes[i % 3],
          section
        });
      }
    });
    return lockers;
  };

  const [lockers] = useState(generateLockers());

  const handleLockerClick = (locker: Locker) => {
    if (locker.status === 'available' || locker.status === 'mine') {
      setSelectedLocker(locker);
    }
  };

  const handleReserveLocker = () => {
    if (selectedLocker && selectedLocker.status === 'available') {
      setMyLocker(selectedLocker);
      setSelectedLocker(null);
    }
  };

  const handleUnlock = () => {
    setShowUnlockAnimation(true);
    setTimeout(() => setShowUnlockAnimation(false), 2000);
  };

  const handleReleaseLocker = () => {
    setMyLocker(null);
    setSelectedLocker(null);
  };

  const getLockerColor = (status: LockerStatus) => {
    switch (status) {
      case 'available': return 'bg-green-500/20 border-green-500/40 hover:bg-green-500/30';
      case 'occupied': return 'bg-white/5 border-white/10 cursor-not-allowed opacity-50';
      case 'reserved': return 'bg-orange-500/20 border-orange-500/40 cursor-not-allowed';
      case 'mine': return 'bg-purple-500/30 border-purple-500/60 hover:bg-purple-500/40 ring-2 ring-purple-500/50';
      default: return 'bg-white/5 border-white/10';
    }
  };

  const stats = {
    available: lockers.filter(l => l.status === 'available').length,
    occupied: lockers.filter(l => l.status === 'occupied').length,
    reserved: lockers.filter(l => l.status === 'reserved').length,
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
          <h1 className="text-4xl text-white mb-2">Smart Locker System</h1>
          <p className="text-white/50">Select and manage your locker digitally</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-green-600/20 to-green-700/20 border-green-500/30 backdrop-blur-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl text-white mb-1">{stats.available}</div>
                <div className="text-white/70">Available</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <LockOpen className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-white/5 to-white/10 border-white/10 backdrop-blur-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl text-white mb-1">{stats.occupied}</div>
                <div className="text-white/70">Occupied</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Lock className="h-6 w-6 text-white/70" />
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600/20 to-purple-700/20 border-purple-500/30 backdrop-blur-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl text-white mb-1">{stats.reserved}</div>
                <div className="text-white/70">Reserved</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Clock className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Locker Map */}
          <div className="lg:col-span-2">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl text-white">Interactive Locker Map</h2>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border-2 border-green-500 bg-green-500/20" />
                    <span className="text-white/70">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border-2 border-purple-500 bg-purple-500/30 ring-2 ring-purple-500/50" />
                    <span className="text-white/70">Mine</span>
                  </div>
                </div>
              </div>

              {/* Locker Grid by Section */}
              <div className="space-y-8">
                {['A', 'B', 'C', 'D'].map(section => (
                  <div key={section}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-xl text-white">Section {section}</h3>
                        <p className="text-white/50">Lockers {(section.charCodeAt(0) - 65) * 50 + 1} - {(section.charCodeAt(0) - 65) * 50 + 50}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-10 gap-2">
                      {lockers
                        .filter(l => l.section === section)
                        .slice(0, 50)
                        .map(locker => (
                          <button
                            key={locker.id}
                            onClick={() => handleLockerClick(locker)}
                            className={`aspect-square rounded-lg border-2 flex items-center justify-center transition-all text-xs ${getLockerColor(locker.status)} ${
                              selectedLocker?.id === locker.id ? 'scale-110 z-10 shadow-lg' : ''
                            }`}
                            disabled={locker.status === 'occupied' || locker.status === 'reserved'}
                            title={`Locker ${locker.number} - ${locker.status}`}
                          >
                            <span className="text-white/90">{locker.number}</span>
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* My Locker Card */}
            {myLocker && (
              <Card className="relative overflow-hidden bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-white/10 backdrop-blur-sm p-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl text-white">My Locker</h3>
                    <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                      Active
                    </Badge>
                  </div>

                  <div className="mb-6 p-6 rounded-2xl bg-white/10 border border-white/20 text-center">
                    <div className="text-6xl text-white mb-2">
                      #{myLocker.number}
                    </div>
                    <div className="text-white/70 mb-1">
                      Section {myLocker.section}
                    </div>
                    <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                      {myLocker.size.charAt(0).toUpperCase() + myLocker.size.slice(1)} Size
                    </Badge>
                  </div>

                  {!showUnlockAnimation ? (
                    <>
                      <Button
                        onClick={handleUnlock}
                        className="w-full mb-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg"
                      >
                        <LockOpen className="h-5 w-5 mr-2" />
                        Unlock Now
                      </Button>
                      <Button
                        onClick={handleReleaseLocker}
                        variant="outline"
                        className="w-full border-white/20 text-[rgb(89,22,139)] hover:bg-white/10"
                      >
                        Release Locker
                      </Button>
                    </>
                  ) : (
                    <div className="text-center py-6">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center animate-pulse">
                        <Check className="h-10 w-10 text-green-400" />
                      </div>
                      <p className="text-white text-xl mb-2">Unlocked!</p>
                      <p className="text-white/50">Auto-locks in 60 seconds</p>
                    </div>
                  )}

                  <div className="mt-6 pt-6 border-t border-white/20 space-y-3 text-white/70">
                    <div className="flex items-center justify-between">
                      <span>Reserved at</span>
                      <span className="text-white">2:45 PM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Time remaining</span>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-green-400" />
                        <span className="text-white">3h 15m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Selected Locker Card */}
            {selectedLocker && selectedLocker.status === 'available' && (
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl text-white">Selected Locker</h3>
                  <button onClick={() => setSelectedLocker(null)}>
                    <X className="h-5 w-5 text-white/50 hover:text-white" />
                  </button>
                </div>

                <div className="mb-6">
                  <div className="text-4xl text-white text-center mb-2">
                    #{selectedLocker.number}
                  </div>
                  <div className="text-center text-white/70">
                    Section {selectedLocker.section} • {selectedLocker.size.charAt(0).toUpperCase() + selectedLocker.size.slice(1)} Size
                  </div>
                </div>

                <div className="space-y-3 mb-6 text-white/70">
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                      Available
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Size</span>
                    <span className="text-white">{selectedLocker.size.charAt(0).toUpperCase() + selectedLocker.size.slice(1)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Location</span>
                    <span className="text-white">Section {selectedLocker.section}</span>
                  </div>
                </div>

                <Button
                  onClick={handleReserveLocker}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                >
                  <Lock className="h-4 w-4 mr-2" />
                  Reserve This Locker
                </Button>
              </Card>
            )}

            {/* Info Card */}
            {!selectedLocker && !myLocker && (
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
                <h3 className="text-xl text-white mb-4">How It Works</h3>
                <ul className="space-y-3 text-white/70">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">1.</span>
                    <span>Select an available locker from the map</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">2.</span>
                    <span>Reserve it for your workout session</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">3.</span>
                    <span>Unlock using the app or your phone's NFC</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">4.</span>
                    <span>Auto-release after 4 hours or manual release</span>
                  </li>
                </ul>
              </Card>
            )}

            {/* Locker Sizes Info */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-4">Locker Sizes</h3>
              <div className="space-y-3 text-white/70">
                <div className="flex items-center justify-between">
                  <span>Small</span>
                  <span className="text-white">12" × 12" × 18"</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Medium</span>
                  <span className="text-white">12" × 18" × 24"</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Large</span>
                  <span className="text-white">18" × 18" × 36"</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}