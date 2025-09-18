from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr
from typing import Optional
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

MONGO_URL = "mongodb+srv://prince0862gupta:princegupta297@cluster0.qikmp.mongodb.net/authdb?retryWrites=true&w=majority"
DATABASE_NAME = "authdb"
USERS_COLLECTION = "users"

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
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    name: str

async def create_user(user_data: dict):
    try:
        result = await users_collection.insert_one(user_data)
        return str(result.inserted_id)
    except Exception as e:
        logger.error(f"Error creating user: {e}")
        raise

async def get_user_by_email(email: str):
    try:
        user = await users_collection.find_one({"email": email})
        if user:
            user["id"] = str(user["_id"])
            del user["_id"]
        return user
    except Exception as e:
        logger.error(f"Error getting user by email: {e}")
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
