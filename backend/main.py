from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
import uvicorn
import logging
from contextlib import asynccontextmanager
from typing import List
from db import (
    User, UserLogin, UserResponse, UserUpdate,
    create_user, get_user_by_phone, get_user_by_id,
    update_user_profile, get_all_users,
    connect_to_mongo, close_mongo_connection
)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

SECRET_KEY = "4f1feeca525de4cdb064656007da3edac7895a87ff0ea865693300fb8b6e8f9c"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_to_mongo()
    yield
    # Shutdown
    await close_mongo_connection()

app = FastAPI(title="Farmer Registration API", lifespan=lifespan)

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = await get_user_by_id(user_id)
    if user is None:
        raise credentials_exception
    return user

@app.post("/signup", response_model=dict)
async def signup(user: User):
    try:
        logger.info(f"Registration attempt for phone: {user.phone_number}")
        
        existing_user = await get_user_by_phone(user.phone_number)
        if existing_user:
            logger.warning(f"Phone number already registered: {user.phone_number}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Phone number already registered"
            )
        
        hashed_password = get_password_hash(user.password)
        user_data = {
            "phone_number": user.phone_number,
            "hashed_password": hashed_password,
            "first_name": user.first_name or "",
            "middle_name": user.middle_name or "",
            "last_name": user.last_name or "",
            "state": user.state or "",
            "district": user.district or "",
            "land_area": user.land_area or "",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        
        user_id = await create_user(user_data)
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user_id}, expires_delta=access_token_expires
        )
        
        logger.info(f"User registered successfully: {user_id}")
        return {
            "message": "User registered successfully",
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user_id,
                "phone_number": user.phone_number,
                "first_name": user.first_name or "",
                "middle_name": user.middle_name or "",
                "last_name": user.last_name or "",
                "state": user.state or "",
                "district": user.district or "",
                "land_area": user.land_area or ""
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )

@app.post("/login", response_model=dict)
async def login(user_credentials: UserLogin):
    try:
        logger.info(f"Login attempt for phone: {user_credentials.phone_number}")
        
        user = await get_user_by_phone(user_credentials.phone_number)
        if not user or not verify_password(user_credentials.password, user["hashed_password"]):
            logger.warning(f"Failed login attempt for: {user_credentials.phone_number}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect phone number or password",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user["id"]}, expires_delta=access_token_expires
        )
        
        logger.info(f"Successful login for: {user_credentials.phone_number}")
        return {
            "message": "Login successful",
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user["id"],
                "phone_number": user["phone_number"],
                "first_name": user.get("first_name", ""),
                "middle_name": user.get("middle_name", ""),
                "last_name": user.get("last_name", ""),
                "state": user.get("state", ""),
                "district": user.get("district", ""),
                "land_area": user.get("land_area", "")
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Login failed: {str(e)}"
        )

@app.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    return UserResponse(
        id=current_user["id"],
        phone_number=current_user["phone_number"],
        first_name=current_user.get("first_name", ""),
        middle_name=current_user.get("middle_name", ""),
        last_name=current_user.get("last_name", ""),
        state=current_user.get("state", ""),
        district=current_user.get("district", ""),
        land_area=current_user.get("land_area", "")
    )

@app.put("/profile", response_model=dict)
async def update_profile(
    update_data: UserUpdate,
    current_user: dict = Depends(get_current_user)
):
    try:
        update_dict = update_data.dict(exclude_unset=True)
        update_dict["updated_at"] = datetime.utcnow()
        
        success = await update_user_profile(current_user["id"], update_dict)
        if success:
            return {"message": "Profile updated successfully"}
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No changes made"
            )
    except Exception as e:
        logger.error(f"Profile update error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Update failed: {str(e)}"
        )

@app.get("/users", response_model=List[UserResponse])
async def get_users(
    skip: int = 0,
    limit: int = 100,
    current_user: dict = Depends(get_current_user)
):
    try:
        users = await get_all_users(skip=skip, limit=limit)
        return [
            UserResponse(
                id=user["id"],
                phone_number=user["phone_number"],
                first_name=user.get("first_name", ""),
                middle_name=user.get("middle_name", ""),
                last_name=user.get("last_name", ""),
                state=user.get("state", ""),
                district=user.get("district", ""),
                land_area=user.get("land_area", "")
            ) for user in users
        ]
    except Exception as e:
        logger.error(f"Get users error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch users: {str(e)}"
        )

@app.get("/")
async def root():
    return {"message": "Farmer Registration API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
