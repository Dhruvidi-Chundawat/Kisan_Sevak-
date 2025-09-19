from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, validator
from typing import Optional
import logging
import re

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

MONGO_URL = "mongodb+srv://dhruvidichundawat:dhruvidichundawat@cluster0.a68proa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
DATABASE_NAME = "auth-db"
USERS_COLLECTION = "users-db"

client = None
database = None
users_collection = None

async def connect_to_mongo():
    global client, database, users_collection
    try:
        client = AsyncIOMotorClient(MONGO_URL)
        database = client[DATABASE_NAME]
        users_collection = database[USERS_COLLECTION]
        # Test connection
        await database.command("ping")
        logger.info("Connected to MongoDB successfully")
    except Exception as e:
        logger.error(f"Failed to connect to MongoDB: {e}")
        raise

async def close_mongo_connection():
    global client
    if client:
        client.close()

class User(BaseModel):
    # Required fields
    phone_number: str
    password: str
    
    # Personal Information (Optional with defaults)
    first_name: Optional[str] = ""
    middle_name: Optional[str] = ""
    last_name: Optional[str] = ""
    
    # Location Information (Optional with defaults)
    state: Optional[str] = ""
    district: Optional[str] = ""
    
    # Land Information (Optional with defaults)
    land_area: Optional[str] = ""  # Area of Land in hectares
    
    @validator('phone_number')
    def validate_phone_number(cls, v):
        # Remove any spaces, dashes, or special characters
        phone = re.sub(r'[^\d+]', '', v)
        
        # Check if it's a valid Indian phone number format
        if re.match(r'^(\+91)?[6-9]\d{9}$', phone):
            return phone
        elif re.match(r'^[6-9]\d{9}$', phone):
            return f"+91{phone}"
        else:
            raise ValueError('Invalid phone number format. Use Indian mobile number format')

class UserLogin(BaseModel):
    phone_number: str
    password: str
    
    @validator('phone_number')
    def validate_phone_number(cls, v):
        # Remove any spaces, dashes, or special characters
        phone = re.sub(r'[^\d+]', '', v)
        
        # Check if it's a valid Indian phone number format
        if re.match(r'^(\+91)?[6-9]\d{9}$', phone):
            return phone
        elif re.match(r'^[6-9]\d{9}$', phone):
            return f"+91{phone}"
        else:
            raise ValueError('Invalid phone number format. Use Indian mobile number format')

class UserResponse(BaseModel):
    id: str
    phone_number: str
    first_name: str
    middle_name: str
    last_name: str
    state: str
    district: str
    land_area: str

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    middle_name: Optional[str] = None
    last_name: Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    land_area: Optional[str] = None

async def create_user(user_data: dict):
    try:
        result = await users_collection.insert_one(user_data)
        logger.info(f"User created with ID: {result.inserted_id}")
        return str(result.inserted_id)
    except Exception as e:
        logger.error(f"Error creating user: {e}")
        raise

async def get_user_by_phone(phone_number: str):
    try:
        user = await users_collection.find_one({"phone_number": phone_number})
        if user:
            user["id"] = str(user["_id"])
            del user["_id"]
        return user
    except Exception as e:
        logger.error(f"Error getting user by phone: {e}")
        raise

async def get_user_by_id(user_id: str):
    try:
        from bson import ObjectId
        user = await users_collection.find_one({"_id": ObjectId(user_id)})
        if user:
            user["id"] = str(user["_id"])
            del user["_id"]
        return user
    except Exception as e:
        logger.error(f"Error getting user by ID: {e}")
        raise

async def update_user_profile(user_id: str, update_data: dict):
    try:
        from bson import ObjectId
        # Remove None values from update_data
        update_data = {k: v for k, v in update_data.items() if v is not None}
        
        result = await users_collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": update_data}
        )
        logger.info(f"User {user_id} updated: {result.modified_count} fields modified")
        return result.modified_count > 0
    except Exception as e:
        logger.error(f"Error updating user: {e}")
        raise

async def get_all_users(skip: int = 0, limit: int = 100):
    try:
        cursor = users_collection.find({}, {"hashed_password": 0}).skip(skip).limit(limit)
        users = await cursor.to_list(length=limit)
        for user in users:
            user["id"] = str(user["_id"])
            del user["_id"]
        return users
    except Exception as e:
        logger.error(f"Error getting all users: {e}")
        raise
