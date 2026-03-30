import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-md space-y-4 sm:space-y-0 border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <button 
            onClick={handleLogout} 
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm"
          >
            Sign Out
          </button>
        </header>
        
        <main className="grid gap-6">
          <section className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Welcome back, {user?.name || 'User'}!</h2>
            <p className="text-gray-600">This is a secure dashboard protected by React Router and Redux state.</p>
          </section>

          <section className="bg-gray-800 p-8 rounded-xl shadow-xl text-indigo-300">
            <h3 className="text-lg font-medium text-white mb-4">Current User State (JSON)</h3>
            <div className="bg-gray-900 rounded-lg p-4 overflow-auto max-h-96">
              <pre className="text-sm font-mono text-green-400">{JSON.stringify(user, null, 2)}</pre>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
