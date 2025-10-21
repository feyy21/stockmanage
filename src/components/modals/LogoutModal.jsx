import React, { useState } from 'react';
import { X } from 'lucide-react';
const LogoutModal = ({
  onClose,
  onConfirm
}) => {
  const [password, setPassword] = useState('');
  const handleSubmit = e => {
    e.preventDefault();
    // In a real app, we'd verify the password here
    // For now, we'll just proceed with logout
    onConfirm();
  };
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Confirm Logout</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Enter your password to confirm
            </label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Password" required />
          </div>
          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none">
              Logout
            </button>
          </div>
        </form>
      </div>
    </div>;
};
export default LogoutModal;