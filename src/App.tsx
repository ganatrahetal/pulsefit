import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { MemberDashboard } from './components/MemberDashboard';
import { CheckInSystem } from './components/CheckInSystem';
import { LockerSystem } from './components/LockerSystem';
import { PaymentSystem } from './components/PaymentSystem';
import { ClassBooking } from './components/ClassBooking';
import { AdminDashboard } from './components/AdminDashboard';
import { PersonalTraining } from './components/PersonalTraining';
import { NutritionTracking } from './components/NutritionTracking';
import { WorkoutTracking } from './components/WorkoutTracking';
import { AchievementSystem } from './components/AchievementSystem';
import { MemberProfile } from './components/MemberProfile';
import { ContactUs } from './components/ContactUs';

type View = 'home' | 'dashboard' | 'checkin' | 'lockers' | 'payment' | 'classes' | 'admin' | 'training' | 'nutrition' | 'workouts' | 'achievements' | 'profile' | 'contact';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'member' | 'admin'>('member');

  const handleLogin = (role: 'member' | 'admin' = 'member') => {
    setIsLoggedIn(true);
    setUserRole(role);
    setCurrentView(role === 'admin' ? 'admin' : 'dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('home');
  };

  const navigateTo = (view: View) => {
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {currentView === 'home' && (
        <HomePage onLogin={handleLogin} onNavigate={navigateTo} />
      )}
      {currentView === 'dashboard' && isLoggedIn && (
        <MemberDashboard onNavigate={navigateTo} onLogout={handleLogout} />
      )}
      {currentView === 'checkin' && isLoggedIn && (
        <CheckInSystem onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'lockers' && isLoggedIn && (
        <LockerSystem onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'payment' && isLoggedIn && (
        <PaymentSystem onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'classes' && isLoggedIn && (
        <ClassBooking onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'admin' && isLoggedIn && userRole === 'admin' && (
        <AdminDashboard onNavigate={navigateTo} onLogout={handleLogout} />
      )}
      {currentView === 'training' && isLoggedIn && (
        <PersonalTraining onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'nutrition' && isLoggedIn && (
        <NutritionTracking onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'workouts' && isLoggedIn && (
        <WorkoutTracking onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'achievements' && isLoggedIn && (
        <AchievementSystem onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'profile' && isLoggedIn && (
        <MemberProfile onNavigate={navigateTo} onBack={() => navigateTo('dashboard')} />
      )}
      {currentView === 'contact' && (
        <ContactUs onBack={() => navigateTo('home')} />
      )}
    </div>
  );
}