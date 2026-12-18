import React from 'react';
import Navigation from './Navigation';
import AIAssistant from './AIAssistant';

interface LayoutProps {
  children: React.ReactNode;
  userType: 'patient' | 'doctor' | 'records' | 'nurse' | 'pharmacy' | 'laboratory' | 'insurance' | 'admin';
}

const Layout: React.FC<LayoutProps> = ({ children, userType }) => {
  const userTitles = {
    patient: 'Patient Portal',
    doctor: 'Doctor Dashboard',
    records: 'Records Department',
    nurse: 'Nursing Station',
    pharmacy: 'Pharmacy Management',
    laboratory: 'Laboratory System',
    insurance: 'Insurance Management',
    admin: 'Administration Panel'
  };
  
  return (
    <div className="flex">
      <Navigation />
      
      <div className="flex-grow">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{userTitles[userType]}</h1>
              <p className="text-gray-600">VitalSprings Healthcare Platform</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
                Help
              </button>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <span className="font-bold text-green-800">U</span>
              </div>
            </div>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
      
      <AIAssistant />
    </div>
  );
};

export default Layout;