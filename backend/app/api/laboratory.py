from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/laboratory", tags=["Laboratory"])

# Mock data for demonstration
mock_tests = [
    {
        "id": 1,
        "patient_id": 1,
        "patient_name": "Adunni Adeboye",
        "test_type": "Complete Blood Count",
        "requested_by": "Dr. Amaka Okorie",
        "requested_at": "2023-12-10T09:00:00",
        "status": "pending",
        "priority": "normal"
    }
]

mock_results = [
    {
        "id": 1,
        "test_id": 1,
        "patient_id": 1,
        "patient_name": "Adunni Adeboye",
        "test_type": "Fasting Blood Sugar",
        "result": "126 mg/dL",
        "reference_range": "70-100 mg/dL",
        "interpretation": "High",
        "reported_at": "2023-12-12T14:00:00",
        "reported_by": "Lab Technician John"
    }
]

@router.get("/dashboard")
async def get_laboratory_dashboard():
    """Get laboratory dashboard data"""
    return {
        "tests_pending": 15,
        "results_ready": 8,
        "completed_today": 32,
        "critical_results": 2
    }

@router.get("/tests")
async def get_pending_tests():
    """Get all pending tests"""
    return mock_tests

@router.post("/tests/{test_id}/process")
async def process_test(test_id: int, results: dict):
    """Process a test and record results"""
    for test in mock_tests:
        if test["id"] == test_id:
            test["status"] = "processed"
            # Add to results
            new_result = {
                "id": len(mock_results) + 1,
                "test_id": test_id,
                "patient_id": test["patient_id"],
                "patient_name": test["patient_name"],
                "test_type": test["test_type"],
                "result": results.get("result", "Normal"),
                "reported_at": "2023-12-18T16:00:00",
                "reported_by": "Current User"
            }
            mock_results.append(new_result)
            return {
                "message": "Test processed successfully",
                "result": new_result
            }
    raise HTTPException(status_code=404, detail="Test not found")

@router.get("/results")
async def get_recent_results():
    """Get recent test results"""
    return mock_results

@router.get("/results/{result_id}")
async def get_result_details(result_id: int):
    """Get detailed test result"""
    for result in mock_results:
        if result["id"] == result_id:
            return result
    raise HTTPException(status_code=404, detail="Result not found")