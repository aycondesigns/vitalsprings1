from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any

router = APIRouter(prefix="/doctors", tags=["Doctors"])

# Mock data for demonstration
mock_doctors = [
    {
        "id": 1,
        "first_name": "Amaka",
        "last_name": "Okorie",
        "specialty": "General Practitioner",
        "license_number": "NG-DOC-2023-001",
        "facility_id": 1,
        "email": "amaka.okorie@hospital.example.com",
        "phone": "+2348098765432"
    }
]

mock_appointments = [
    {
        "id": 1,
        "patient_id": 1,
        "doctor_id": 1,
        "date": "2023-12-22",
        "time": "10:30",
        "status": "confirmed",
        "reason": "Follow-up consultation"
    }
]

@router.get("/profile")
async def get_doctor_profile():
    """Get doctor profile"""
    if mock_doctors:
        return mock_doctors[0]
    raise HTTPException(status_code=404, detail="Doctor not found")

@router.get("/appointments")
async def get_doctor_appointments():
    """Get doctor's appointments"""
    return mock_appointments

@router.get("/patients")
async def get_doctor_patients():
    """Get doctor's patients"""
    # In a real implementation, this would filter by doctor_id
    return [
        {
            "id": 1,
            "name": "Adunni Adeboye",
            "age": 42,
            "gender": "Female",
            "last_visit": "2023-12-10",
            "condition": "Hypertension"
        }
    ]

@router.get("/patients/{patient_id}/records")
async def get_patient_medical_records(patient_id: int):
    """Get patient's medical records"""
    if patient_id == 1:
        return {
            "patient_id": patient_id,
            "vitals": [
                {"date": "2023-12-10", "bp": "120/80", "weight": "68kg", "height": "165cm"},
                {"date": "2023-11-15", "bp": "125/82", "weight": "69kg", "height": "165cm"}
            ],
            "diagnoses": [
                {"date": "2023-12-10", "condition": "Hypertension", "status": "Managed"}
            ],
            "medications": [
                {"name": "Lisinopril", "dosage": "10mg", "frequency": "Daily", "prescribed_date": "2023-12-10"}
            ]
        }
    raise HTTPException(status_code=404, detail="Patient records not found")