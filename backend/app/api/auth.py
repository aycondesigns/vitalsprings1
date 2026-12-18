from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from typing import Any
from app.models.user import UserLogin
from app.auth import auth_service

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends()) -> Any:
    """
    OAuth2 compatible token login, get an access token for future requests
    """
    user = auth_service.authenticate_user(
        email=form_data.username, 
        password=form_data.password
    )
    if not user:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token = auth_service.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/login-with-type")
async def login_with_user_type(user_login: UserLogin) -> Any:
    """
    Login with user type specification
    """
    # This would normally validate against a database
    # For demo purposes, we'll return a mock response
    return {
        "access_token": "mock-token-" + user_login.email,
        "token_type": "bearer",
        "user_type": user_login.user_type,
        "user_id": 1
    }

@router.post("/register")
async def register() -> Any:
    """
    User registration endpoint
    """
    return {"message": "Registration endpoint - implementation pending"}