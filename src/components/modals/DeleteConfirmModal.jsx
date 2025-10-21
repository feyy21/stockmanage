import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
const DeleteConfirmModal = ({
  title,
  message,
  onConfirm,
  onCancel
}) => {
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-red-600">{title}</h2>
          <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        <div className="flex items-center mb-4 text-red-600">
          <AlertTriangle size={24} className="mr-2" />
          <p>{message}</p>
        </div>
        <div className="flex justify-end space-x-3 mt-6">
          <button onClick={onCancel} className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none">
            Cancel
          </button>
          <button onClick={onConfirm} className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none">
            Delete
          </button>
        </div>
      </div>
    </div>;
};
export default DeleteConfirmModal;