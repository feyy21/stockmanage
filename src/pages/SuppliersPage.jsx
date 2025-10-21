import React, { useState, useEffect } from 'react';
import { getSuppliers, addSupplier, updateSupplier, deleteSupplier, addAuditLog } from '../utils/mockData';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import DeleteConfirmModal from '../components/modals/DeleteConfirmModal';
const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [filteredSuppliers, setFilteredSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentSupplier, setCurrentSupplier] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const {
    currentUser
  } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    phoneNumber: '',
    address: ''
  });
  const [errors, setErrors] = useState({});
  useEffect(() => {
    loadSuppliers();
  }, []);
  useEffect(() => {
    filterSuppliers();
  }, [suppliers, searchTerm]);
  const loadSuppliers = () => {
    const allSuppliers = getSuppliers();
    setSuppliers(allSuppliers);
  };
  const filterSuppliers = () => {
    if (!searchTerm) {
      setFilteredSuppliers([...suppliers]);
      return;
    }
    const filtered = suppliers.filter(supplier => supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) || supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredSuppliers(filtered);
  };
  const handleAddSupplier = () => {
    setCurrentSupplier(null);
    setFormData({
      name: '',
      contactPerson: '',
      phoneNumber: '',
      address: ''
    });
    setErrors({});
    setShowModal(true);
  };
  const handleEditSupplier = supplier => {
    setCurrentSupplier(supplier);
    setFormData({
      name: supplier.name,
      contactPerson: supplier.contactPerson,
      phoneNumber: supplier.phoneNumber,
      address: supplier.address
    });
    setErrors({});
    setShowModal(true);
  };
  const handleDeleteClick = supplier => {
    setCurrentSupplier(supplier);
    setShowDeleteModal(true);
  };
  const handleDeleteConfirm = () => {
    if (currentSupplier) {
      deleteSupplier(currentSupplier.id);
      addAuditLog({
        action: 'Delete Supplier',
        details: `${currentUser.username} deleted supplier: ${currentSupplier.name}`,
        userId: currentUser.id,
        timestamp: new Date()
      });
      loadSuppliers();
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
    if (!formData.name.trim()) {
      newErrors.name = 'Supplier name is required';
    }
    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = 'Contact person is required';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (validateForm()) {
      if (currentSupplier) {
        // Update existing supplier
        updateSupplier(currentSupplier.id, formData);
        addAuditLog({
          action: 'Update Supplier',
          details: `${currentUser.username} updated supplier: ${formData.name}`,
          userId: currentUser.id,
          timestamp: new Date()
        });
      } else {
        // Add new supplier
        addSupplier(formData);
        addAuditLog({
          action: 'Add Supplier',
          details: `${currentUser.username} added supplier: ${formData.name}`,
          userId: currentUser.id,
          timestamp: new Date()
        });
      }
      loadSuppliers();
      setShowModal(false);
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Suppliers</h1>
        <button onClick={handleAddSupplier} className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md flex items-center">
          <Plus size={18} className="mr-1" />
          Add Supplier
        </button>
      </div>
      <div className="flex justify-between items-center">
        <div className="relative w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input type="text" placeholder="Search suppliers..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" />
        </div>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Supplier Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact Person
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phone Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Address
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSuppliers.map(supplier => <tr key={supplier.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {supplier.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{supplier.contactPerson}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{supplier.phoneNumber}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{supplier.address}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button onClick={() => handleEditSupplier(supplier)} className="text-blue-600 hover:text-blue-900">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => handleDeleteClick(supplier)} className="text-red-600 hover:text-red-900">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>)}
              {filteredSuppliers.length === 0 && <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                    No suppliers found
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
                {currentSupplier ? 'Edit Supplier' : 'Add Supplier'}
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
                    Supplier Name
                  </label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Person
                  </label>
                  <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.contactPerson ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <textarea name="address" value={formData.address} onChange={handleChange} rows="3" className={`w-full px-3 py-2 border rounded-md ${errors.address ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none">
                  {currentSupplier ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>}
      {showDeleteModal && <DeleteConfirmModal title="Delete Supplier" message={`Are you sure you want to delete ${currentSupplier?.name}? This action cannot be undone.`} onConfirm={handleDeleteConfirm} onCancel={() => setShowDeleteModal(false)} />}
    </div>;
};
export default SuppliersPage;