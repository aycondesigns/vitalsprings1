from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/pharmacy", tags=["Pharmacy"])

# Mock data for demonstration
mock_prescriptions = [
    {
        "id": 1,
        "patient_id": 1,
        "patient_name": "Adunni Adeboye",
        "medication": "Paracetamol 500mg",
        "quantity": "20 tablets",
        "dosage": "1 tablet every 6 hours",
        "prescribed_by": "Dr. Amaka Okorie",
        "prescribed_at": "2023-12-10T10:30:00",
        "status": "pending"
    }
]

mock_inventory = [
    {
        "id": 1,
        "name": "Amoxicillin 250mg",
        "current_stock": 15,
        "minimum_stock": 50,
        "unit": "capsules",
        "status": "low_stock"
    }
]

@router.get("/dashboard")
async def get_pharmacy_dashboard():
    """Get pharmacy dashboard data"""
    return {
        "prescriptions_today": 24,
        "dispensed": 18,
        "pending": 6,
        "stock_alerts": 3
    }

@router.get("/prescriptions")
async def get_pending_prescriptions():
    """Get all pending prescriptions"""
    return mock_prescriptions

@router.post("/prescriptions/{prescription_id}/dispense")
async def dispense_prescription(prescription_id: int):
    """Mark prescription as dispensed"""
    for prescription in mock_prescriptions:
        if prescription["id"] == prescription_id:
            prescription["status"] = "dispensed"
            return {
                "message": "Prescription dispensed successfully",
                "prescription": prescription
            }
    raise HTTPException(status_code=404, detail="Prescription not found")

@router.get("/inventory")
async def get_inventory():
    """Get pharmacy inventory"""
    return mock_inventory

@router.post("/inventory/{item_id}/update")
async def update_inventory(item_id: int, quantity: int):
    """Update inventory item quantity"""
    for item in mock_inventory:
        if item["id"] == item_id:
            item["current_stock"] += quantity
            return {
                "message": "Inventory updated successfully",
                "item": item
            }
    raise HTTPException(status_code=404, detail="Inventory item not found")