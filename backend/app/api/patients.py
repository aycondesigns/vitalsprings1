from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.models.patient import Patient, PatientCreate, PatientUpdate

router = APIRouter(prefix="/patients", tags=["Patients"])

# Mock data for demonstration
mock_patients = [
    {
        "id": 1,
        "first_name": "Adunni",
        "last_name": "Adeboye",
        "email": "adunni.adeboye@example.com",
        "phone": "+2348012345678",
        "date_of_birth": "1981-05-15",
        "gender": "Female",
        "address": "123 Main Street, Ilorin",
        "blood_group": "O+",
        "allergies": "Penicillin, Sulfa drugs",
        "vitalsprings_id": "VS-2023-001245",
        "created_at": "2023-12-01T10:00:00",
        "updated_at": "2023-12-10T14:30:00"
    }
]

@router.get("/", response_model=List[Patient])
async def read_patients(skip: int = 0, limit: int = 100):
    """Retrieve patients"""
    return mock_patients

@router.post("/", response_model=Patient)
async def create_patient(patient: PatientCreate):
    """Create new patient"""
    new_patient = patient.dict()
    new_patient["id"] = len(mock_patients) + 1
    new_patient["vitalsprings_id"] = f"VS-2023-{len(mock_patients) + 1:06d}"
    # In a real implementation, we'd add timestamps
    new_patient["created_at"] = "2023-12-18T10:00:00"
    new_patient["updated_at"] = "2023-12-18T10:00:00"
    mock_patients.append(new_patient)
    return new_patient

@router.get("/{patient_id}", response_model=Patient)
async def read_patient(patient_id: int):
    """Get patient by ID"""
    for patient in mock_patients:
        if patient["id"] == patient_id:
            return patient
    raise HTTPException(status_code=404, detail="Patient not found")

@router.put("/{patient_id}", response_model=Patient)
async def update_patient(patient_id: int, patient_in: PatientUpdate):
    """Update patient"""
    for i, patient in enumerate(mock_patients):
        if patient["id"] == patient_id:
            updated_patient = patient_in.dict(exclude_unset=True)
            mock_patients[i].update(updated_patient)
            mock_patients[i]["updated_at"] = "2023-12-18T11:00:00"
            return mock_patients[i]
    raise HTTPException(status_code=404, detail="Patient not found")

@router.delete("/{patient_id}")
async def delete_patient(patient_id: int):
    """Delete patient"""
    for i, patient in enumerate(mock_patients):
        if patient["id"] == patient_id:
            mock_patients.pop(i)
            return {"message": "Patient deleted successfully"}
    raise HTTPException(status_code=404, detail="Patient not found")