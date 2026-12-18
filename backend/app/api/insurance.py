from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/insurance", tags=["Insurance"])

# Mock data for demonstration
mock_claims = [
    {
        "id": 1,
        "patient_id": 1,
        "patient_name": "Adunni Adeboye",
        "facility_id": 1,
        "facility_name": "General Hospital Ilorin",
        "amount": 15000,
        "currency": "NGN",
        "service_description": "Consultation and medication",
        "submitted_at": "2023-12-10T11:00:00",
        "status": "pending"
    }
]

@router.get("/dashboard")
async def get_insurance_dashboard():
    """Get insurance dashboard data"""
    return {
        "claims_pending": 24,
        "approved_today": 12,
        "rejected": 3,
        "total_value": 245000
    }

@router.get("/claims")
async def get_pending_claims():
    """Get all pending claims"""
    return mock_claims

@router.post("/claims/{claim_id}/approve")
async def approve_claim(claim_id: int):
    """Approve an insurance claim"""
    for claim in mock_claims:
        if claim["id"] == claim_id:
            claim["status"] = "approved"
            return {
                "message": "Claim approved successfully",
                "claim": claim
            }
    raise HTTPException(status_code=404, detail="Claim not found")

@router.post("/claims/{claim_id}/reject")
async def reject_claim(claim_id: int, reason: str):
    """Reject an insurance claim"""
    for claim in mock_claims:
        if claim["id"] == claim_id:
            claim["status"] = "rejected"
            claim["rejection_reason"] = reason
            return {
                "message": "Claim rejected successfully",
                "claim": claim
            }
    raise HTTPException(status_code=404, detail="Claim not found")

@router.post("/eligibility/check")
async def check_eligibility(patient_info: dict):
    """Check patient insurance eligibility"""
    # In a real implementation, this would check against insurance databases
    return {
        "patient_id": patient_info.get("patient_id", 1),
        "is_eligible": True,
        "coverage_type": "NHIA",
        "benefits": ["Consultation", "Medication", "Laboratory"],
        "valid_until": "2024-12-31"
    }

@router.get("/patients/{patient_id}/history")
async def get_patient_claim_history(patient_id: int):
    """Get patient's insurance claim history"""
    patient_claims = [claim for claim in mock_claims if claim["patient_id"] == patient_id]
    return patient_claims