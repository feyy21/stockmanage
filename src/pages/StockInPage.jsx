import React, { useState, useEffect } from 'react';
import { getProducts, getSuppliers, addStockIn, getStockIns, deleteStockIn, addAuditLog } from '../utils/mockData';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import DeleteConfirmModal from '../components/modals/DeleteConfirmModal';
const StockInPage = () => {
  const [stockIns, setStockIns] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentStockIn, setCurrentStockIn] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStockIns, setFilteredStockIns] = useState([]);
  const {
    currentUser
  } = useAuth();
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    qty: 1,
    supplier: '',
    date: new Date().toISOString().split('T')[0],
    receivedBy: currentUser?.username || ''
  });
  const [errors, setErrors] = useState({});
  useEffect(() => {
    loadData();
  }, []);
  useEffect(() => {
    filterStockIns();
  }, [stockIns, searchTerm]);
  const loadData = () => {
    setStockIns(getStockIns());
    setProducts(getProducts());
    setSuppliers(getSuppliers());
  };
  const filterStockIns = () => {
    if (!searchTerm) {
      setFilteredStockIns([...stockIns]);
      return;
    }
    const filtered = stockIns.filter(item => item.productName.toLowerCase().includes(searchTerm.toLowerCase()) || item.supplier.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredStockIns(filtered);
  };
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    // If product is selected, update the category
    if (name === 'productName') {
      const selectedProduct = products.find(p => p.name === value);
      if (selectedProduct) {
        setFormData(prev => ({
          ...prev,
          [name]: value,
          category: selectedProduct.category
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: value
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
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
    if (!formData.productName) {
      newErrors.productName = 'Product is required';
    }
    if (!formData.supplier) {
      newErrors.supplier = 'Supplier is required';
    }
    if (formData.qty <= 0) {
      newErrors.qty = 'Quantity must be greater than 0';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (validateForm()) {
      addStockIn(formData);
      addAuditLog({
        action: 'Add Stock In',
        details: `${currentUser.username} added stock in for ${formData.productName}, qty: ${formData.qty}`,
        userId: currentUser.id,
        timestamp: new Date()
      });
      setFormData({
        productName: '',
        category: '',
        qty: 1,
        supplier: '',
        date: new Date().toISOString().split('T')[0],
        receivedBy: currentUser?.username || ''
      });
      loadData();
    }
  };
  const handleDeleteClick = stockIn => {
    setCurrentStockIn(stockIn);
    setShowDeleteModal(true);
  };
  const handleDeleteConfirm = () => {
    if (currentStockIn) {
      deleteStockIn(currentStockIn.id);
      addAuditLog({
        action: 'Delete Stock In',
        details: `${currentUser.username} deleted stock in record for ${currentStockIn.productName}`,
        userId: currentUser.id,
        timestamp: new Date()
      });
      loadData();
      setShowDeleteModal(false);
    }
  };
  return <div className="space-y-6">
      <h1 className="text-2xl font-bold">Stock In</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Add New Stock</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product
              </label>
              <select name="productName" value={formData.productName} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.productName ? 'border-red-500' : 'border-gray-300'}`}>
                <option value="">Select Product</option>
                {products.map(product => <option key={product.id} value={product.name}>
                    {product.name}
                  </option>)}
              </select>
              {errors.productName && <p className="text-red-500 text-xs mt-1">{errors.productName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <input type="text" name="category" value={formData.category} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input type="number" name="qty" value={formData.qty} onChange={handleChange} min="1" className={`w-full px-3 py-2 border rounded-md ${errors.qty ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.qty && <p className="text-red-500 text-xs mt-1">{errors.qty}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supplier
              </label>
              <select name="supplier" value={formData.supplier} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.supplier ? 'border-red-500' : 'border-gray-300'}`}>
                <option value="">Select Supplier</option>
                {suppliers.map(supplier => <option key={supplier.id} value={supplier.name}>
                    {supplier.name}
                  </option>)}
              </select>
              {errors.supplier && <p className="text-red-500 text-xs mt-1">{errors.supplier}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.date ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Received By
              </label>
              <input type="text" name="receivedBy" value={formData.receivedBy} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100" />
            </div>
          </div>
          <div className="mt-4">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md flex items-center">
              <Plus size={18} className="mr-1" />
              Add Stock
            </button>
          </div>
        </form>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Stock In History</h2>
          <div className="relative w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input type="text" placeholder="Search stock records..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Qty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Supplier
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Received By
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStockIns.map(stockIn => <tr key={stockIn.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {stockIn.productName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{stockIn.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{stockIn.qty}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{stockIn.supplier}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(stockIn.date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{stockIn.receivedBy}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button onClick={() => handleDeleteClick(stockIn)} className="text-red-600 hover:text-red-900">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>)}
                {filteredStockIns.length === 0 && <tr>
                    <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                      No stock in records found
                    </td>
                  </tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showDeleteModal && <DeleteConfirmModal title="Delete Stock In Record" message={`Are you sure you want to delete this stock in record for ${currentStockIn?.productName}? This action cannot be undone.`} onConfirm={handleDeleteConfirm} onCancel={() => setShowDeleteModal(false)} />}
    </div>;
};
export default StockInPage;