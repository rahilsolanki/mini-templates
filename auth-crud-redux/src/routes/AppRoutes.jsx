import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import ProtectedRoute from '../components/ProtectedRoute';

const routes = [
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  { 
    path: '/login', 
    element: (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Login />
      </div>
    ) 
  },
  { 
    path: '/signup', 
    element: (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Signup />
      </div>
    ) 
  },
  { 
    path: '/dashboard', 
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ) 
  },
  { path: '*', element: <Navigate to="/" replace /> },
];

const AppRoutes = () => {
  return (
    <Routes>
      {routes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
};

export default AppRoutes;
