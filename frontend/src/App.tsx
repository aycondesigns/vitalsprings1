import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PatientDashboard from './pages/patient/Dashboard';
import DoctorDashboard from './pages/doctor/Dashboard';
import RecordsDashboard from './pages/records/Dashboard';
import NurseDashboard from './pages/nurse/Dashboard';
import PharmacyDashboard from './pages/pharmacy/Dashboard';
import LaboratoryDashboard from './pages/laboratory/Dashboard';
import InsuranceDashboard from './pages/insurance/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient/*" element={<PatientDashboard />} />
          <Route path="/doctor/*" element={<DoctorDashboard />} />
          <Route path="/records/*" element={<RecordsDashboard />} />
          <Route path="/nurse/*" element={<NurseDashboard />} />
          <Route path="/pharmacy/*" element={<PharmacyDashboard />} />
          <Route path="/laboratory/*" element={<LaboratoryDashboard />} />
          <Route path="/insurance/*" element={<InsuranceDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;