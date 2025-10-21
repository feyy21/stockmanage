import { generateId, hashPassword } from './security';
// Mock data storage
let products = [];
let stockIns = [];
let stockOuts = [];
let suppliers = [];
let users = [];
let auditLogs = [];
// Initialize with some sample data
export const initializeData = async () => {
  // Only initialize if not already done
  if (users.length > 0) return;
  // Add default users
  users = [{
    id: generateId(),
    username: 'admin',
    gender: 'Male',
    role: 'admin',
    phoneNumber: '123-456-7890',
    password: await hashPassword('password')
  }, {
    id: generateId(),
    username: 'staff',
    gender: 'Female',
    role: 'staff',
    phoneNumber: '123-456-7891',
    password: await hashPassword('password')
  }];
  // Add some suppliers
  suppliers = [{
    id: generateId(),
    name: 'Tech Supplies Inc.',
    contactPerson: 'John Doe',
    phoneNumber: '555-123-4567',
    address: '123 Tech St, Silicon Valley'
  }, {
    id: generateId(),
    name: 'Computer Parts Ltd.',
    contactPerson: 'Jane Smith',
    phoneNumber: '555-765-4321',
    address: '456 Hardware Ave, Tech City'
  }];
  // Add some products
  products = [{
    id: generateId(),
    name: 'Intel Core i7 11700K',
    category: 'CPU',
    subCategory: '',
    stock: 15,
    price: 379.99
  }, {
    id: generateId(),
    name: 'Corsair Vengeance 16GB',
    category: 'RAM',
    subCategory: '',
    stock: 30,
    price: 89.99
  }, {
    id: generateId(),
    name: 'Samsung 1TB SSD',
    category: 'ROM',
    subCategory: '',
    stock: 25,
    price: 129.99
  }, {
    id: generateId(),
    name: 'Lenovo ThinkCentre',
    category: 'OEM PC',
    subCategory: 'Lenovo',
    stock: 10,
    price: 799.99
  }, {
    id: generateId(),
    name: 'Dell OptiPlex',
    category: 'OEM PC',
    subCategory: 'Dell',
    stock: 8,
    price: 699.99
  }, {
    id: generateId(),
    name: 'Lenovo ThinkStation',
    category: 'WorkStation',
    subCategory: 'Lenovo',
    stock: 5,
    price: 1299.99
  }, {
    id: generateId(),
    name: 'Dell Precision',
    category: 'WorkStation',
    subCategory: 'Dell',
    stock: 4,
    price: 1499.99
  }, {
    id: generateId(),
    name: 'Lenovo ThinkPad',
    category: 'Laptop',
    subCategory: 'Lenovo',
    stock: 12,
    price: 1099.99
  }, {
    id: generateId(),
    name: 'Dell UltraSharp',
    category: 'Monitor',
    subCategory: 'Dell',
    stock: 20,
    price: 299.99
  }, {
    id: generateId(),
    name: 'HP LaserJet',
    category: 'Printer',
    subCategory: '',
    stock: 7,
    price: 249.99
  }, {
    id: generateId(),
    name: 'Logitech MX Master',
    category: 'Accessories',
    subCategory: '',
    stock: 25,
    price: 99.99
  }];
  // Add some stock in records
  stockIns = [{
    id: generateId(),
    productName: 'Intel Core i7 11700K',
    category: 'CPU',
    qty: 5,
    supplier: 'Tech Supplies Inc.',
    date: new Date(2023, 9, 15),
    receivedBy: 'admin'
  }, {
    id: generateId(),
    productName: 'Corsair Vengeance 16GB',
    category: 'RAM',
    qty: 10,
    supplier: 'Computer Parts Ltd.',
    date: new Date(2023, 9, 16),
    receivedBy: 'staff'
  }];
  // Add some stock out records
  stockOuts = [{
    id: generateId(),
    productName: 'Intel Core i7 11700K',
    category: 'CPU',
    qty: 2,
    customer: 'John Customer',
    date: new Date(2023, 9, 17),
    issuedBy: 'staff'
  }, {
    id: generateId(),
    productName: 'Corsair Vengeance 16GB',
    category: 'RAM',
    qty: 4,
    customer: 'Tech Company LLC',
    date: new Date(2023, 9, 18),
    issuedBy: 'admin'
  }];
};
// CRUD operations for products
export const getProducts = () => [...products];
export const getProductById = id => products.find(p => p.id === id);
export const addProduct = product => {
  const newProduct = {
    ...product,
    id: generateId()
  };
  products.push(newProduct);
  return newProduct;
};
export const updateProduct = (id, updatedProduct) => {
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = {
      ...products[index],
      ...updatedProduct
    };
    return products[index];
  }
  return null;
};
export const deleteProduct = id => {
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    const deleted = products[index];
    products = products.filter(p => p.id !== id);
    return deleted;
  }
  return null;
};
// CRUD operations for stock ins
export const getStockIns = () => [...stockIns];
export const getStockInById = id => stockIns.find(s => s.id === id);
export const addStockIn = stockIn => {
  const newStockIn = {
    ...stockIn,
    id: generateId()
  };
  stockIns.push(newStockIn);
  // Update product stock
  const product = products.find(p => p.name === stockIn.productName);
  if (product) {
    product.stock += parseInt(stockIn.qty);
  }
  return newStockIn;
};
export const updateStockIn = (id, updatedStockIn) => {
  const index = stockIns.findIndex(s => s.id === id);
  if (index !== -1) {
    // Get the old quantity to adjust product stock
    const oldQty = stockIns[index].qty;
    const newQty = updatedStockIn.qty;
    // Update the stock in record
    stockIns[index] = {
      ...stockIns[index],
      ...updatedStockIn
    };
    // Adjust product stock
    const product = products.find(p => p.name === stockIns[index].productName);
    if (product) {
      product.stock = product.stock - oldQty + parseInt(newQty);
    }
    return stockIns[index];
  }
  return null;
};
export const deleteStockIn = id => {
  const index = stockIns.findIndex(s => s.id === id);
  if (index !== -1) {
    const deleted = stockIns[index];
    // Adjust product stock
    const product = products.find(p => p.name === deleted.productName);
    if (product) {
      product.stock -= deleted.qty;
    }
    stockIns = stockIns.filter(s => s.id !== id);
    return deleted;
  }
  return null;
};
// CRUD operations for stock outs
export const getStockOuts = () => [...stockOuts];
export const getStockOutById = id => stockOuts.find(s => s.id === id);
export const addStockOut = stockOut => {
  const newStockOut = {
    ...stockOut,
    id: generateId()
  };
  stockOuts.push(newStockOut);
  // Update product stock
  const product = products.find(p => p.name === stockOut.productName);
  if (product) {
    product.stock -= parseInt(stockOut.qty);
  }
  return newStockOut;
};
export const updateStockOut = (id, updatedStockOut) => {
  const index = stockOuts.findIndex(s => s.id === id);
  if (index !== -1) {
    // Get the old quantity to adjust product stock
    const oldQty = stockOuts[index].qty;
    const newQty = updatedStockOut.qty;
    // Update the stock out record
    stockOuts[index] = {
      ...stockOuts[index],
      ...updatedStockOut
    };
    // Adjust product stock
    const product = products.find(p => p.name === stockOuts[index].productName);
    if (product) {
      product.stock = product.stock + oldQty - parseInt(newQty);
    }
    return stockOuts[index];
  }
  return null;
};
export const deleteStockOut = id => {
  const index = stockOuts.findIndex(s => s.id === id);
  if (index !== -1) {
    const deleted = stockOuts[index];
    // Adjust product stock
    const product = products.find(p => p.name === deleted.productName);
    if (product) {
      product.stock += deleted.qty;
    }
    stockOuts = stockOuts.filter(s => s.id !== id);
    return deleted;
  }
  return null;
};
// CRUD operations for suppliers
export const getSuppliers = () => [...suppliers];
export const getSupplierById = id => suppliers.find(s => s.id === id);
export const addSupplier = supplier => {
  const newSupplier = {
    ...supplier,
    id: generateId()
  };
  suppliers.push(newSupplier);
  return newSupplier;
};
export const updateSupplier = (id, updatedSupplier) => {
  const index = suppliers.findIndex(s => s.id === id);
  if (index !== -1) {
    suppliers[index] = {
      ...suppliers[index],
      ...updatedSupplier
    };
    return suppliers[index];
  }
  return null;
};
export const deleteSupplier = id => {
  const index = suppliers.findIndex(s => s.id === id);
  if (index !== -1) {
    const deleted = suppliers[index];
    suppliers = suppliers.filter(s => s.id !== id);
    return deleted;
  }
  return null;
};
// CRUD operations for users
export const getUsers = () => [...users];
export const getUserById = id => users.find(u => u.id === id);
export const addUser = async user => {
  const hashedPassword = await hashPassword(user.password);
  const newUser = {
    ...user,
    id: generateId(),
    password: hashedPassword
  };
  users.push(newUser);
  // Don't return the password
  const {
    password,
    ...userWithoutPassword
  } = newUser;
  return userWithoutPassword;
};
export const updateUser = async (id, updatedUser) => {
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    // If password is being updated, hash it
    if (updatedUser.password) {
      updatedUser.password = await hashPassword(updatedUser.password);
    }
    users[index] = {
      ...users[index],
      ...updatedUser
    };
    // Don't return the password
    const {
      password,
      ...userWithoutPassword
    } = users[index];
    return userWithoutPassword;
  }
  return null;
};
export const deleteUser = id => {
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    const deleted = users[index];
    users = users.filter(u => u.id !== id);
    // Don't return the password
    const {
      password,
      ...userWithoutPassword
    } = deleted;
    return userWithoutPassword;
  }
  return null;
};
// Audit logs
export const addAuditLog = log => {
  const newLog = {
    ...log,
    id: generateId()
  };
  auditLogs.push(newLog);
  return newLog;
};
export const getAuditLogs = () => [...auditLogs];