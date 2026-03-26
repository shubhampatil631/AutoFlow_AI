from bson import ObjectId
from src.db.connection import db_instance
from datetime import datetime

async def initialize_execution(workflow_id: str, context: dict) -> str:
    db = db_instance.db
    execution_doc = {
        "workflow_id": workflow_id,
        "status": "Pending",
        "context": context,
        "progress": 0,
        "started_at": datetime.utcnow()
    }
    result = await db["executions"].insert_one(execution_doc)
    return str(result.inserted_id)

async def get_execution_state(execution_id: str):
    db = db_instance.db
    doc = await db["executions"].find_one({"_id": ObjectId(execution_id)})
    if doc:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
    return doc

async def update_execution_status(execution_id: str, status: str, progress: int = None, final_result: any = None):
    db = db_instance.db
    update_fields = {"status": status, "updated_at": datetime.utcnow()}
    if progress is not None:
        update_fields["progress"] = progress
    if final_result is not None:
        update_fields["final_result"] = final_result
        
    await db["executions"].update_one(
        {"_id": ObjectId(execution_id)},
        {"$set": update_fields}
    )
async def fetch_all_executions(limit: int = 20):
    db = db_instance.db
    cursor = db["executions"].find().sort("started_at", -1).limit(limit)
    executions = []
    async for doc in cursor:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
        if "started_at" in doc:
             doc["started_at"] = doc["started_at"].isoformat()
        if "updated_at" in doc:
             doc["updated_at"] = doc["updated_at"].isoformat()
        executions.append(doc)
    return executions
