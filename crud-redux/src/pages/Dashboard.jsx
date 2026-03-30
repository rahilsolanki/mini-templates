import React, { useState } from 'react';
import EntityList from '../components/EntityList';
import EntityForm from '../components/EntityForm';
import Modal from '../components/Modal';

const Dashboard = () => {
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
        <header className="flex flex-col sm:flex-row justify-between items-center bg-white p-8 rounded-3xl shadow-sm border border-gray-100 ring-1 ring-gray-200/50">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">CRUD Management</h2>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mt-1">Local Resource Administration</p>
          </div>
          <div className="mt-4 sm:mt-0 px-6 py-2 bg-indigo-50 text-indigo-700 font-bold rounded-xl border border-indigo-100">
            v2.4.0-Stable
          </div>
        </header>

        <main className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 p-8 rounded-3xl shadow-2xl text-white relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all"></div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">Resource Ecosystem</h3>
                <p className="text-indigo-100 text-lg opacity-90 leading-relaxed max-w-2xl">
                  This template demonstrates professional CRUD operations using simplified Redux Toolkit architecture and persistent local storage.
                </p>
              </div>
              <button
                onClick={handleAddNew}
                className="whitespace-nowrap bg-white text-indigo-700 font-black py-4 px-8 rounded-2xl shadow-xl hover:shadow-indigo-500/30 transition-all scale-100 hover:scale-[1.02] active:scale-95"
              >
                + Create New Resource
              </button>
            </div>
          </div>

          <EntityList onEdit={handleEdit} />
        </main>

        <Modal
          isOpen={isModalOpen}
          onClose={clearEdit}
          title={editingItem ? 'Update Operational Record' : 'Initialize New Resource'}
        >
          <EntityForm currentItem={editingItem} clearEdit={clearEdit} />
        </Modal>
      </div>
    </div>
  );
};

export default Dashboard;

