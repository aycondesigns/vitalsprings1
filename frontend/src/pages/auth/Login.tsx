import React, { useState } from 'react';
import { FaUser, FaLock, FaHospital } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('patient');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store user type in localStorage for demo purposes
      localStorage.setItem('userType', userType);
      localStorage.setItem('isLoggedIn', 'true');
      
      // Navigate based on user type
      switch(userType) {
        case 'patient':
          navigate('/patient/dashboard');
          break;
        case 'doctor':
          navigate('/doctor/dashboard');
          break;
        case 'records':
          navigate('/records/dashboard');
          break;
        case 'nurse':
          navigate('/nurse/dashboard');
          break;
        case 'pharmacy':
          navigate('/pharmacy/dashboard');
          break;
        case 'laboratory':
          navigate('/laboratory/dashboard');
          break;
        case 'insurance':
          navigate('/insurance/dashboard');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        default:
          navigate('/patient/dashboard');
      }
    } catch (err) {
      setError('Invalid email or password. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
            <FaHospital className="h-8 w-8 text-green-700" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Welcome to VitalSprings
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Connecting healthcare across Nigeria
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="user-type" className="block text-sm font-medium text-gray-700 mb-1">
                I am a:
              </label>
              <select
                id="user-type"
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="vitalsprings-input"
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="records">Records Officer</option>
                <option value="nurse">Nurse</option>
                <option value="pharmacy">Pharmacy Staff</option>
                <option value="laboratory">Laboratory Staff</option>
                <option value="insurance">Insurance Officer</option>
                <option value="admin">Administrator</option>
              </select>
            </div>