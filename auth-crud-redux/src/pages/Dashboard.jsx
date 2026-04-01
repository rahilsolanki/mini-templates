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
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                Welcome, {user?.name || 'User'}!
              </h2>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">
                Role: <span className="text-indigo-600">{user?.role || 'Guest'}</span>
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 sm:mt-0 px-8 py-3 bg-white border-2 border-red-50 text-red-600 hover:bg-red-50 font-bold rounded-2xl transition-all duration-200 active:scale-95 shadow-sm"
          >
            Logout
          </button>
        </header>

        <main className="space-y-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/20 transition-all"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <button
              onClick={handleAddNew}
              className="whitespace-nowrap bg-white text-indigo-600 font-black py-4 px-8 rounded-2xl shadow-xl"
            >
              + Add New Record
            </button>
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

