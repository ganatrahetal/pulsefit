import { ArrowRight, Scan, Lock, CreditCard, Dumbbell, Users, TrendingUp, Smartphone, Zap, Shield, CheckCircle, Clock, Bell, BarChart3, Wifi, Database, RefreshCw, Eye, Fingerprint, Nfc, QrCode, Camera, MapPin, ShoppingBag, Calendar, Award, Star, ChevronDown, Play, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { useState } from 'react';

interface HomePageProps {
  onLogin: (role?: 'member' | 'admin') => void;
  onNavigate: (view: string) => void;
}

export function HomePage({ onLogin, onNavigate }: HomePageProps) {
  const [activeFeature, setActiveFeature] = useState<'checkin' | 'lockers' | 'payment' | 'classes'>('checkin');

  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f15_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f15_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        {/* Background image overlay */}
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1761971975769-97e598bf526b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjI5MDU4OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Modern gym interior"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm animate-in fade-in slide-in-from-top duration-500">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/70">Next-Gen Fitness Management • Trusted by 500+ Gyms</span>
          </div>
          
          <h1 className="text-7xl md:text-8xl mb-6 text-white tracking-tight animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.1s' }}>
            PULSE<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">FIT</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-white/80 mb-4 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.2s' }}>
            Transform Your Fitness Club Into a Smart, Contactless Experience
          </p>
          <p className="text-lg text-white/50 mb-12 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.3s' }}>
            Automated check-in with facial recognition • Smart digital lockers • Cashless payments • Real-time class booking • Advanced analytics dashboard
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-12 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.4s' }}>
            <Button 
              onClick={() => onLogin('member')}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-7 text-xl group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all"
            >
              <Play className="mr-3 h-6 w-6" />
              Experience Demo
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              onClick={() => onLogin('admin')}
              size="lg"
              variant="outline"
              className="border-white/20 text-[rgb(0,0,0)] hover:bg-white/10 px-10 py-7 text-xl backdrop-blur-sm hover:border-white/40 transition-all bg-[rgb(255,255,255)]"
            >
              Admin Portal
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-8 text-white/60 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>No Setup Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-400" />
              <span>Bank-Level Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              <span>Live in 48 Hours</span>
            </div>
          </div>

          <Button
            onClick={() => onNavigate('contact')}
            size="lg"
            variant="outline"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-7 text-xl group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all mt-4 mb-4"
          >
            <Mail className="mr-2 h-5 w-5" />
            Contact Us
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white/40" />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative py-16 px-4 bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl text-white mb-2">10K+</div>
            <p className="text-white/50">Active Members Daily</p>
          </div>
          <div className="text-center">
            <div className="text-5xl text-white mb-2">99.9%</div>
            <p className="text-white/50">System Uptime</p>
          </div>
          <div className="text-center">
            <div className="text-5xl text-white mb-2">2 sec</div>
            <p className="text-white/50">Avg Check-in Time</p>
          </div>
          <div className="text-center">
            <div className="text-5xl text-white mb-2">500+</div>
            <p className="text-white/50">Gyms Worldwide</p>
          </div>
        </div>
      </div>

      {/* Problem & Solution Section */}
      <div className="relative py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-red-500/20 text-red-300 border-red-500/30 mb-4">The Problem</Badge>
            <h2 className="text-5xl text-white mb-6">Traditional Gyms Are Stuck in the Past</h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">Long queues, lost key cards, manual payments, and paper-based class bookings create friction and reduce member satisfaction.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="bg-white/5 border-red-500/20 backdrop-blur-sm p-8">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-xl text-white mb-3">Slow Check-ins</h3>
              <p className="text-white/60">Members wait 5-10 minutes during peak hours. Physical cards get lost or forgotten.</p>
            </Card>

            <Card className="bg-white/5 border-red-500/20 backdrop-blur-sm p-8">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-xl text-white mb-3">Locker Hassles</h3>
              <p className="text-white/60">Lost keys, occupied lockers, no real-time availability. Staff spends hours managing.</p>
            </Card>

            <Card className="bg-white/5 border-red-500/20 backdrop-blur-sm p-8">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                <CreditCard className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-xl text-white mb-3">Manual Payments</h3>
              <p className="text-white/60">Cash handling, reconciliation errors, no spending insights for members.</p>
            </Card>
          </div>

          <div className="text-center mb-12">
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4">The PulseFit Solution</Badge>
            <h2 className="text-5xl text-white mb-6">Everything Automated. Everything Digital.</h2>
          </div>
        </div>
      </div>

      {/* Comprehensive Feature Showcase - Check-in System */}
      <div className="relative py-32 px-4 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <div className="order-2 md:order-1">
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 mb-4">Feature #1</Badge>
              <h2 className="text-5xl text-white mb-6">Smart Check-In System</h2>
              <p className="text-xl text-white/70 mb-8">
                Enter your facility in under 2 seconds with our multi-modal access control system. No cards, no hassle.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
                    <QrCode className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">QR Code Scanning</h3>
                    <p className="text-white/60">Unique QR codes generated for each member. Scan at any entrance kiosk for instant access.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
                    <Camera className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Facial Recognition</h3>
                    <p className="text-white/60">AI-powered face detection for hands-free entry. Privacy-first with encrypted biometric data.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
                    <Nfc className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">NFC Tap-to-Enter</h3>
                    <p className="text-white/60">Use your smartphone or smartwatch for contactless access via NFC technology.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Real-time Analytics</h3>
                    <p className="text-white/60">Track peak hours, member attendance patterns, and facility occupancy in real-time.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">1.8s</div>
                  <div className="text-white/50">Avg. Entry</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">24/7</div>
                  <div className="text-white/50">Access</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">99.99%</div>
                  <div className="text-white/50">Accuracy</div>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1741478551723-4b7ce95cf395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBzY2FubmluZyUyMHFyJTIwY29kZSUyMGd5bXxlbnwxfHx8fDE3NjI5MTg2MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="QR Code Scanning"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Floating UI Elements */}
                <div className="absolute top-6 left-6 right-6">
                  <Card className="bg-white/10 backdrop-blur-md border-white/20 p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-green-400" />
                      </div>
                      <div>
                        <div className="text-white">Check-in Successful</div>
                        <div className="text-white/60">Welcome back, Alex!</div>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="grid grid-cols-3 gap-3">
                    <Card className="bg-white/10 backdrop-blur-md border-white/20 p-3 text-center">
                      <div className="text-2xl text-white mb-1">142</div>
                      <div className="text-xs text-white/60">Today</div>
                    </Card>
                    <Card className="bg-white/10 backdrop-blur-md border-white/20 p-3 text-center">
                      <div className="text-2xl text-white mb-1">68%</div>
                      <div className="text-xs text-white/60">Capacity</div>
                    </Card>
                    <Card className="bg-white/10 backdrop-blur-md border-white/20 p-3 text-center">
                      <div className="text-2xl text-white mb-1">1.9s</div>
                      <div className="text-xs text-white/60">Avg Time</div>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Smart Locker System */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1689007657910-544b2dea3bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBsb2NrZXIlMjByb29tfGVufDF8fHx8MTc2MjkxODI0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Smart Lockers"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Interactive Locker Map Overlay */}
                <div className="absolute inset-6 flex items-center justify-center">
                  <Card className="bg-slate-950/90 backdrop-blur-md border-white/20 p-6 max-w-md">
                    <h4 className="text-xl text-white mb-4">Locker #142 - Available</h4>
                    <div className="grid grid-cols-8 gap-1 mb-4">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <div
                          key={i}
                          className={`aspect-square rounded ${
                            i === 14 ? 'bg-purple-500 ring-2 ring-purple-400' :
                            i % 3 === 0 ? 'bg-green-500/50' : 'bg-white/20'
                          }`}
                        />
                      ))}
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                      <Lock className="h-4 w-4 mr-2" />
                      Reserve Locker #142
                    </Button>
                  </Card>
                </div>
              </div>
            </div>

            <div>
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 mb-4">Feature #2</Badge>
              <h2 className="text-5xl text-white mb-6">Digital Locker Management</h2>
              <p className="text-xl text-white/70 mb-8">
                App-controlled lockers with real-time availability. No more keys, no more hassle.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Interactive Map</h3>
                    <p className="text-white/60">Visual locker map shows real-time availability across all sections. Find and reserve in seconds.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
                    <Smartphone className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">App-Controlled Access</h3>
                    <p className="text-white/60">Unlock your locker directly from your phone. No physical keys or combinations to remember.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
                    <Bell className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Smart Notifications</h3>
                    <p className="text-white/60">Get alerts when you forget to close your locker or when your reservation expires.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Auto-Release</h3>
                    <p className="text-white/60">Lockers automatically release 4 hours after reservation or manual release via app.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">200+</div>
                  <div className="text-white/50">Lockers</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">3 Sizes</div>
                  <div className="text-white/50">Options</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">0</div>
                  <div className="text-white/50">Lost Keys</div>
                </div>
              </div>
            </div>
          </div>

          {/* Cashless Payment System */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <div className="order-2 md:order-1">
              <Badge className="bg-pink-500/20 text-pink-300 border-pink-500/30 mb-4">Feature #3</Badge>
              <h2 className="text-5xl text-white mb-6">Cashless Payment System</h2>
              <p className="text-xl text-white/70 mb-8">
                Digital wallet integrated throughout your facility. Members tap and pay for everything.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center flex-shrink-0">
                    <CreditCard className="h-6 w-6 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Digital Wallet</h3>
                    <p className="text-white/60">Members load funds once, use everywhere. Smoothies, supplements, merchandise, personal training.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center flex-shrink-0">
                    <Scan className="h-6 w-6 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Tap-to-Pay Kiosks</h3>
                    <p className="text-white/60">Place payment terminals at juice bars, pro shops, and service desks. Instant transactions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-6 w-6 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Spending Insights</h3>
                    <p className="text-white/60">Members see spending analytics. Gyms get detailed revenue reports and trend analysis.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Loyalty Rewards</h3>
                    <p className="text-white/60">Automatic points on every purchase. Redeem for discounts, free classes, or merchandise.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">0.5s</div>
                  <div className="text-white/50">Transaction</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">0%</div>
                  <div className="text-white/50">Cash Errors</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">+35%</div>
                  <div className="text-white/50">Revenue</div>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1675897275724-202ce4be4f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwc2hha2UlMjBzbW9vdGhpZXxlbnwxfHx8fDE3NjI5MTgyNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Payment System"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Payment UI Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <Card className="bg-slate-950/90 backdrop-blur-md border-white/20 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-white/60 mb-1">Balance</div>
                        <div className="text-4xl text-white">$45.50</div>
                      </div>
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center">
                        <CreditCard className="h-8 w-8 text-pink-400" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 p-3 rounded-lg bg-white/10 text-center">
                        <div className="text-white">Protein Shake</div>
                        <div className="text-white/60">$6.50</div>
                      </div>
                      <Button className="bg-gradient-to-r from-pink-600 to-pink-700 text-white">
                        Pay Now
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>

          {/* Class Booking System */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1630415187908-39d6d209b15c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm91cCUyMGZpdG5lc3MlMjBjbGFzc3xlbnwxfHx8fDE3NjI4NzEwNTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fitness Classes"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Class Cards Overlay */}
                <div className="absolute bottom-6 left-6 right-6 space-y-3">
                  <Card className="bg-slate-950/90 backdrop-blur-md border-white/20 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center">
                          <Dumbbell className="h-6 w-6 text-green-400" />
                        </div>
                        <div>
                          <div className="text-white">HIIT Training</div>
                          <div className="text-white/60">Today, 6:00 PM</div>
                        </div>
                      </div>
                      <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                        3 spots
                      </Badge>
                    </div>
                  </Card>

                  <Card className="bg-slate-950/90 backdrop-blur-md border-white/20 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center">
                          <Users className="h-6 w-6 text-purple-400" />
                        </div>
                        <div>
                          <div className="text-white">Yoga Flow</div>
                          <div className="text-white/60">Tomorrow, 7:00 AM</div>
                        </div>
                      </div>
                      <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                        8 spots
                      </Badge>
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            <div>
              <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4">Feature #4</Badge>
              <h2 className="text-5xl text-white mb-6">Real-Time Class Booking</h2>
              <p className="text-xl text-white/70 mb-8">
                Book, cancel, and manage class reservations from anywhere. No more paper sign-ups.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Live Schedule</h3>
                    <p className="text-white/60">See all classes, instructors, and availability in real-time. Book with one tap.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center flex-shrink-0">
                    <Bell className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Smart Reminders</h3>
                    <p className="text-white/60">Get notifications 1 hour before class. Never miss your favorite instructor.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Waitlist Management</h3>
                    <p className="text-white/60">Auto-join waitlist for full classes. Get instant notification when spot opens.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center flex-shrink-0">
                    <Star className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Ratings & Reviews</h3>
                    <p className="text-white/60">Members rate classes and instructors. Help others discover the best experiences.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">50+</div>
                  <div className="text-white/50">Daily Classes</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">95%</div>
                  <div className="text-white/50">Fill Rate</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl text-white mb-1">4.8★</div>
                  <div className="text-white/50">Avg Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Dashboard Section */}
      <div className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30 mb-4">For Gym Owners</Badge>
            <h2 className="text-5xl text-white mb-6">Powerful Admin Dashboard</h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              Get complete visibility into your facility operations. Real-time analytics, member management, and business insights.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl text-white mb-3">Real-Time Analytics</h3>
              <p className="text-white/60 mb-4">Live dashboards showing check-ins, revenue, class attendance, and facility occupancy.</p>
              <ul className="space-y-2 text-white/50">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Member attendance trends</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Revenue by category</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Peak hours analysis</span>
                </li>
              </ul>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-xl text-white mb-3">Member Management</h3>
              <p className="text-white/60 mb-4">Complete member database with activity history, spending patterns, and engagement metrics.</p>
              <ul className="space-y-2 text-white/50">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Member profiles & history</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Membership renewals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Engagement scoring</span>
                </li>
              </ul>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="text-xl text-white mb-3">Access Control</h3>
              <p className="text-white/60 mb-4">Manage staff permissions, monitor facility access, and control security settings.</p>
              <ul className="space-y-2 text-white/50">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Role-based permissions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Access logs & alerts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Security monitoring</span>
                </li>
              </ul>
            </Card>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1667892702886-a93444e752f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjByZWNlcHRpb24lMjBkZXNrfGVufDF8fHx8MTc2MjkxODYyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Admin Dashboard"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            
            {/* Dashboard Stats Overlay */}
            <div className="absolute inset-6">
              <div className="grid grid-cols-4 gap-4">
                <Card className="bg-slate-950/80 backdrop-blur-md border-white/20 p-4">
                  <div className="text-white/60 mb-1">Today's Check-ins</div>
                  <div className="text-3xl text-white">487</div>
                  <div className="text-green-400 text-sm">↑ 12%</div>
                </Card>
                <Card className="bg-slate-950/80 backdrop-blur-md border-white/20 p-4">
                  <div className="text-white/60 mb-1">Revenue</div>
                  <div className="text-3xl text-white">$2.8K</div>
                  <div className="text-green-400 text-sm">↑ 8%</div>
                </Card>
                <Card className="bg-slate-950/80 backdrop-blur-md border-white/20 p-4">
                  <div className="text-white/60 mb-1">Occupancy</div>
                  <div className="text-3xl text-white">68%</div>
                  <div className="text-white/40 text-sm">342/500</div>
                </Card>
                <Card className="bg-slate-950/80 backdrop-blur-md border-white/20 p-4">
                  <div className="text-white/60 mb-1">Classes</div>
                  <div className="text-3xl text-white">18</div>
                  <div className="text-white/40 text-sm">Today</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="relative py-32 px-4 bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl text-white mb-6">Enterprise-Grade Technology</h2>
            <p className="text-xl text-white/60">Built on modern, scalable infrastructure</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <Wifi className="h-10 w-10 text-purple-400 mb-4" />
              <h3 className="text-xl text-white mb-2">Cloud-Based</h3>
              <p className="text-white/60">99.99% uptime SLA. Automatic updates. No hardware maintenance.</p>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <Shield className="h-10 w-10 text-blue-400 mb-4" />
              <h3 className="text-xl text-white mb-2">Bank-Level Security</h3>
              <p className="text-white/60">AES-256 encryption. PCI DSS compliant. SOC 2 certified.</p>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <Database className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-xl text-white mb-2">Scalable</h3>
              <p className="text-white/60">Handles 10K+ members. Unlimited locations. Real-time sync.</p>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <RefreshCw className="h-10 w-10 text-pink-400 mb-4" />
              <h3 className="text-xl text-white mb-2">API Integration</h3>
              <p className="text-white/60">Connect to CRM, accounting, marketing tools. Custom integrations.</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="relative py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl text-white mb-6">Why Gyms Choose PulseFit</h2>
            <p className="text-xl text-white/60">Measurable results for your business</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-purple-600/10 to-purple-700/10 border-purple-500/20 backdrop-blur-sm p-8">
              <TrendingUp className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-2xl text-white mb-4">Increase Revenue</h3>
              <p className="text-white/70 mb-6">
                35% average increase in ancillary revenue. Members spend more when payments are frictionless. Reduce cash handling errors by 100%.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-purple-400 mb-1">+35%</div>
                  <div className="text-white/60">Revenue Growth</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-purple-400 mb-1">$12K</div>
                  <div className="text-white/60">Avg. Monthly</div>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-blue-600/10 to-blue-700/10 border-blue-500/20 backdrop-blur-sm p-8">
              <Clock className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-2xl text-white mb-4">Save Time</h3>
              <p className="text-white/70 mb-6">
                Reduce front desk workload by 70%. Automated check-ins, class bookings, and locker management free up staff for member engagement.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-blue-400 mb-1">-70%</div>
                  <div className="text-white/60">Admin Work</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-blue-400 mb-1">20hrs</div>
                  <div className="text-white/60">Saved/Week</div>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-green-600/10 to-green-700/10 border-green-500/20 backdrop-blur-sm p-8">
              <Users className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-2xl text-white mb-4">Improve Retention</h3>
              <p className="text-white/70 mb-6">
                25% increase in member retention. Better experience leads to longer memberships. Track engagement and intervene before churn.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-green-400 mb-1">+25%</div>
                  <div className="text-white/60">Retention</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-green-400 mb-1">4.8★</div>
                  <div className="text-white/60">Satisfaction</div>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-pink-600/10 to-pink-700/10 border-pink-500/20 backdrop-blur-sm p-8">
              <BarChart3 className="h-12 w-12 text-pink-400 mb-4" />
              <h3 className="text-2xl text-white mb-4">Data-Driven Decisions</h3>
              <p className="text-white/70 mb-6">
                Make informed decisions with real-time analytics. Identify peak hours, popular classes, and member behavior patterns.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-pink-400 mb-1">100+</div>
                  <div className="text-white/60">Metrics</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-3xl text-pink-400 mb-1">Real-time</div>
                  <div className="text-white/60">Updates</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Social Proof / Testimonials */}
      <div className="relative py-32 px-4 bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl text-white mb-6">Trusted by Industry Leaders</h2>
            <p className="text-xl text-white/60">Join 500+ gyms transforming their member experience</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-white/80 mb-6 italic">
                "PulseFit reduced our check-in times by 80%. Members love the convenience and we've seen a significant increase in ancillary revenue."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <span className="text-white">JD</span>
                </div>
                <div>
                  <div className="text-white">John Davis</div>
                  <div className="text-white/50">Owner, FitZone Elite</div>
                </div>
              </div>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-white/80 mb-6 italic">
                "The digital locker system alone paid for itself in 6 months. No more lost keys, no more complaints. It just works."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <span className="text-white">SM</span>
                </div>
                <div>
                  <div className="text-white">Sarah Mitchell</div>
                  <div className="text-white/50">GM, PowerHouse Gym</div>
                </div>
              </div>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-white/80 mb-6 italic">
                "The analytics dashboard gives us insights we never had before. We optimized our class schedule and saw 40% better attendance."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <span className="text-white">MC</span>
                </div>
                <div>
                  <div className="text-white">Mike Chen</div>
                  <div className="text-white/50">Director, Urban Fitness</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl text-white mb-6">Ready to Transform Your Gym?</h2>
          <p className="text-2xl text-white/70 mb-12">
            Join hundreds of gyms delivering world-class member experiences with PulseFit
          </p>
          
          <div className="flex flex-wrap gap-6 justify-center mb-12">
            <Button 
              onClick={() => onLogin('member')}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-12 py-8 text-2xl group shadow-2xl shadow-purple-500/25"
            >
              <Play className="mr-3 h-7 w-7" />
              Try Live Demo
              <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              onClick={() => onLogin('admin')}
              size="lg"
              variant="outline"
              className="border-white/20 text-[rgb(0,0,0)] hover:bg-white/10 px-12 py-8 text-2xl backdrop-blur-sm"
            >
              View Admin Dashboard
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 text-white/60">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Setup in 48 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Cancel anytime</span>
            </div>
          </div>
          <Button
            onClick={() => onNavigate('contact')}
            size="lg"
            variant="outline"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-7 text-xl group shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all mt-4 mb-4"
          >
            <Mail className="mr-2 h-5 w-5" />
            Contact Us
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="relative py-12 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl text-white mb-4">
            PULSE<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">FIT</span>
          </h3>
          <p className="text-white/50 mb-6">The Future of Fitness Management</p>
          
          
          
          <p className="text-white/40">© 2025 PulseFit by Hetal Ganatra. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}