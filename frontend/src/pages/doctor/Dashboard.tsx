import React from 'react';

const DoctorDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600">Dr. Amaka Okorie - General Practitioner</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Today's Appointments</h3>
            <p className="text-3xl font-bold text-gray-900">12</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Pending Reviews</h3>
            <p className="text-3xl font-bold text-gray-900">3</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Lab Results</h3>
            <p className="text-3xl font-bold text-gray-900">7</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Prescriptions</h3>
            <p className="text-3xl font-bold text-gray-900">18</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Patient Search</h2>
            <div className="flex mb-6">
              <input
                type="text"
                placeholder="Search by name, ID, or condition..."
                className="flex-grow px-4 py-2 border border-gray-300 rounded-l-lg"
              />
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-r-lg">
                Search
              </button>
            </div>
            
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Condition</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Visit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4">Adunni Adeboye</td>
                  <td className="px-6 py-4">Hypertension</td>
                  <td className="px-6 py-4">Dec 10, 2023</td>
                  <td className="px-6 py-4">
                    <button className="text-green-600 hover:text-green-900 mr-3">View</button>
                    <button className="text-blue-600 hover:text-blue-900">Consult</button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4">Emeka Okonkwo</td>
                  <td className="px-6 py-4">Diabetes</td>
                  <td className="px-6 py-4">Dec 12, 2023</td>
                  <td className="px-6 py-4">
                    <button className="text-green-600 hover:text-green-900 mr-3">View</button>
                    <button className="text-blue-600 hover:text-blue-900">Consult</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h2>
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <p className="text-sm">Updated patient record for Adunni Adeboye</p>
                <p className="text-xs text-gray-500">10 mins ago</p>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <p className="text-sm">Prescribed medication for Emeka Okonkwo</p>
                <p className="text-xs text-gray-500">25 mins ago</p>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;