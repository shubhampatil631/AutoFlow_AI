from motor.motor_asyncio import AsyncIOMotorClient
from src.utils.config import settings

class Database:
    client: AsyncIOMotorClient = None
    db = None

db_instance = Database()

async def connect_to_mongo():
    try:
        db_instance.client = AsyncIOMotorClient(settings.MONGO_URI)
        db_instance.db = db_instance.client[settings.MONGO_DB_NAME]
        # Verify connection
        await db_instance.client.admin.command('ping')
        print("🟢 Connected to MongoDB gracefully!")
    except Exception as e:
        print(f"🔴 Could not connect to MongoDB: {e}")

async def close_mongo_connection():
    if db_instance.client:
        db_instance.client.close()
        print("🟡 MongoDB connection closed securely.")
