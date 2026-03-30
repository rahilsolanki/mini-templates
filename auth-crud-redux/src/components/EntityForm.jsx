import React from 'react';
import { useDispatch } from 'react-redux';
import { addEntity, editEntity } from '../store/entitySlice';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const EntityForm = ({ currentItem, clearEdit }) => {
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      title: currentItem?.title || '',
      description: currentItem?.description || '',
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      title: Yup.string()
        .max(100, 'Must be 100 characters or less')
        .required('Record title is required'),
      description: Yup.string()
        .max(500, 'Must be 500 characters or less')
        .required('Description is required'),
    }),
    onSubmit: (values) => {
      if (currentItem) {
        dispatch(editEntity({ id: currentItem.id, data: values }));
        clearEdit();
      } else {
        dispatch(addEntity(values));
        clearEdit();
      }
    },
  });

  return (
    <div className="relative">
      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Record Title</label>
          <input 
            id="title"
            name="title"
            type="text" 
            placeholder="e.g. System Alpha-7" 
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.title}
            className={`block w-full px-4 py-4 rounded-2xl border ${formik.touched.title && formik.errors.title ? 'border-red-500 bg-red-50/30' : 'border-gray-200 bg-gray-50/30'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder-gray-400 font-medium`}
          />
          {formik.touched.title && formik.errors.title && (
            <div className="text-red-500 text-xs mt-2 ml-2 font-semibold flex items-center">
              <span className="mr-1">⚠️</span> {formik.errors.title}
            </div>
          )}
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Detailed Description</label>
          <textarea 
            id="description"
            name="description"
            placeholder="Describe the metadata or purpose of this record..." 
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.description}
            className={`block w-full px-4 py-4 rounded-2xl border ${formik.touched.description && formik.errors.description ? 'border-red-500 bg-red-50/30' : 'border-gray-200 bg-gray-50/30'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder-gray-400 min-h-[140px] font-medium`}
          />
          {formik.touched.description && formik.errors.description && (
            <div className="text-red-500 text-xs mt-2 ml-2 font-semibold flex items-center">
              <span className="mr-1">⚠️</span> {formik.errors.description}
            </div>
          )}
        </div>
        
        <div className="flex gap-4 pt-4">
          <button 
            type="submit" 
            disabled={!formik.isValid || !formik.dirty}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-indigo-200 active:scale-[0.98] disabled:opacity-50 disabled:shadow-none"
          >
            {currentItem ? 'Update Record Settings' : 'Initialize New Record'}
          </button>
          
          <button 
            type="button" 
            onClick={clearEdit} 
            className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all active:scale-[0.98]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EntityForm;

