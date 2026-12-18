from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class FacilityBase(BaseModel):
    name: str
    address: str
    city: str
    state: str
    phone: str
    email: str
    facility_type: str  # hospital, clinic, laboratory, pharmacy

class FacilityCreate(FacilityBase):
    pass

class FacilityUpdate(FacilityBase):
    pass

class Facility(FacilityBase):
    id: int
    is_active: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        orm_mode = True