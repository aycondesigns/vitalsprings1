import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (email: string, password: string, userType: string) => 
    api.post('/auth/login-with-type', { email, password, user_type: userType }),
  
  register: (userData: any) => 
    api.post('/auth/register', userData),
};

// Patient endpoints
export const patientAPI = {
  getPatients: () => api.get('/patients'),
  getPatient: (id: number) => api.get(`/patients/${id}`),
  createPatient: (patientData: any) => api.post('/patients', patientData),
  updatePatient: (id: number, patientData: any) => api.put(`/patients/${id}`, patientData),
  deletePatient: (id: number) => api.delete(`/patients/${id}`),
};

// Doctor endpoints
export const doctorAPI = {
  getProfile: () => api.get('/doctors/profile'),
  getAppointments: () => api.get('/doctors/appointments'),
  getPatients: () => api.get('/doctors/patients'),
  getPatientRecords: (patientId: number) => api.get(`/doctors/patients/${patientId}/records`),
};

// Records endpoints
export const recordsAPI = {
  getPatientRecords: (patientId: number) => api.get(`/records/patients/${patientId}`),
  createVitalSigns: (patientId: number, vitalData: any) => 
    api.post(`/records/patients/${patientId}/vitals`, vitalData),
  uploadDocument: (patientId: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/records/patients/${patientId}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  scanQR: (qrCode: string) => api.get(`/records/scan-qr/${qrCode}`),
  registerPatient: (patientData: any) => api.post('/records/register-patient', patientData),
};

// Nurse endpoints
export const nurseAPI = {
  getDashboard: () => api.get('/nurses/dashboard'),
  getPatients: () => api.get('/nurses/patients'),
  recordVitals: (patientId: number, vitalData: any) => 
    api.post(`/nurses/patients/${patientId}/vitals`, vitalData),
  administerMedication: (patientId: number, medicationData: any) => 
    api.post(`/nurses/patients/${patientId}/medication`, medicationData),
};

// Pharmacy endpoints
export const pharmacyAPI = {
  getDashboard: () => api.get('/pharmacy/dashboard'),
  getPrescriptions: () => api.get('/pharmacy/prescriptions'),
  dispensePrescription: (prescriptionId: number) => 
    api.post(`/pharmacy/prescriptions/${prescriptionId}/dispense`),
  getInventory: () => api.get('/pharmacy/inventory'),
  updateInventory: (itemId: number, quantity: number) => 
    api.post(`/pharmacy/inventory/${itemId}/update`, { quantity }),
};

// Laboratory endpoints
export const laboratoryAPI = {
  getDashboard: () => api.get('/laboratory/dashboard'),
  getTests: () => api.get('/laboratory/tests'),
  processTest: (testId: number, results: any) => 
    api.post(`/laboratory/tests/${testId}/process`, results),
  getResults: () => api.get('/laboratory/results'),
  getResult: (resultId: number) => api.get(`/laboratory/results/${resultId}`),
};

// Insurance endpoints
export const insuranceAPI = {
  getDashboard: () => api.get('/insurance/dashboard'),
  getClaims: () => api.get('/insurance/claims'),
  approveClaim: (claimId: number) => api.post(`/insurance/claims/${claimId}/approve`),
  rejectClaim: (claimId: number, reason: string) => 
    api.post(`/insurance/claims/${claimId}/reject`, { reason }),
  checkEligibility: (patientInfo: any) => 
    api.post('/insurance/eligibility/check', patientInfo),
  getClaimHistory: (patientId: number) => 
    api.get(`/insurance/patients/${patientId}/history`),
};

// Admin endpoints
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getFacilities: () => api.get('/admin/facilities'),
  getUsers: () => api.get('/admin/users'),
  createFacility: (facilityData: any) => api.post('/admin/facilities', facilityData),
  createUser: (userData: any) => api.post('/admin/users', userData),
  getReports: () => api.get('/admin/reports'),
};

export default api;