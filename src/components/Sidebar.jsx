import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, Package, LogIn, LogOut, Users, Truck } from 'lucide-react';
const Sidebar = () => {
  const {
    currentUser,
    isAdmin
  } = useAuth();
  const menuItems = [{
    path: '/dashboard',
    name: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    allowed: true
  }, {
    path: '/products',
    name: 'Products',
    icon: <Package size={20} />,
    allowed: true
  }, {
    path: '/stock-in',
    name: 'Stock In',
    icon: <LogIn size={20} />,
    allowed: true
  }, {
    path: '/stock-out',
    name: 'Stock Out',
    icon: <LogOut size={20} />,
    allowed: true
  }, {
    path: '/suppliers',
    name: 'Suppliers',
    icon: <Truck size={20} />,
    allowed: true
  }, {
    path: '/users',
    name: 'Users',
    icon: <Users size={20} />,
    allowed: isAdmin
  }];
  return <div className="bg-gray-800 text-white w-64 flex flex-col h-full">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">Sakal Computer</h1>
        <p className="text-gray-400 text-sm">ControlStock System</p>
      </div>
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-gray-600 flex items-center justify-center">
            {currentUser?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="ml-3">
            <p className="font-medium">{currentUser?.username}</p>
            <p className="text-sm text-gray-400 capitalize">{currentUser?.role}</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2 px-2">
          {menuItems.map((item, index) => item.allowed && <li key={index}>
                <NavLink to={item.path} className={({
            isActive
          }) => `flex items-center px-4 py-2 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                  {item.icon}
                  <span className="ml-3">{item.name}</span>
                </NavLink>
              </li>)}
        </ul>
      </nav>
    </div>;
};
export default Sidebar;