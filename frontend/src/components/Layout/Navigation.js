import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Activity, Heart, BookOpen, Users, MessageCircle, Settings } from 'lucide-react';

function Navigation() {
  const location = useLocation();
  const { user } = useAuth();
  
  const isActive = (path) => location.pathname === path;

  const basicUserNavItems = [
    { path: '/', icon: Activity, label: 'Dashboard' },
    { path: '/mood', icon: Heart, label: 'Mood' },
    { path: '/skills', icon: BookOpen, label: 'Skills' },
    { path: '/community', icon: Users, label: 'Community' },
    { path: '/support', icon: MessageCircle, label: 'Support' },
  ];

  const professionalNavItems = [
    { path: '/', icon: Activity, label: 'Dashboard' },
    { path: '/clients', icon: Users, label: 'Clients' },
    { path: '/content', icon: BookOpen, label: 'Content' },
    { path: '/community', icon: MessageCircle, label: 'Moderate' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const navItems = user?.userType === 'professional' ? professionalNavItems : basicUserNavItems;

  return (
    <div className="bg-white border-t border-gray-200 px-4 py-2 fixed bottom-0 left-0 right-0 max-w-md mx-auto">
      <div className="flex justify-around">
        {navItems.map(({ path, icon: Icon, label }) => (
          <Link
            key={path}
            to={path}
            className={`flex flex-col items-center space-y-1 p-2 ${
              isActive(path) ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Navigation;
