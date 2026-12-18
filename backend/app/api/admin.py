from fastapi import APIRouter

router = APIRouter(prefix="/admin", tags=["Administration"])

@router.get("/dashboard")
async def get_admin_dashboard():
    """Get admin dashboard data"""
    return {
        "total_patients": 1245,
        "active_staff": 87,
        "facilities": 12,
        "avg_wait_time": "24 minutes"
    }

@router.get("/facilities")
async def get_facilities():
    """Get all healthcare facilities"""
    return [
        {
            "id": 1,
            "name": "General Hospital Ilorin",
            "type": "hospital",
            "address": "123 Hospital Road, Ilorin",
            "city": "Ilorin",
            "state": "Kwara",
            "status": "active"
        }
    ]

@router.get("/users")
async def get_users():
    """Get all system users"""
    return [
        {
            "id": 1,
            "name": "Dr. Amaka Okorie",
            "role": "doctor",
            "facility": "General Hospital Ilorin",
            "status": "active"
        }
    ]

@router.post("/facilities")
async def create_facility(facility_data: dict):
    """Create new healthcare facility"""
    return {
        "message": "Facility created successfully",
        "facility_id": 2,
        "facility_data": facility_data
    }

@router.post("/users")
async def create_user(user_data: dict):
    """Create new user account"""
    return {
        "message": "User account created successfully",
        "user_id": 2,
        "user_data": user_data
    }

@router.get("/reports")
async def get_system_reports():
    """Get system reports and analytics"""
    return {
        "patient_registration_trend": [
            {"date": "2023-12-01", "registrations": 45},
            {"date": "2023-12-02", "registrations": 38},
            {"date": "2023-12-03", "registrations": 52}
        ],
        "facility_usage": [
            {"facility": "General Outpatient", "visits": 1240},
            {"facility": "Laboratory", "visits": 890},
            {"facility": "Pharmacy", "visits": 1105}
        ]
    }