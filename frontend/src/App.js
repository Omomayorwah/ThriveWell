import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard/Dashboard';
import MoodTracker from './components/Mood/MoodTracker';
import SkillTrees from './components/Skills/SkillTrees';
import ProfessionalDashboard from './components/Professional/ProfessionalDashboard';
import Layout from './components/Layout/Layout';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/*" element={<ProtectedRoutes />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

function ProtectedRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={
          user.userType === 'professional' ? 
          <ProfessionalDashboard /> : 
          <Dashboard />
        } />
        <Route path="/mood" element={<MoodTracker />} />
        <Route path="/skills" element={<SkillTrees />} />
        <Route path="/professional" element={<ProfessionalDashboard />} />
      </Routes>
    </Layout>
  );
}

export default App;
