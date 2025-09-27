import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import ThriveScoreCard from './ThriveScoreCard';
import DailyTasks from './DailyTasks';
import QuickActions from './QuickActions';
import { Star } from 'lucide-react';

function Dashboard() {
  const { user, updateUser } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const tasksData = await api.getDailyTasks();
      setTasks(tasksData);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskComplete = async (taskId) => {
    try {
      await api.completeTask(taskId);
      setTasks(tasks.map(task => 
        task._id === taskId 
          ? { ...task, completed: true, completedAt: new Date() }
          : task
      ));
      
      // Refresh user data to update thrive score
      const updatedProfile = await api.getProfile();
      updateUser(updatedProfile);
    } catch (error) {
      console.error('Failed to complete task:', error);
    }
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
      <ThriveScoreCard user={user} />
      
      <DailyTasks 
        tasks={tasks} 
        onTaskComplete={handleTaskComplete} 
      />
      
      <QuickActions />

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

export default Dashboard;
