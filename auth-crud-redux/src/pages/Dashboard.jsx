import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import EntityList from '../components/EntityList';
import EntityForm from '../components/EntityForm';
import Modal from '../components/Modal';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => { dispatch(logout()); navigate('/login'); };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const clearEdit = () => {
    setEditingItem(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="space-y-8">
        <header className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100 ring-1 ring-gray-200/50">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl shadow-lg shadow-indigo-200">
              <span className="text-2xl">👋</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                Welcome, {user?.name || 'User'}!
              </h2>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Active Session: System Admin</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 sm:mt-0 px-8 py-3 bg-white border-2 border-red-50 text-red-600 hover:bg-red-50 font-bold rounded-2xl transition-all duration-200 active:scale-95 shadow-sm"
          >
            Logout Securely
          </button>
        </header>

        <main className="space-y-8">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-8 rounded-3xl shadow-2xl text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/20 transition-all"></div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">High-Performance Dashboard</h3>
                <p className="text-indigo-100 text-lg opacity-90 leading-relaxed max-w-2xl">
                  Manage your secure database records using a streamlined table interface. Add, update, or remove entries with immediate Redux state synchronization.
                </p>
              </div>
              <button
                onClick={handleAddNew}
                className="whitespace-nowrap bg-white text-indigo-600 font-black py-4 px-8 rounded-2xl shadow-xl hover:shadow-indigo-500/30 transition-all scale-100 hover:scale-[1.02] active:scale-95"
              >
                + Add New Record
              </button>
            </div>
          </div>

          <EntityList onEdit={handleEdit} />
        </main>

        <Modal
          isOpen={isModalOpen}
          onClose={clearEdit}
          title={editingItem ? 'Edit Existing Record' : 'Configure New Record'}
        >
          <EntityForm currentItem={editingItem} clearEdit={clearEdit} />
        </Modal>
      </div>
    </div>
  );
};

export default Dashboard;

