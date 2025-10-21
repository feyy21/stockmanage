import React, { useEffect, useState } from 'react';
import { Package, LogIn, LogOut, Truck, Users } from 'lucide-react';
import { getProducts, getStockIns, getStockOuts, getSuppliers, getUsers } from '../utils/mockData';
import { useAuth } from '../contexts/AuthContext';
const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalStockIn: 0,
    totalStockOut: 0,
    totalSuppliers: 0,
    totalUsers: 0
  });
  const {
    isAdmin
  } = useAuth();
  useEffect(() => {
    // Get counts from mock data
    const products = getProducts();
    const stockIns = getStockIns();
    const stockOuts = getStockOuts();
    const suppliers = getSuppliers();
    const users = getUsers();
    setStats({
      totalProducts: products.length,
      totalStockIn: stockIns.length,
      totalStockOut: stockOuts.length,
      totalSuppliers: suppliers.length,
      totalUsers: users.length
    });
  }, []);
  const StatCard = ({
    title,
    value,
    icon,
    color
  }) => <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-full ${color} text-white`}>
          {icon}
        </div>
        <div className="ml-4">
          <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
          <p className="text-2xl font-semibold">{value}</p>
        </div>
      </div>
    </div>;
  return <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <StatCard title="Total Products" value={stats.totalProducts} icon={<Package size={24} />} color="bg-blue-500" />
        <StatCard title="Total Stock In" value={stats.totalStockIn} icon={<LogIn size={24} />} color="bg-green-500" />
        <StatCard title="Total Stock Out" value={stats.totalStockOut} icon={<LogOut size={24} />} color="bg-red-500" />
        <StatCard title="Total Suppliers" value={stats.totalSuppliers} icon={<Truck size={24} />} color="bg-yellow-500" />
        {isAdmin && <StatCard title="Total Users" value={stats.totalUsers} icon={<Users size={24} />} color="bg-purple-500" />}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Stock In</h2>
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody>
              {getStockIns().slice(0, 5).map((item, index) => <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-4 py-2">{item.productName}</td>
                  <td className="px-4 py-2">{item.qty}</td>
                  <td className="px-4 py-2">{new Date(item.date).toLocaleDateString()}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Stock Out</h2>
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody>
              {getStockOuts().slice(0, 5).map((item, index) => <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-4 py-2">{item.productName}</td>
                  <td className="px-4 py-2">{item.qty}</td>
                  <td className="px-4 py-2">{new Date(item.date).toLocaleDateString()}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export default DashboardPage;