from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext

# Secret key for JWT tokens (in production, use environment variables)
SECRET_KEY = "vitalsprings_secret_key_for_jwt_tokens_change_this_in_production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Password hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password, hashed_password):
    """Verify a plain password against a hashed password"""
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    """Hash a plain password"""
    return pwd_context.hash(password)

def authenticate_user(email: str, password: str):
    """Authenticate a user by email and password"""
    # In a real implementation, this would check against a database
    # For demo purposes, we'll return a mock user
    mock_user = {
        "email": email,
        "hashed_password": get_password_hash("demo_password"),  # Demo password hash
        "user_type": "patient"  # Default for demo
    }
    
    if not verify_password(password, mock_user["hashed_password"]):
        return False
    return mock_user

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Create a JWT access token"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# Mock user data for demonstration
MOCK_USERS = {
    "patient@example.com": {
        "email": "patient@example.com",
        "hashed_password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S",  # "password"
        "user_type": "patient"
    },
    "doctor@example.com": {
        "email": "doctor@example.com",
        "hashed_password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S",  # "password"
        "user_type": "doctor"
    }
}