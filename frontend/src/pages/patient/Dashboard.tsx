import React from 'react';

const PatientDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Patient Dashboard</h1>
          <p className="text-gray-600">Welcome to your VitalSprings health portal</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Health Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border rounded-lg p-4">
                <h3 className="text-sm text-gray-600">Blood Pressure</h3>
                <p className="font-bold text-lg">120/80 mmHg</p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="text-sm text-gray-600">Weight</h3>
                <p className="font-bold text-lg">68 kg</p>
                <p className="text-xs text-green-600">Healthy</p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="text-sm text-gray-600">BMI</h3>
                <p className="font-bold text-lg">24.2</p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">QR Health Card</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg w-32 h-32 mx-auto mb-4" />
            <p className="text-sm text-gray-600 text-center">
              Show this card at any participating healthcare facility
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Visits</h2>
            <ul className="space-y-3">
              <li className="border-l-4 border-green-500 pl-4">
                <h3 className="font-medium">General Hospital Ilorin</h3>
                <p className="text-sm text-gray-600">General Outpatient - Dec 10, 2023</p>
              </li>
              <li className="border-l-4 border-green-500 pl-4">
                <h3 className="font-medium">University College Hospital</h3>
                <p className="text-sm text-gray-600">Eye Clinic - Nov 15, 2023</p>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Appointments</h2>
            <ul className="space-y-3">
              <li className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-medium">General Hospital Ilorin</h3>
                <p className="text-sm text-gray-600">Follow-up - Dec 22, 2023 at 10:30 AM</p>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;