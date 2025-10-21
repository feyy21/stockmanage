import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Bell, Search } from 'lucide-react';
import LogoutModal from './modals/LogoutModal';
const Header = () => {
  const {
    currentUser,
    logout
  } = useAuth();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const handleLogout = () => {
    setShowLogoutModal(true);
  };
  const confirmLogout = () => {
    logout();
    navigate('/login');
    setShowLogoutModal(false);
  };
  return <header className="bg-white shadow-sm z-10">
      <div className="flex justify-between items-center px-4 py-3">
        <div className="flex-1">
          <div className="relative max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Search..." />
          </div>
        </div>
        <div className="flex items-center">
          <button className="p-2 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none">
            <Bell size={20} />
          </button>
          <button onClick={handleLogout} className="ml-4 flex items-center text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none">
            <LogOut size={20} className="mr-1" />
            <span>Logout</span>
          </button>
        </div>
      </div>
      {showLogoutModal && <LogoutModal onClose={() => setShowLogoutModal(false)} onConfirm={confirmLogout} />}
    </header>;
};
export default Header;