import React, { useState } from 'react';
import { Smile, Meh, Frown } from 'lucide-react';
import { analyzeEntry } from '../services/geminiService';
import { UserCategory, JournalEntry } from '../types';

interface DailyCheckInProps {
  category: UserCategory;
  onAnalysisComplete: (entry: JournalEntry) => void;
}

const DailyCheckIn: React.FC<DailyCheckInProps> = ({ category, onAnalysisComplete }) => {
  const [mood, setMood] = useState(5);
  const [journalText, setJournalText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = async () => {
    if (!journalText.trim()) return;

    setIsAnalyzing(true);
    try {
      const result = await analyzeEntry(journalText, mood, category);
      
      const newEntry: JournalEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        timestamp: Date.now(),
        mood,
        text: journalText,
        riskScore: result.riskScore,
        sentimentSummary: result.sentimentSummary,
        recommendations: result.recommendations,
      };

      onAnalysisComplete(newEntry);
    } catch (error) {
      console.error(error);
      setIsAnalyzing(false);
    }
  };

  const getMoodIcon = () => {
    if (mood >= 8) return <Smile className="w-16 h-16 text-green-500" />;
    if (mood >= 4) return <Meh className="w-16 h-16 text-yellow-500" />;
    return <Frown className="w-16 h-16 text-red-500" />;
  };

  const getMoodLabel = () => {
      if (mood >= 8) return "Great";
      if (mood >= 6) return "Good";
      if (mood >= 4) return "Okay";
      if (mood >= 2) return "Stressed";
      return "Distressed";
  }

  return (
    <div className="p-6 flex flex-col h-full pb-24 overflow-y-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Daily Check-In</h1>
      
      {/* Mood Slider */}
      <div className="bg-white rounded-3xl shadow-sm p-8 mb-6 flex flex-col items-center">
        <div className="mb-6 transform transition-all duration-300 scale-110">
            {getMoodIcon()}
        </div>
        <h2 className="text-xl font-semibold text-slate-700 mb-8">{getMoodLabel()}</h2>
        
        <input
          type="range"
          min="1"
          max="10"
          value={mood}
          onChange={(e) => setMood(parseInt(e.target.value))}
          className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="w-full flex justify-between mt-2 text-xs text-slate-400 font-medium">
          <span>Low</span>
          <span>High</span>
        </div>
      </div>

      {/* Journal Input */}
      <div className="flex-1 mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">How are you feeling today?</label>
        <textarea
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          placeholder={`Write about your day as a ${category}...`}
          className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none bg-white shadow-sm text-slate-700"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isAnalyzing || !journalText.trim()}
        className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${
          isAnalyzing || !journalText.trim()
            ? 'bg-slate-300 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {isAnalyzing ? (
          <>
            <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
            Analyzing Patterns...
          </>
        ) : (
          'Analyze & Save'
        )}
      </button>
    </div>
  );
};

export default DailyCheckIn;
