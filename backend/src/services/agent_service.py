from bson import ObjectId
from src.db.connection import db_instance
from datetime import datetime

async def log_agent_activity(execution_id: str, agent_name: str, action: str, details: dict):
    db = db_instance.db
    activity_doc = {
        "execution_id": execution_id,
        "agent": agent_name,
        "action": action,
        "details": details,
        "timestamp": datetime.utcnow()
    }
    await db["agent_activities"].insert_one(activity_doc)

async def fetch_activities(execution_id: str):
    db = db_instance.db
    activities = []
    cursor = db["agent_activities"].find({"execution_id": execution_id}).sort("timestamp", 1)
    async for document in cursor:
        document["id"] = str(document["_id"])
        del document["_id"]
        document["timestamp"] = document["timestamp"].isoformat()
        activities.append(document)
    return activities

async def get_all_agents():
    db = db_instance.db
    pipeline = [
        {"$sort": {"timestamp": 1}},
        {"$group": {"_id": "$agent", "last_action": {"$last": "$action"}}}
    ]
    cursor = db["agent_activities"].aggregate(pipeline)
    agents = []
    async for doc in cursor:
        status_text = "Idle"
        if "eval" in doc["last_action"].lower() or "start" in doc["last_action"].lower():
            status_text = "Thinking"
        agents.append({
            "id": doc["_id"],
            "name": doc["_id"],
            "role": "Workflow Agent",
            "status": status_text,
            "avatar": "#4f46e5"
        })
    return agents
async def fetch_agent_activity_by_name(agent_name: str, limit: int = 15):
    db = db_instance.db
    activities = []
    cursor = db["agent_activities"].find({"agent": agent_name}).sort("timestamp", -1).limit(limit)
    async for document in cursor:
        document["id"] = str(document["_id"])
        del document["_id"]
        document["timestamp"] = document["timestamp"].isoformat()
        activities.append(document)
    # Sort back to chronological for timeline view
    activities.reverse()
    return activities
