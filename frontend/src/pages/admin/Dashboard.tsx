import React from 'react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Administration Panel</h1>
          <p className="text-gray-600">General Hospital Ilorin Administrator</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Total Patients</h3>
            <p className="text-3xl font-bold text-gray-900">1,245</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Active Staff</h3>
            <p className="text-3xl font-bold text-gray-900">87</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Facilities</h3>
            <p className="text-3xl font-bold text-gray-900">12</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Avg. Wait Time</h3>
            <p className="text-3xl font-bold text-gray-900">24 min</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Facility Management</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-medium">General Hospital Ilorin</h3>
                  <p className="text-sm text-gray-600">Main Campus</p>
                </div>
                <button className="text-green-600 hover:text-green-900">
                  Manage
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <p className="text-sm">
                  <span className="font-medium">New patient registered:</span> Fatima Yusuf
                </p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <p className="text-sm">
                  <span className="font-medium">Staff account created:</span> Dr. Chika Nwosu
                </p>
                <p className="text-xs text-gray-500">5 hours ago</p>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;