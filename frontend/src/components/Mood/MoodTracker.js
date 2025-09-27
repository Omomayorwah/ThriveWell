import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Brain, DollarSign, Activity } from 'lucide-react';
import api from '../../services/api';

function MoodTracker() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState('');
  const [intensity, setIntensity] = useState(5);
  const [entry, setEntry] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const moods = [
    { emoji: '😊', label: 'Happy', value: 'happy' },
    { emoji: '😔', label: 'Sad', value: 'sad' },
    { emoji: '😰', label: 'Stressed', value: 'stressed' },
    { emoji: '😴', label: 'Tired', value: 'tired' },
    { emoji: '😡', label: 'Angry', value: 'angry' },
    { emoji: '🤔', label: 'Confused', value: 'confused' },
    { emoji: '😨', label: 'Anxious', value: 'anxious' },
    { emoji: '🎉', label: 'Excited', value: 'excited' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMood) return;

    setLoading(true);
    try {
      const moodData = {
        mood: selectedMood,
        intensity,
        entry: entry.trim()
      };

      const result = await api.logMood(moodData);
      setSuggestions(result.aiSuggestions || []);
      
      // Reset form
      setSelectedMood('');
      setIntensity(5);
      setEntry('');
      
      // Show success message or navigate
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error) {
      console.error('Failed to log mood:', error);
      alert('Failed to save mood entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getSuggestionIcon = (category) => {
    const icons = {
      mental: Brain,
      practical: DollarSign,
      physical: Activity
    };
    const Icon = icons[category] || Brain;
    return <Icon className="w-4 h-4" />;
  };

  const getSuggestionColor = (category) => {
    const colors = {
      mental: 'text-blue-500',
      practical: 'text-orange-500',
      physical: 'text-green-500'
    };
    return colors[category] || 'text-blue-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <button 
          onClick={() => navigate('/')} 
          className="text-blue-600 hover:text-blue-700"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">Mood Tracker</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">How are you feeling today?</h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-4 gap-3">
            {moods.map(mood => (
              <button
                key={mood.value}
                type="button"
                onClick={() => setSelectedMood(mood.value)}
                className={`p-3 rounded-xl border text-center transition-colors ${
                  selectedMood === mood.value 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-xl mb-1">{mood.emoji}</div>
                <div className="text-xs">{mood.label}</div>
              </button>
            ))}
          </div>

          {selectedMood && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Intensity (1-10)
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={intensity}
                  onChange={(e) => setIntensity(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Mild</span>
                  <span className="font-semibold">{intensity}</span>
                  <span>Intense</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What's on your mind? (Optional)
                </label>
                <textarea
                  value={entry}
                  onChange={(e) => setEntry(e.target.value)}
                  placeholder="Write about your day, feelings, or anything that comes to mind..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={4}
                  maxLength={2000}
                />
                <div className="text-xs text-gray-500 mt-1">
                  {entry.length}/2000 characters
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : 'Save Entry'}
              </button>
            </>
          )}
        </form>
      </div>

      {suggestions.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <h4 className="font-semibold text-orange-800 mb-2">💡 ThriveWell Suggestions</h4>
          <p className="text-orange-700 text-sm mb-3">
            Based on your mood, here are some integrated wellness actions:
          </p>
          <div className="space-y-2 text-sm">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-center space-x-2">
                <span className={getSuggestionColor(suggestion.category)}>
                  {getSuggestionIcon(suggestion.category)}
                </span>
                <span>{suggestion.suggestion}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MoodTracker;
