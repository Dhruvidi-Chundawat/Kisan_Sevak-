import pandas as pd
import joblib
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
import uvicorn
import logging
from contextlib import asynccontextmanager
from typing import List
from pydantic import BaseModel
from db import (
    User, UserLogin, UserResponse, UserUpdate,
    create_user, get_user_by_phone, get_user_by_id,
    update_user_profile, get_all_users,
    connect_to_mongo, close_mongo_connection
)

# ==========================
# Logging Configuration
# ==========================
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ==========================
# Security Configuration
# ==========================
SECRET_KEY = "4f1feeca525de4cdb064656007da3edac7895a87ff0ea865693300fb8b6e8f9c"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# ==========================
# Load ML Model + Encoders
# ==========================
clf = joblib.load("models/crop_prediction_model.pkl")
le_dict = joblib.load("models/label_encoders.pkl")
target_le = joblib.load("models/target_encoder.pkl")

# ==========================
# FastAPI App Configuration
# ==========================
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_to_mongo()
    yield
    # Shutdown
    await close_mongo_connection()

app = FastAPI(title="Farmer Registration + Crop Prediction API", lifespan=lifespan)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5175",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# Security Helpers
# ==========================
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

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

# ==========================
# Auth Endpoints
# ==========================
@app.post("/signup", response_model=dict)
async def signup(user: User):
    try:
        logger.info(f"Registration attempt for phone: {user.phone_number}")
        existing_user = await get_user_by_phone(user.phone_number)
        if existing_user:
            raise HTTPException(status_code=400, detail="Phone number already registered")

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
        access_token = create_access_token({"sub": user_id}, access_token_expires)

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
    except Exception as e:
        logger.error(f"Signup error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Signup failed: {str(e)}")

@app.post("/login", response_model=dict)
async def login(user_credentials: UserLogin):
    try:
        logger.info(f"Login attempt for phone: {user_credentials.phone_number}")
        user = await get_user_by_phone(user_credentials.phone_number)
        if not user or not verify_password(user_credentials.password, user["hashed_password"]):
            raise HTTPException(status_code=401, detail="Incorrect phone number or password")

        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token({"sub": user["id"]}, access_token_expires)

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
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Login failed: {str(e)}")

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
async def update_profile(update_data: UserUpdate, current_user: dict = Depends(get_current_user)):
    try:
        update_dict = update_data.dict(exclude_unset=True)
        update_dict["updated_at"] = datetime.utcnow()
        success = await update_user_profile(current_user["id"], update_dict)
        if success:
            return {"message": "Profile updated successfully"}
        raise HTTPException(status_code=400, detail="No changes made")
    except Exception as e:
        logger.error(f"Profile update error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Update failed: {str(e)}")

@app.get("/users", response_model=List[UserResponse])
async def get_users(skip: int = 0, limit: int = 100, current_user: dict = Depends(get_current_user)):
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
        raise HTTPException(status_code=500, detail=f"Failed to fetch users: {str(e)}")

# ==========================
# Crop Prediction Endpoint
# ==========================
class CropInput(BaseModel):
    Soil_Type: str
    Irrigation_Method: str
    Soil_pH: float
    Nitrogen_Status: str
    Phosphorus_Status: str
    Potassium_Status: str
    Season: str
    Last_Crop: str
    Avg_Temp: float
    Rainfall: str
    top_n: int = 3

@app.post("/predict_crop", response_model=dict)
async def predict_crop(input_data: CropInput, current_user: dict = Depends(get_current_user)):
    try:
        input_df = pd.DataFrame([input_data.dict(exclude={"top_n"})])

        # Encode categorical features
        for col in input_df.columns:
            if col in le_dict:
                if input_df.at[0, col] in le_dict[col].classes_:
                    input_df[col] = le_dict[col].transform(input_df[col])
                else:
                    input_df[col] = 0  # unseen categories handled as 0

        probs = clf.predict_proba(input_df)[0]
        top_indices = probs.argsort()[::-1][:input_data.top_n]
        predicted_crops = target_le.inverse_transform(top_indices)
        top_probs = probs[top_indices]

        results = [
            {"crop": crop, "probability": float(prob)}
            for crop, prob in zip(predicted_crops, top_probs)
        ]
        return {"message": "Crop prediction successful", "predictions": results}
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

# ==========================
# Utility Routes
# ==========================
@app.get("/")
async def root():
    return {"message": "Farmer Registration + Crop Prediction API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# ==========================
# Run App
# ==========================
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
