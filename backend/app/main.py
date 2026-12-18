from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import patients, doctors, records, nurses, pharmacy, laboratory, insurance, admin, auth

app = FastAPI(
    title="VitalSprings Healthcare Platform",
    description="An AI-powered, inclusive healthcare access, intelligence and connected health-record platform",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(patients.router, prefix="/patients", tags=["Patients"])
app.include_router(doctors.router, prefix="/doctors", tags=["Doctors"])
app.include_router(records.router, prefix="/records", tags=["Records"])
app.include_router(nurses.router, prefix="/nurses", tags=["Nurses"])
app.include_router(pharmacy.router, prefix="/pharmacy", tags=["Pharmacy"])
app.include_router(laboratory.router, prefix="/laboratory", tags=["Laboratory"])
app.include_router(insurance.router, prefix="/insurance", tags=["Insurance"])
app.include_router(admin.router, prefix="/admin", tags=["Administration"])

@app.get("/")
async def root():
    return {"message": "Welcome to VitalSprings Healthcare Platform"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}