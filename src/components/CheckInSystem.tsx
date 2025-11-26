import { useState, useEffect } from 'react';
import { ArrowLeft, Check, Scan, User, Clock, MapPin, Activity } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface CheckInSystemProps {
  onNavigate: (view: string) => void;
  onBack: () => void;
}

export function CheckInSystem({ onBack }: CheckInSystemProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const checkInData = {
    memberName: 'Alex Rivera',
    membershipType: 'Premium Elite',
    location: 'Main Gym Floor',
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    occupancy: { current: 87, max: 150 },
    todayCheckIns: 142,
  };

  const handleCheckIn = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsCheckedIn(true);
            setIsScanning(false);
          }, 200);
          return 100;
        }
        return prev + 5;
      });
    }, 50);
  };

  useEffect(() => {
    if (isCheckedIn) {
      const timeout = setTimeout(() => {
        onBack();
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [isCheckedIn, onBack]);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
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
          <h1 className="text-4xl text-white mb-2">Smart Check-In</h1>
          <p className="text-white/50">Scan your QR code to enter the facility</p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* QR Code Section */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
                <User className="h-4 w-4 text-white/70" />
                <span className="text-white/70">{checkInData.memberName}</span>
              </div>

              {!isCheckedIn ? (
                <div className="relative">
                  {/* QR Code Display */}
                  <div className={`relative w-64 h-64 mx-auto mb-6 rounded-2xl bg-white p-6 transition-all ${isScanning ? 'animate-pulse' : ''}`}>
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                      {/* Simulated QR Code Pattern */}
                      <div className="grid grid-cols-8 gap-1 w-full h-full p-4">
                        {Array.from({ length: 64 }).map((_, i) => (
                          <div
                            key={i}
                            className={`${Math.random() > 0.5 ? 'bg-slate-900' : 'bg-white'} rounded-sm`}
                          />
                        ))}
                      </div>
                      
                      {/* Center Logo */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center shadow-lg">
                          <span className="text-slate-900">PF</span>
                        </div>
                      </div>
                    </div>

                    {/* Scanning Animation */}
                    {isScanning && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="absolute inset-0 bg-purple-500/20 animate-ping rounded-2xl" />
                        <div className="w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent absolute top-0 animate-scan" />
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  {isScanning && (
                    <div className="mb-6">
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300"
                          style={{ width: `${scanProgress}%` }}
                        />
                      </div>
                      <p className="text-white/70 mt-2">Scanning... {scanProgress}%</p>
                    </div>
                  )}

                  {!isScanning && (
                    <>
                      <p className="text-white/50 mb-6">
                        Hold your code up to the scanner at the entrance
                      </p>
                      <Button
                        onClick={handleCheckIn}
                        size="lg"
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      >
                        <Scan className="h-5 w-5 mr-2" />
                        Simulate Check-In
                      </Button>
                    </>
                  )}
                </div>
              ) : (
                <div className="py-12">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center">
                    <Check className="h-12 w-12 text-green-400" />
                  </div>
                  <h2 className="text-3xl text-white mb-2">Check-In Successful!</h2>
                  <p className="text-white/70 mb-4">Welcome to PulseFit</p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30">
                    <Clock className="h-4 w-4 text-green-400" />
                    <span className="text-green-400">{checkInData.time}</span>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Info Section */}
          <div className="space-y-6">
            {/* Member Info */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-4">Member Information</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Name</span>
                  <span className="text-white">{checkInData.memberName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Membership</span>
                  <span className="text-white">{checkInData.membershipType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Date</span>
                  <span className="text-white">{checkInData.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Entry Location</span>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-purple-400" />
                    <span className="text-white">{checkInData.location}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Facility Status */}
            <Card className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-4">Facility Status</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70">Current Occupancy</span>
                    <span className="text-white">{checkInData.occupancy.current}/{checkInData.occupancy.max}</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                      style={{ width: `${(checkInData.occupancy.current / checkInData.occupancy.max) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-white/70">Today's Check-ins</span>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-green-400" />
                    <span className="text-white">{checkInData.todayCheckIns}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tips Card */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-4">Quick Tips</h3>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Save your QR code to your phone's home screen for quick access</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Automatic check-out happens 4 hours after entry</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Use facial recognition at express lanes</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan {
          animation: scan 2s linear infinite;
        }
      `}</style>
    </div>
  );
}