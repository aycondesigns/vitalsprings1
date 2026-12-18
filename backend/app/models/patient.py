from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class PatientBase(BaseModel):
    first_name: str
    last_name: str
    email: str
    phone: str
    date_of_birth: str
    gender: str
    address: str
    blood_group: Optional[str] = None
    allergies: Optional[str] = None

class PatientCreate(PatientBase):
    pass

class PatientUpdate(PatientBase):
    pass

class Patient(PatientBase):
    id: int
    vitalsprings_id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        orm_mode = True

class PatientLogin(BaseModel):
    email: str
    password: str
    user_type: str