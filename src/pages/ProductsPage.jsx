import React, { useState, useEffect } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct, addAuditLog } from '../utils/mockData';
import { useAuth } from '../contexts/AuthContext';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import ProductModal from '../components/modals/ProductModal';
import DeleteConfirmModal from '../components/modals/DeleteConfirmModal';
const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const {
    currentUser,
    isAdmin
  } = useAuth();
  // Product categories
  const categories = ['All', 'CPU', 'RAM', 'ROM', 'OEM PC', 'WorkStation', 'Laptop', 'Monitor', 'Printer', 'Accessories'];
  useEffect(() => {
    loadProducts();
  }, []);
  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchTerm]);
  const loadProducts = () => {
    const allProducts = getProducts();
    setProducts(allProducts);
  };
  const filterProducts = () => {
    let filtered = [...products];
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    setFilteredProducts(filtered);
  };
  const handleAddProduct = () => {
    setCurrentProduct(null);
    setShowModal(true);
  };
  const handleEditProduct = product => {
    setCurrentProduct(product);
    setShowModal(true);
  };
  const handleDeleteClick = product => {
    setCurrentProduct(product);
    setShowDeleteModal(true);
  };
  const handleDeleteConfirm = () => {
    if (currentProduct) {
      deleteProduct(currentProduct.id);
      addAuditLog({
        action: 'Delete Product',
        details: `${currentUser.username} deleted product: ${currentProduct.name}`,
        userId: currentUser.id,
        timestamp: new Date()
      });
      loadProducts();
      setShowDeleteModal(false);
    }
  };
  const handleSaveProduct = productData => {
    if (currentProduct) {
      // Update existing product
      updateProduct(currentProduct.id, productData);
      addAuditLog({
        action: 'Update Product',
        details: `${currentUser.username} updated product: ${productData.name}`,
        userId: currentUser.id,
        timestamp: new Date()
      });
    } else {
      // Add new product
      addProduct(productData);
      addAuditLog({
        action: 'Add Product',
        details: `${currentUser.username} added product: ${productData.name}`,
        userId: currentUser.id,
        timestamp: new Date()
      });
    }
    loadProducts();
    setShowModal(false);
  };
  const getStockStatus = stock => {
    if (stock > 10) return {
      text: 'In Stock',
      color: 'text-green-600'
    };
    if (stock > 0) return {
      text: 'Low Stock',
      color: 'text-yellow-600'
    };
    return {
      text: 'Out of Stock',
      color: 'text-red-600'
    };
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Products</h1>
        <button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md flex items-center">
          <Plus size={18} className="mr-1" />
          Add Product
        </button>
      </div>
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <div className="w-full md:w-64">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input type="text" placeholder="Search products..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => <button key={category} onClick={() => setSelectedCategory(category)} className={`px-3 py-1 rounded-md ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                {category}
              </button>)}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map(product => {
              const status = getStockStatus(product.stock);
              return <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {product.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {product.category}
                        {product.subCategory && ` - ${product.subCategory}`}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{product.stock}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm ${status.color}`}>
                        {status.text}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        ${product.price.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button onClick={() => handleEditProduct(product)} className="text-blue-600 hover:text-blue-900">
                          <Edit size={18} />
                        </button>
                        {(isAdmin || currentUser.username === product.createdBy) && <button onClick={() => handleDeleteClick(product)} className="text-red-600 hover:text-red-900">
                            <Trash2 size={18} />
                          </button>}
                      </div>
                    </td>
                  </tr>;
            })}
              {filteredProducts.length === 0 && <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                    No products found
                  </td>
                </tr>}
            </tbody>
          </table>
        </div>
      </div>
      {showModal && <ProductModal product={currentProduct} onSave={handleSaveProduct} onClose={() => setShowModal(false)} />}
      {showDeleteModal && <DeleteConfirmModal title="Delete Product" message={`Are you sure you want to delete ${currentProduct?.name}? This action cannot be undone.`} onConfirm={handleDeleteConfirm} onCancel={() => setShowDeleteModal(false)} />}
    </div>;
};
export default ProductsPage;