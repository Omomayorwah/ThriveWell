import React from 'react';
import { Activity, Brain, Heart, Users, DollarSign } from 'lucide-react';

function ThriveScoreCard({ user }) {
  const pillars = [
    { name: 'Physical', score: user.thriveScore?.physical || 50, icon: Activity, category: 'physical' },
    { name: 'Mental', score: user.thriveScore?.mental || 50, icon: Brain, category: 'mental' },
    { name: 'Emotional', score: user.thriveScore?.emotional || 50, icon: Heart, category: 'emotional' },
    { name: 'Sexual', score: user.thriveScore?.sexual || 50, icon: Users, category: 'sexual' },
    { name: 'Practical', score: user.thriveScore?.practical || 50, icon: DollarSign, category: 'practical' }
  ];

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold">ThriveScore</h2>
          <p className="opacity-90">Your holistic wellness index</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold">{user.thriveScore?.overall || 50}</div>
          <div className="text-sm opacity-90">{user.streak || 0} day streak 🔥</div>
        </div>
      </div>
      
      <div className="grid grid-cols-5 gap-2">
        {pillars.map(pillar => (
          <div key={pillar.name} className="text-center">
            <div className="w-full h-2 bg-white/20 rounded-full mb-1">
              <div 
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${pillar.score}%` }}
              />
            </div>
            <div className="text-xs mb-1">{pillar.name}</div>
            <div className="text-sm font-semibold">{pillar.score}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ThriveScoreCard;
