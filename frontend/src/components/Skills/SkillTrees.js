import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { ChevronLeft, ChevronRight, Lock, Star, Activity, Brain, Heart, Users, DollarSign } from 'lucide-react';
import api from '../../services/api';

function SkillTrees() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      const skillsData = await api.getSkills();
      setSkills(skillsData);
    } catch (error) {
      console.error('Failed to load skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      physical: Activity,
      mental: Brain,
      emotional: Heart,
      sexual: Users,
      practical: DollarSign
    };
    const Icon = icons[category] || Brain;
    return <Icon className="w-4 h-4" />;
  };

  const getCategoryColor = (category) => {
    const colors = {
      physical: 'bg-green-500',
      mental: 'bg-blue-500',
      emotional: 'bg-purple-500',
      sexual: 'bg-pink-500',
      practical: 'bg-orange-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  const handleUpgrade = async () => {
    try {
      await api.updateSubscription('premium');
      updateUser({ ...user, subscription: 'premium' });
    } catch (error) {
      console.error('Failed to upgrade subscription:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <button 
          onClick={() => navigate('/')} 
          className="text-blue-600 hover:text-blue-700"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">Skill Trees</h2>
      </div>

      <div className="space-y-4">
        {skills.map(skill => {
          const isLocked = skill.isPremium && user.subscription === 'free';
          const userProgress = user.skillTrees?.find(st => st.skillId === skill._id)?.progress || 0;
          
          return (
            <div key={skill._id} className="bg-white rounded-xl p-4 shadow-sm border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded ${getCategoryColor(skill.category)} text-white`}>
                    {getCategoryIcon(skill.category)}
                  </div>
                  <div>
                    <h3 className="font-semibold flex items-center space-x-2">
                      <span>{skill.name}</span>
                      {skill.isPremium && (
                        <Star className="w-4 h-4 text-yellow-500" />
                      )}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {userProgress}% complete • {Math.floor(userProgress / 10)} lessons done
                    </p>
                  </div>
                </div>
                
                {isLocked ? (
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Lock className="w-4 h-4" />
                    <span className="text-sm">Premium</span>
                  </div>
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </div>
              
              <div className="mb-2">
                <p className="text-sm text-gray-600 mb-2">{skill.description}</p>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full ${getCategoryColor(skill.category)} transition-all duration-500`}
                  style={{ width: `${userProgress}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{skill.lessons?.length || 0} lessons</span>
                <span>{skill.difficulty}</span>
              </div>

              {isLocked && (
                <div className="text-sm text-orange-600 bg-orange-50 p-2 rounded mt-2">
                  Upgrade to ThriveWell Premium to unlock this skill tree
                </div>
              )}
            </div>
          );
        })}
      </div>

      {user.subscription === 'free' && (
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white text-center">
          <Star className="w-8 h-8 mx-auto mb-3" />
          <h3 className="text-xl font-bold mb-2">Unlock Your Full Potential</h3>
          <p className="mb-4 opacity-90">
            Get access to all skill trees, professional support, and unlimited content
          </p>
          <button 
            onClick={handleUpgrade}
            className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Upgrade to Premium - ₦3,000/month
          </button>
        </div>
      )}
    </div>
  );
}

export default SkillTrees;
