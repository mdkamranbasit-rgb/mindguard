import React, { useState, useEffect } from 'react';
import { UserProfile, UserCategory, JournalEntry, ViewState } from './types';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import DailyCheckIn from './components/DailyCheckIn';
import MotivationHub from './components/MotivationHub';
import SupportChat from './components/SupportChat';
import { LayoutDashboard, PenTool, HeartHandshake, MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  // Load state from localStorage for persistence in demo
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('mindguard_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem('mindguard_entries');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  useEffect(() => {
    if (user) localStorage.setItem('mindguard_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('mindguard_entries', JSON.stringify(entries));
  }, [entries]);

  const handleOnboardingComplete = (name: string, category: UserCategory) => {
    setUser({ name, category, onboardingComplete: true });
    setCurrentView('dashboard');
  };

  const handleNewEntry = (entry: JournalEntry) => {
    setEntries(prev => [...prev, entry]);
    setCurrentView('dashboard');
  };

  if (!user) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard entries={entries} user={user} />;
      case 'checkin':
        return <DailyCheckIn category={user.category} onAnalysisComplete={handleNewEntry} />;
      case 'motivation':
        return <MotivationHub />;
      case 'chat':
        return <SupportChat category={user.category} />;
      default:
        return <Dashboard entries={entries} user={user} />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative">
      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative bg-[#f8fafc]">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <nav className="h-20 bg-white border-t border-slate-100 flex justify-around items-center px-2 absolute bottom-0 w-full z-50 pb-2">
        <NavButton 
            icon={LayoutDashboard} 
            label="Home" 
            active={currentView === 'dashboard'} 
            onClick={() => setCurrentView('dashboard')} 
        />
        <NavButton 
            icon={PenTool} 
            label="Check-In" 
            active={currentView === 'checkin'} 
            onClick={() => setCurrentView('checkin')} 
        />
        <div className="w-px h-8 bg-slate-100 mx-1"></div>
        <NavButton 
            icon={HeartHandshake} 
            label="Motivation" 
            active={currentView === 'motivation'} 
            onClick={() => setCurrentView('motivation')} 
        />
        <NavButton 
            icon={MessageCircle} 
            label="Support" 
            active={currentView === 'chat'} 
            onClick={() => setCurrentView('chat')} 
        />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ icon: any; label: string; active: boolean; onClick: () => void }> = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick} 
    className={`flex flex-col items-center justify-center w-16 h-16 rounded-2xl transition-all duration-200 ${active ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'}`}
  >
    <Icon size={24} className={`mb-1 ${active ? 'fill-indigo-100' : ''}`} />
    <span className="text-[10px] font-bold">{label}</span>
  </button>
);

export default App;
