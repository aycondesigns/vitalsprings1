# VitalSprings Healthcare Platform

An AI-powered, inclusive healthcare access, intelligence and connected health-record platform designed for Nigeria and Africa.

## Overview

VitalSprings connects patients, hospitals, clinics, doctors, nurses, laboratories, pharmacies, healthcare administrators and insurance providers through one coordinated system.

## Features

- **Connected Health Records**: One patient, one connected health history
- **QR-Based Identification**: Physical QR health cards for universal access
- **Multi-role Access**: Patients, doctors, nurses, records personnel, administrators
- **AI-Powered Intelligence**: Document analysis, health summaries, multilingual support
- **Insurance Integration**: NHIA/NHIS, HMOs, student health insurance support
- **Inclusive Design**: Supports low-literacy users, multiple languages, assisted workflows

## Technology Stack

- Frontend: React, TypeScript, Tailwind CSS
- Backend: Python FastAPI
- Database: Supabase PostgreSQL
- Authentication: Supabase Auth
- Storage: Supabase Storage
- AI Services: Integrated backend AI provider

## Getting Started

### Prerequisites

Before running VitalSprings, ensure you have the following installed:
- Node.js (version 14 or higher)
- Python (version 3.8 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Install Backend Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

#### Option 1: Run Both Servers Manually

**Start Backend Server**
```bash
cd backend
python start_server.py
```
The backend will be available at: http://localhost:8000

**Start Frontend Server**
```bash
cd frontend
npm run dev
```
The frontend will be available at: http://localhost:3000

#### Option 2: Run Both Servers Automatically

From the main directory, run:
```bash
python start-full-system.py
```

### Accessing the Application

1. Open your browser and go to: http://localhost:3000
2. You'll see the login page with role selection
3. Select your role (Patient, Doctor, Records Officer, etc.)
4. Use any email and password to log in (demo mode)
5. Explore the role-specific dashboards

### Default User Roles

- **Patient**: View health records, QR card, appointments
- **Doctor**: Access patient records, manage consultations
- **Records Officer**: Register patients, manage records
- **Nurse**: Record vital signs, manage patient care
- **Pharmacy**: Manage prescriptions, inventory
- **Laboratory**: Process tests, record results
- **Insurance**: Manage claims, check eligibility
- **Administrator**: System management, reports

### API Documentation

The backend API documentation is available at: http://localhost:8000/docs

## Project Structure

```
vitalsprings/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/ # Shared and role-specific components
│   │   ├── pages/      # Page components for each user role
│   │   ├── services/   # API service layer
│   │   └── ...
│   └── ...
├── backend/            # FastAPI backend application
│   ├── app/
│   │   ├── api/        # API route handlers
│   │   ├── models/     # Data models
│   │   ├── auth/       # Authentication services
│   │   └── ...
│   ├── start_server.py # Backend startup script
│   └── ...
├── RUNNING_INSTRUCTIONS.md  # Detailed running instructions
└── start-full-system.py     # Automatic startup script
```

## Development Status

This is a demo implementation with:
- Mock data for demonstration
- Simulated API responses
- No real database connection yet
- Sample user authentication

For production deployment, you would need to:
1. Connect to a real database (Supabase as planned)
2. Implement proper authentication
3. Add security measures
4. Deploy to production servers

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in start_server.py
2. **Missing dependencies**: Run pip install or npm install again
3. **Permission errors**: Run as administrator or use sudo
4. **Slow startup**: First run may take longer to install dependencies

### Resetting the Application

To reset the application:
1. Close both servers (Ctrl+C)
2. Clear browser cache and localStorage
3. Restart both servers