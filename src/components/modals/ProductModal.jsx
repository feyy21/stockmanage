import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
const ProductModal = ({
  product,
  onSave,
  onClose
}) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'CPU',
    subCategory: '',
    stock: 0,
    price: 0
  });
  const [errors, setErrors] = useState({});
  const categories = ['CPU', 'RAM', 'ROM', 'OEM PC', 'WorkStation', 'Laptop', 'Monitor', 'Printer', 'Accessories'];
  const subCategories = {
    'OEM PC': ['Lenovo', 'Dell', 'HP', 'Other'],
    'WorkStation': ['Lenovo', 'Dell', 'HP', 'Other'],
    'Laptop': ['Lenovo', 'Dell', 'HP', 'Other'],
    'Monitor': ['Dell', 'HP', 'LG', 'Samsung', 'Other']
  };
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        category: product.category || 'CPU',
        subCategory: product.subCategory || '',
        stock: product.stock || 0,
        price: product.price || 0
      });
    }
  }, [product]);
  const hasSubCategories = category => {
    return subCategories[category] && subCategories[category].length > 0;
  };
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    // If changing category, reset subCategory if not applicable
    if (name === 'category' && !hasSubCategories(value)) {
      setFormData(prev => ({
        ...prev,
        [name]: value,
        subCategory: ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'stock' || name === 'price' ? parseFloat(value) : value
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
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }
    if (formData.stock < 0) {
      newErrors.stock = 'Stock cannot be negative';
    }
    if (formData.price < 0) {
      newErrors.price = 'Price cannot be negative';
    }
    if (hasSubCategories(formData.category) && !formData.subCategory) {
      newErrors.subCategory = 'Sub-category is required for this category';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {product ? 'Edit Product' : 'Add Product'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Name
              </label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                {categories.map(category => <option key={category} value={category}>
                    {category}
                  </option>)}
              </select>
            </div>
            {hasSubCategories(formData.category) && <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sub-Category
                </label>
                <select name="subCategory" value={formData.subCategory} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.subCategory ? 'border-red-500' : 'border-gray-300'}`}>
                  <option value="">Select Sub-Category</option>
                  {subCategories[formData.category].map(sub => <option key={sub} value={sub}>
                      {sub}
                    </option>)}
                </select>
                {errors.subCategory && <p className="text-red-500 text-xs mt-1">{errors.subCategory}</p>}
              </div>}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Stock
              </label>
              <input type="number" name="stock" value={formData.stock} onChange={handleChange} className={`w-full px-3 py-2 border rounded-md ${errors.stock ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500">$</span>
                </div>
                <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} className={`w-full pl-8 pr-3 py-2 border rounded-md ${errors.price ? 'border-red-500' : 'border-gray-300'}`} />
              </div>
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none">
              {product ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>;
};
export default ProductModal;