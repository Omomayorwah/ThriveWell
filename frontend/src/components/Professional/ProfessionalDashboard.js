import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Users, BookOpen, MessageCircle, Plus, TrendingUp } from 'lucide-react';
import api from '../../services/api';

function ProfessionalDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    activeClients: 0,
    contentCreated: 0,
    sessionsCompleted: 0,
    communitiesModerated: 0
  });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfessionalData();
  }, []);

  const loadProfessionalData = async () => {
    try {
      // In a real app, you'd have professional-specific API endpoints
      // For now, we'll use mock data
      setStats({
        activeClients: 23,
        contentCreated: 47,
        sessionsCompleted: 156,
        communitiesModerated: 3
      });

      setActivities([
        {
          id: 1,
          type: 'session',
          title: 'Client session completed',
          description: 'Youth anxiety support - 45 minutes',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          icon: MessageCircle,
          bgColor: 'bg-blue-50',
          iconColor: 'text-blue-600'
        },
        {
          id: 2,
          type: 'content',
          title: 'Content published',
          description: '"Managing Academic Stress" worksheet',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
          icon: Plus,
          bgColor: 'bg-green-50',
          iconColor: 'text-green-600'
        },
        {
          id: 3,
          type: 'community',
          title: 'Community moderated',
          description: '"Healthy Relationships" circle',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          icon: Users,
          bgColor: 'bg-purple-50',
          iconColor: 'text-purple-600'
        }
      ]);
    } catch (error) {
      console.error('Failed to load professional data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}d ago`;
    } else if (hours > 0) {
      return `${hours}h ago`;
    } else {
      return 'Just now';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* CompetenceScore */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 text-white">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold">CompetenceScore</h2>
            <p className="opacity-90">Your professional expertise rating</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{user.competenceScore || 85}</div>
            <div className="text-sm opacity-90">Licensed Therapist</div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          {[
            { name: 'Client Satisfaction', score: 92 },
            { name: 'Content Quality', score: 88 },
            { name: 'Engagement Rate', score: 85 }
          ].map(metric => (
            <div key={metric.name} className="text-center">
              <div className="text-lg font-bold">{metric.score}%</div>
              <div className="text-xs opacity-90">{metric.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <div className="flex items-center space-x-2 mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold">Active Clients</h3>
          </div>
          <div className="text-2xl font-bold">{stats.activeClients}</div>
          <div className="text-sm text-gray-600 flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span>+3 this week</span>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <div className="flex items-center space-x-2 mb-2">
            <BookOpen className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold">Content Created</h3>
          </div>
          <div className="text-2xl font-bold">{stats.contentCreated}</div>
          <div className="text-sm text-gray-600">5 pending review</div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-xl font-bold mb-4">Recent Activities</h3>
        <div className="space-y-3">
          {activities.map(activity => (
            <div key={activity.id} className={`flex items-center space-x-3 p-3 ${activity.bgColor} rounded-lg`}>
              <activity.icon className={`w-5 h-5 ${activity.iconColor}`} />
              <div className="flex-1">
                <div className="font-medium">{activity.title}</div>
                <div className="text-sm text-gray-600">{activity.description}</div>
              </div>
              <div className="text-sm text-gray-500">{formatTimeAgo(activity.timestamp)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-blue-50 hover:bg-blue-100 p-4 rounded-xl border border-blue-200 text-left transition-colors">
          <Plus className="w-6 h-6 text-blue-600 mb-2" />
          <div className="font-semibold">Create Content</div>
          <div className="text-sm text-gray-600">Add new skill tree content</div>
        </button>
        
        <button className="bg-green-50 hover:bg-green-100 p-4 rounded-xl border border-green-200 text-left transition-colors">
          <MessageCircle className="w-6 h-6 text-green-600 mb-2" />
          <div className="font-semibold">Schedule Session</div>
          <div className="text-sm text-gray-600">Book time with clients</div>
        </button>
      </div>
    </div>
  );
}

export default ProfessionalDashboard;
