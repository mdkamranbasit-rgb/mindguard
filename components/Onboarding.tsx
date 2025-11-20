import React from 'react';
import { UserCategory } from '../types';
import { CATEGORY_ICONS } from '../constants';

interface OnboardingProps {
  onComplete: (name: string, category: UserCategory) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<UserCategory | null>(null);

  const handleSubmit = () => {
    if (name.trim() && selectedCategory) {
      onComplete(name, selectedCategory);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Welcome to MindGuard AI</h1>
          <p className="text-slate-500">Your personalized mental health companion. Let's get to know you.</p>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">What should we call you?</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name or nickname"
            className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <div className="mb-10">
          <label className="block text-sm font-medium text-slate-700 mb-4">Which category describes you best?</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.values(UserCategory).map((category) => {
              const Icon = CATEGORY_ICONS[category];
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md scale-105'
                      : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-200 hover:bg-white'
                  }`}
                >
                  <Icon size={28} className={`mb-2 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span className="text-xs font-semibold text-center">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!name || !selectedCategory}
          className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all ${
            !name || !selectedCategory
              ? 'bg-slate-300 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl transform hover:-translate-y-1'
          }`}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
