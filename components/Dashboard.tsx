import React from 'react';
import { JournalEntry, UserProfile } from '../types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { AlertTriangle, CheckCircle, TrendingUp, Activity } from 'lucide-react';

interface DashboardProps {
  entries: JournalEntry[];
  user: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ entries, user }) => {
  // Calculate latest risk score
  const latestEntry = entries.length > 0 ? entries[entries.length - 1] : null;
  const currentRisk = latestEntry ? latestEntry.riskScore : 0;

  // Determine color based on risk
  const getRiskColor = (score: number) => {
    if (score < 30) return 'text-green-500';
    if (score < 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getRiskBg = (score: number) => {
    if (score < 30) return 'bg-green-100';
    if (score < 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const chartData = entries.map(e => ({
    date: new Date(e.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    risk: e.riskScore,
    mood: e.mood * 10 // Scale mood to 0-100 for comparison
  }));

  return (
    <div className="p-6 space-y-6 pb-24 animate-fade-in">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Hello, {user.name}</h1>
          <p className="text-slate-500 text-sm">Daily Insights for {user.category}</p>
        </div>
        <div className="bg-indigo-100 p-2 rounded-full">
          <Activity className="text-indigo-600" size={24} />
        </div>
      </header>

      {/* Risk Score Card */}
      <div className="bg-white rounded-3xl shadow-sm p-6 border border-slate-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-slate-500 font-medium text-sm uppercase tracking-wider">Mental Risk Score</h2>
            <p className="text-xs text-slate-400 mt-1">AI-Calculated based on patterns</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${getRiskBg(currentRisk)} ${getRiskColor(currentRisk)}`}>
             {currentRisk < 30 ? 'Healthy' : currentRisk < 60 ? 'Moderate' : 'Action Needed'}
          </div>
        </div>

        <div className="flex items-end gap-2 mt-2">
          <span className={`text-5xl font-bold ${getRiskColor(currentRisk)}`}>{currentRisk}</span>
          <span className="text-slate-400 text-lg mb-1">/ 100</span>
        </div>

        <div className="w-full bg-slate-100 h-3 rounded-full mt-6 overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ease-out ${currentRisk < 30 ? 'bg-green-500' : currentRisk < 60 ? 'bg-yellow-500' : 'bg-red-500'}`} 
            style={{ width: `${currentRisk}%` }}
          />
        </div>

        {latestEntry && (
          <div className="mt-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <p className="text-sm text-slate-700 italic">"{latestEntry.sentimentSummary}"</p>
          </div>
        )}
      </div>

      {/* Trends Chart */}
      <div className="bg-white rounded-3xl shadow-sm p-6 border border-slate-100">
        <h3 className="font-bold text-slate-800 mb-6">Mood vs. Stress Trend</h3>
        <div className="h-64 w-full">
          {entries.length < 2 ? (
             <div className="h-full flex flex-col items-center justify-center text-slate-400">
               <TrendingUp size={32} className="mb-2 opacity-50"/>
               <p>Not enough data yet.</p>
               <p className="text-xs">Complete more check-ins to see trends.</p>
             </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Area type="monotone" dataKey="risk" stroke="#ef4444" fillOpacity={1} fill="url(#colorRisk)" strokeWidth={2} name="Risk Score" />
                <Area type="monotone" dataKey="mood" stroke="#6366f1" fillOpacity={1} fill="url(#colorMood)" strokeWidth={2} name="Mood Score" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
      
      {/* Quick Actions */}
      {latestEntry && latestEntry.recommendations.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 px-2">Recommended for You</h3>
          {latestEntry.recommendations.map((rec, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-indigo-500 flex items-start gap-3">
              <CheckCircle className="text-indigo-500 shrink-0 mt-1" size={20} />
              <p className="text-sm text-slate-700">{rec}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
