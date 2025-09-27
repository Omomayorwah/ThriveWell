import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, BookOpen, Users, MessageCircle } from 'lucide-react';

function QuickActions() {
  const actions = [
    {
      to: '/mood',
      icon: Heart,
      title: 'Log Mood',
      description: 'Track your emotional state',
      bgColor: 'bg-blue-50 hover:bg-blue-100',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600'
    },
    {
      to: '/skills',
      icon: BookOpen,
      title: 'Skill Trees',
      description: 'Continue your growth',
      bgColor: 'bg-green-50 hover:bg-green-100',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600'
    },
    {
      to: '/community',
      icon: Users,
      title: 'Community',
      description: 'Connect with others',
      bgColor: 'bg-purple-50 hover:bg-purple-100',
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600'
    },
    {
      to: '/support',
      icon: MessageCircle,
      title: 'Get Support',
      description: 'Talk to a professional',
      bgColor: 'bg-orange-50 hover:bg-orange-100',
      borderColor: 'border-orange-200',
      iconColor: 'text-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {actions.map(action => (
        <Link
          key={action.to}
          to={action.to}
          className={`${action.bgColor} p-4 rounded-xl border ${action.borderColor} text-left transition-colors`}
        >
          <action.icon className={`w-6 h-6 ${action.iconColor} mb-2`} />
          <div className="font-semibold">{action.title}</div>
          <div className="text-sm text-gray-600">{action.description}</div>
        </Link>
      ))}
    </div>
  );
}

export default QuickActions;
