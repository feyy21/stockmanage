import React, { useState, useEffect } from 'react';
import { getUsers, addUser, updateUser, deleteUser, addAuditLog } from '../utils/mockData';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Search, Edit, Trash2, UserCheck } from 'lucide-react';
import DeleteConfirmModal from '../components/modals/DeleteConfirmModal';
const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const {
    currentUser: authUser
  } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    role: 'staff',
    gender: 'Male',
    phoneNumber: ''
  });
  const [errors, setErrors] = useState({});
  useEffect(() => {
    loadUsers();
  }, []);
  useEffect(() => {
    filterUsers();
  }, [users, searchTerm]);
  const loadUsers = () => {
    const allUsers = getUsers();
    setUsers(allUsers);
  };
  const filterUsers = () => {
    if (!searchTerm) {
      setFilteredUsers([...users]);
      return;
    }
    const filtered = users.filter(user => user.username.toLowerCase().includes(searchTerm.toLowerCase()) || user.role.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredUsers(filtered);
  };
  const handleAddUser = () => {
    setCurrentUser(null);
    setFormData({
      username: '',
      password: '',
      confirmPassword: '',
      role: 'staff',
      gender: 'Male',
      phoneNumber: ''
    });
    setErrors({});
    setShowModal(true);
  };
  const handleEditUser = user => {
    setCurrentUser(user);
    setFormData({
      username: user.username,
      password: '',
      confirmPassword: '',
      role: user.role,
      gender: user.gender,
      phoneNumber: user.phoneNumber
    });
    setErrors({});
    setShowModal(true);
  };
  const handleDeleteClick = user => {
    setCurrentUser(user);
    setShowDeleteModal(true);
  };
  const handleDeleteConfirm = () => {
    if (currentUser) {
      deleteUser(currentUser.id);
      addAuditLog({
        action: 'Delete User',
        details: `${authUser.username} deleted user: ${currentUser.username}`,
        userId: authUser.id,
        timestamp: new Date()
      });
      loadUsers();
      setShowDeleteModal(false);
    }
  };
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!currentUser) {
      // Only validate password for new users
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    } else if (formData.password) {
      // If editing and password is provided, validate it
      if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (validateForm()) {
      if (currentUser) {
        // Update existing user
        const userData = {
          ...formData
        };
        delete userData.confirmPassword;
        // If password is empty, don't update it
        if (!userData.password) {
          delete userData.password;
        }
        await updateUser(currentUser.id, userData);
        addAuditLog({
          action: 'Update User',
          details: `${authUser.username} updated user: ${formData.username}`,
          userId: authUser.id,
          timestamp: new Date()
        });
      } else {
        // Add new user
        const userData = {
          ...formData
        };
        delete userData.confirmPassword;
        await addUser(userData);
        addAuditLog({
          action: 'Add User',
          details: `${authUser.username} added user: ${formData.username}`,
          userId: authUser.id,
          timestamp: new Date()
        });
      }
      loadUsers();
      setShowModal(false);
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Users</h1>
        <button onClick={handleAddUser} className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md flex items-center">
          <Plus size={18} className="mr-1" />
          Add User
        </button>
      </div>
      <div className="flex justify-between items-center">
        <div className="relative w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input type="text" placeholder="Search users..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" />
        </div>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Username
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gender
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phone Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map(user => <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-600 flex items-center justify-center text-white mr-3">
                        {user.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="text-sm font-medium text-gray-900">
                        {user.username}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm ${user.role === 'admin' ? 'text-purple-700 font-semibold' : 'text-gray-900'}`}>
                      {user.role === 'admin' ? <div className="flex items-center">
                          <UserCheck size={16} className="mr-1" />
                          Administrator
                        </div> : 'Staff'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{user.gender}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{user.phoneNumber}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      {/* Don't allow editing or deleting the current user */}
                      {user.id !== authUser.id && <>
                          <button onClick={() => handleEditUser(user)} className="text-blue-600 hover:text-blue-900">
                            <Edit size={18} />
                          </button>
                          <button onClick={() => handleDeleteClick(user)} className="text-red-600 hover:text-red-900">
                            <Trash2 size={18} />
                          </button>
                        </>}
                    </div>
                  </td>
                </tr>)}
              {filteredUsers.length === 0 && <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                    No users found
                  </td>
                </tr>}
            </tbody>
          </table>
        </div>
      </div>
      {showModal && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                {currentUser ? 'Edit User' : 'Add User'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Username
                  </label>
                  <input type="text" name="username" value={formData.username} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.username ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {currentUser ? 'New Password (leave blank to keep current)' : 'Password'}
                  </label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.password ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select name="role" value={formData.role} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option value="staff">Staff</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none">
                  {currentUser ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>}
      {showDeleteModal && <DeleteConfirmModal title="Delete User" message={`Are you sure you want to delete user ${currentUser?.username}? This action cannot be undone.`} onConfirm={handleDeleteConfirm} onCancel={() => setShowDeleteModal(false)} />}
    </div>;
};
export default UsersPage;