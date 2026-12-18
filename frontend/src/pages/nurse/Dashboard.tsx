import React from 'react';

const NurseDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Nurse Dashboard</h1>
          <p className="text-gray-600">Nursing Station - General Hospital Ilorin</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Patients Under Care</h3>
            <p className="text-3xl font-bold text-gray-900">12</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Vital Signs Recorded</h3>
            <p className="text-3xl font-bold text-gray-900">48</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Medication Due</h3>
            <p className="text-3xl font-bold text-gray-900">7</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Patient Search</h2>
          <div className="flex mb-6">
            <input
              type="text"
              placeholder="Search by name, ID, or bed number..."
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bed Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vital Signs</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Medication</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4">Adunni Adeboye</td>
                <td className="px-6 py-4">B-12</td>
                <td className="px-6 py-4">BP: 120/80, Temp: 37°C</td>
                <td className="px-6 py-4">Paracetamol 500mg</td>
                <td className="px-6 py-4">
                  <button className="text-green-600 hover:text-green-900 mr-3">
                    Record
                  </button>
                  <button className="text-blue-600 hover:text-blue-900">
                    Administer
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default NurseDashboard;