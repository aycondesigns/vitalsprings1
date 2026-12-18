import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaBars, 
  FaTimes, 
  FaHome, 
  FaUser, 
  FaClipboard, 
  FaHeartbeat, 
  FaPrescription, 
  FaFlask, 
  FaHospital, 
  FaShieldAlt,
  FaChartBar
} from 'react-icons/fa';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <FaHome /> },
    { name: 'Patients', path: '/patients', icon: <FaUser /> },
    { name: 'Records', path: '/records', icon: <FaClipboard /> },
    { name: 'Consultations', path: '/consultations', icon: <FaHeartbeat /> },
    { name: 'Pharmacy', path: '/pharmacy', icon: <FaPrescription /> },
    { name: 'Laboratory', path: '/laboratory', icon: <FaFlask /> },
    { name: 'Facilities', path: '/facilities', icon: <FaHospital /> },
    { name: 'Insurance', path: '/insurance', icon: <FaShieldAlt /> },
    { name: 'Reports', path: '/reports', icon: <FaChartBar /> }
  ];
  
  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden md:block w-64 bg-white shadow min-h-screen">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-green-700">VitalSprings</h1>
          <p className="text-sm text-gray-600">Healthcare Platform</p>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link 
                  to={item.path}
                  className="flex items-center p-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors"
                >
                  <span className="mr-3 text-green-600">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      
      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="p-4 bg-white shadow flex justify-between items-center">
          <h1 className="text-xl font-bold text-green-700">VitalSprings</h1>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-gray-600"
          >
            <FaBars className="w-6 h-6" />
          </button>
        </div>
        
        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
            <div className="fixed inset-y-0 left-0 w-64 bg-white shadow transform transition-transform">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h1 className="text-xl font-bold text-green-700">VitalSprings</h1>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-600"
                >
                  <FaTimes className="w-6 h-6" />
                </button>
              </div>
              <nav className="p-4">
                <ul className="space-y-2">
                  {navItems.map((item, index) => (
                    <li key={index}>
                      <Link 
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center p-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors"
                      >
                        <span className="mr-3 text-green-600">{item.icon}</span>
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navigation;