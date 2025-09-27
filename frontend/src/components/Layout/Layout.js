import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Navigation from './Navigation';

function Layout({ children }) {
  const location = useLocation();
  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  if (isAuthPage) {
    return children;
  }

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 p-4 pb-20">
        {children}
      </div>
      <Navigation />
    </div>
  );
}

export default Layout;
