from fastapi import APIRouter

router = APIRouter(prefix="/nurses", tags=["Nurses"])

@router.get("/dashboard")
async def get_nurse_dashboard():
    """Get nurse dashboard data"""
    return {
        "patients_under_care": 12,
        "vital_signs_recorded": 48,
        "medication_due": 7,
        "shift_status": "Morning Shift"
    }

@router.get("/patients")
async def get_assigned_patients():
    """Get patients assigned to current nurse"""
    return [
        {
            "id": 1,
            "name": "Adunni Adeboye",
            "bed_number": "B-12",
            "vital_signs": "BP: 120/80, Temp: 37°C",
            "medication": "Paracetamol 500mg"
        }
    ]

@router.post("/patients/{patient_id}/vitals")
async def record_vital_signs(patient_id: int, vital_data: dict):
    """Record vital signs for patient"""
    return {
        "message": "Vital signs recorded successfully",
        "patient_id": patient_id,
        "recorded_data": vital_data
    }

@router.post("/patients/{patient_id}/medication")
async def administer_medication(patient_id: int, medication_data: dict):
    """Record medication administration"""
    return {
        "message": "Medication administered successfully",
        "patient_id": patient_id,
        "medication": medication_data
    }