import React from 'react';

const RecordsDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Records Department</h1>
          <p className="text-gray-600">General Hospital Ilorin</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Patient Registration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter patient's full name"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Years"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">QR Scan</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg h-48 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-gray-500 mb-2">Position QR code in frame</p>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
                      Scan QR Code
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium">
              Register Patient
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RecordsDashboard;