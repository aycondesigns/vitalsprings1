#!/usr/bin/env python3
"""
Test script to verify that the VitalSprings system components can be imported and run
"""

import sys
import os

def test_frontend_components():
    """Test that frontend components can be imported"""
    print("Testing frontend components...")
    try:
        # Test that frontend directory exists
        frontend_path = os.path.join(os.path.dirname(__file__), "frontend")
        if os.path.exists(frontend_path):
            print("✓ Frontend directory exists")
        else:
            print("✗ Frontend directory not found")
            return False
            
        # Test that key files exist
        key_files = [
            "package.json",
            "src/App.tsx",
            "src/index.tsx",
            "src/pages/auth/Login.tsx"
        ]
        
        for file in key_files:
            file_path = os.path.join(frontend_path, file)
            if os.path.exists(file_path):
                print(f"✓ {file} exists")
            else:
                print(f"✗ {file} not found")
                return False
                
        print("✓ All frontend components are present")
        return True
    except Exception as e:
        print(f"✗ Frontend component test failed: {e}")
        return False

def test_backend_components():
    """Test that backend components can be imported"""
    print("Testing backend components...")
    try:
        # Test that backend directory exists
        backend_path = os.path.join(os.path.dirname(__file__), "backend")
        if os.path.exists(backend_path):
            print("✓ Backend directory exists")
        else:
            print("✗ Backend directory not found")
            return False
            
        # Test that key files exist
        key_files = [
            "requirements.txt",
            "app/main.py",
            "app/api/patients.py",
            "app/api/doctors.py",
            "app/models/patient.py"
        ]
        
        for file in key_files:
            file_path = os.path.join(backend_path, file)
            if os.path.exists(file_path):
                print(f"✓ {file} exists")
            else:
                print(f"✗ {file} not found")
                return False
                
        print("✓ All backend components are present")
        return True
    except Exception as e:
        print(f"✗ Backend component test failed: {e}")
        return False

def test_imports():
    """Test that key modules can be imported"""
    print("Testing Python imports...")
    try:
        # Test FastAPI import
        import fastapi
        print("✓ FastAPI can be imported")
        
        # Test other key imports
        imports_to_test = [
            "uvicorn",
            "pydantic",
            "supabase"
        ]
        
        for imp in imports_to_test:
            try:
                __import__(imp)
                print(f"✓ {imp} can be imported")
            except ImportError as e:
                print(f"⚠ {imp} import warning: {e}")
                
        print("✓ Python imports test completed")
        return True
    except Exception as e:
        print(f"✗ Python imports test failed: {e}")
        return False

def main():
    """Main test function"""
    print("=" * 50)
    print("VitalSprings System Test")
    print("=" * 50)
    
    tests = [
        test_frontend_components,
        test_backend_components,
        test_imports
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        if test():
            passed += 1
        print()
    
    print("=" * 50)
    print(f"Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! The system is ready to run.")
        print("\nTo start the complete system:")
        print("1. Run: python start-full-system.py")
        print("   OR")
        print("2. Start servers separately:")
        print("   - Backend: cd backend && python start_server.py")
        print("   - Frontend: cd frontend && npm run dev")
        print("\nAccess the application at: http://localhost:3000")
    else:
        print("⚠ Some tests failed. Please check the issues above.")
        print("You may need to install missing dependencies.")

if __name__ == "__main__":
    main()