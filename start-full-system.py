import subprocess
import sys
import os
import time

def start_backend():
    """Start the backend server"""
    print("Starting backend server...")
    backend_dir = os.path.join(os.path.dirname(__file__), "backend")
    
    # Try to install backend dependencies first
    try:
        subprocess.Popen([
            sys.executable, "-m", "pip", "install", "-r", 
            os.path.join(backend_dir, "requirements.txt")
        ])
        print("Backend dependencies installed successfully")
    except Exception as e:
        print(f"Warning: Could not install backend dependencies: {e}")
    
    # Start backend server
    try:
        backend_process = subprocess.Popen([
            sys.executable, 
            os.path.join(backend_dir, "start_server.py")
        ])
        print("Backend server started on http://localhost:8000")
        return backend_process
    except Exception as e:
        print(f"Error starting backend server: {e}")
        return None

def start_frontend():
    """Start the frontend development server"""
    print("Starting frontend server...")
    frontend_dir = os.path.join(os.path.dirname(__file__), "frontend")
    
    # Try to install frontend dependencies first
    try:
        subprocess.Popen([
            "npm", "install"
        ], cwd=frontend_dir)
        print("Frontend dependencies installed successfully")
    except Exception as e:
        print(f"Warning: Could not install frontend dependencies: {e}")
    
    # Start frontend server
    try:
        frontend_process = subprocess.Popen([
            "npm", "run", "dev"
        ], cwd=frontend_dir)
        print("Frontend server started on http://localhost:3000")
        return frontend_process
    except Exception as e:
        print(f"Error starting frontend server: {e}")
        return None

def main():
    """Main function to start both servers"""
    print("Starting VitalSprings Healthcare Platform...")
    print("=" * 50)
    
    # Start backend
    backend_process = start_backend()
    if backend_process:
        print("✓ Backend server started successfully")
    else:
        print("✗ Failed to start backend server")
    
    # Give backend time to start
    time.sleep(5)
    
    # Start frontend
    frontend_process = start_frontend()
    if frontend_process:
        print("✓ Frontend server started successfully")
    else:
        print("✗ Failed to start frontend server")
    
    print("\n" + "=" * 50)
    print("VitalSprings Healthcare Platform")
    print("Access the application at: http://localhost:3000")
    print("Backend API available at: http://localhost:8000")
    print("Press Ctrl+C to stop both servers")
    print("=" * 50)
    
    # Keep both processes running
    try:
        if backend_process:
            backend_process.wait()
        if frontend_process:
            frontend_process.wait()
    except KeyboardInterrupt:
        print("\nShutting down servers...")
        if backend_process:
            backend_process.terminate()
        if frontend_process:
            frontend_process.terminate()
        print("Servers shut down successfully")

if __name__ == "__main__":
    main()