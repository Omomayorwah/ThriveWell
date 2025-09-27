import React from 'react';
import { Activity, Brain, Heart, Users, DollarSign } from 'lucide-react';

function DailyTasks({ tasks, onTaskComplete }) {
  const getCategoryIcon = (category) => {
    const icons = {
      physical: Activity,
      mental: Brain,
      emotional: Heart,
      sexual: Users,
      practical: DollarSign
    };
    const Icon = icons[category] || Activity;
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

  if (!tasks.length) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border text-center">
        <h3 className="text-xl font-bold mb-2">Today's Thrive Plan</h3>
        <p className="text-gray-600">No tasks for today. Great job staying on track!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <h3 className="text-xl font-bold mb-4">Today's Thrive Plan</h3>
      <div className="space-y-3">
        {tasks.map(task => (
          <div key={task._id} className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onTaskComplete(task._id)}
              className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
            <div className="flex-1 flex items-center space-x-2">
              <div className={`p-1 rounded ${getCategoryColor(task.category)} text-white`}>
                {getCategoryIcon(task.category)}
              </div>
              <span className={task.completed ? 'line-through text-gray-500' : ''}>
                {task.title}
              </span>
            </div>
            {task.points && (
              <span className="text-sm text-gray-500">+{task.points}pts</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyTasks;
