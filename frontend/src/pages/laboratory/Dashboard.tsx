import React from 'react';

const LaboratoryDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Laboratory Dashboard</h1>
          <p className="text-gray-600">General Hospital Ilorin Laboratory</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Tests Pending</h3>
            <p className="text-3xl font-bold text-gray-900">15</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Results Ready</h3>
            <p className="text-3xl font-bold text-gray-900">8</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Completed Today</h3>
            <p className="text-3xl font-bold text-gray-900">32</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Critical Results</h3>
            <p className="text-3xl font-bold text-red-600">2</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Pending Tests</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Requested</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4">Adunni Adeboye</td>
                    <td className="px-6 py-4">Complete Blood Count</td>
                    <td className="px-6 py-4">Dec 10, 2023</td>
                    <td className="px-6 py-4">
                      <button className="text-green-600 hover:text-green-900">
                        Process
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Results</h2>
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <span className="font-medium">Emeka Okonkwo</span>
                  <span className="text-sm text-gray-500">Dec 12, 2023</span>
                </div>
                <p className="text-sm text-gray-600">Fasting Blood Sugar: 126 mg/dL (High)</p>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LaboratoryDashboard;