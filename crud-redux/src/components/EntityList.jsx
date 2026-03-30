import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEntities, removeEntity } from '../store/entitySlice';
import Modal from './Modal';

const EntityList = ({ onEdit }) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.entities);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => {
    dispatch(fetchEntities());
  }, [dispatch]);

  const handleDeleteTrigger = (id) => {
    setItemToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      dispatch(removeEntity(itemToDelete));
      setIsDeleteModalOpen(false);
      setItemToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setItemToDelete(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ring-1 ring-gray-200">
      <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight flex items-center">
          <span className="w-2 h-6 bg-indigo-600 rounded-full mr-3"></span>
          Managed Records
        </h3>
        <div className="flex items-center text-sm font-medium text-gray-500 bg-white px-3 py-1 rounded-lg border border-gray-200 shadow-sm">
          {items.length} Records Found
        </div>
      </div>
      
      <div className="overflow-x-auto">
        {items.length === 0 ? (
          <div className="p-12 text-center text-gray-500 bg-white">
            <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-dashed border-gray-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <p className="text-lg font-medium text-gray-600">No data found</p>
            <p className="text-sm text-gray-400 mt-1">Start by adding your first record above.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Title</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Description</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map((item) => (
                <tr key={item.id} className="group hover:bg-indigo-50/30 transition-colors duration-150">
                  <td className="px-8 py-5 whitespace-nowrap">
                    <span className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors uppercase tracking-wider">{item.title}</span>
                  </td>
                  <td className="px-8 py-5 max-w-md">
                    <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                  </td>
                  <td className="px-8 py-5 text-right whitespace-nowrap">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => onEdit(item)} 
                        className="inline-flex items-center p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-all active:scale-95 shadow-sm bg-white border border-indigo-100"
                        title="Edit Record"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => handleDeleteTrigger(item.id)} 
                        className="inline-flex items-center p-2 text-rose-600 hover:bg-rose-100 rounded-lg transition-all active:scale-95 shadow-sm bg-white border border-rose-100"
                        title="Delete Record"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal isOpen={isDeleteModalOpen} onClose={cancelDelete} title="Confirm Deletion">
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-rose-600 bg-rose-50 p-4 rounded-xl border border-rose-100 italic font-medium">
             <span className="text-2xl">⚠️</span>
             Deletion is permanent. Are you absolutely certain you want to purge this record?
          </div>
          <div className="flex gap-4">
            <button 
              onClick={confirmDelete}
              className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-rose-200 active:scale-[0.98]"
            >
              Purge Record
            </button>
            <button 
              onClick={cancelDelete}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-6 rounded-2xl transition-all active:scale-[0.98]"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EntityList;
