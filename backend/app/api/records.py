from fastapi import APIRouter, HTTPException, UploadFile, File
from typing import List
import uuid

router = APIRouter(prefix="/records", tags=["Records"])

# Mock data for demonstration
mock_records = [
    {
        "id": 1,
        "patient_id": 1,
        "record_type": "vital_signs",
        "data": {
            "temperature": "37.0°C",
            "blood_pressure": "120/80",
            "heart_rate": "72 bpm",
            "weight": "68 kg",
            "height": "165 cm"
        },
        "recorded_by": "Nurse Mary",
        "recorded_at": "2023-12-10T14:30:00",
        "facility_id": 1
    }
]

@router.get("/patients/{patient_id}")
async def get_patient_records(patient_id: int):
    """Get all records for a patient"""
    patient_records = [record for record in mock_records if record["patient_id"] == patient_id]
    return patient_records

@router.post("/patients/{patient_id}/vitals")
async def create_vital_signs(patient_id: int, vital_data: dict):
    """Create new vital signs record"""
    new_record = {
        "id": len(mock_records) + 1,
        "patient_id": patient_id,
        "record_type": "vital_signs",
        "data": vital_data,
        "recorded_by": "Current User",  # Would come from auth in real implementation
        "recorded_at": "2023-12-18T15:00:00",  # Would be current timestamp
        "facility_id": 1
    }
    mock_records.append(new_record)
    return new_record

@router.post("/patients/{patient_id}/documents")
async def upload_document(patient_id: int, file: UploadFile = File(...)):
    """Upload patient document"""
    # In a real implementation, this would save the file and create a database record
    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "document_id": str(uuid.uuid4()),
        "uploaded_at": "2023-12-18T15:00:00",
        "patient_id": patient_id
    }

@router.get("/scan-qr/{qr_code}")
async def scan_qr_code(qr_code: str):
    """Process QR code scan"""
    # In a real implementation, this would decode the QR and retrieve patient data
    if qr_code == "VS-2023-001245":
        return {
            "patient_id": 1,
            "name": "Adunni Adeboye",
            "vitalsprings_id": "VS-2023-001245",
            "last_visit": "2023-12-10"
        }
    raise HTTPException(status_code=404, detail="Patient not found")

@router.post("/register-patient")
async def register_patient(patient_data: dict):
    """Register new patient"""
    # In a real implementation, this would create a new patient record
    return {
        "patient_id": len(mock_records) + 1,
        "vitalsprings_id": f"VS-2023-{len(mock_records) + 1:06d}",
        "qr_code": f"VS-2023-{len(mock_records) + 1:06d}",
        "message": "Patient registered successfully"
    }