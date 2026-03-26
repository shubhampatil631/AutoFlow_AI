from src.db.connection import db_instance
from datetime import datetime
from bson import ObjectId

async def log_failure_and_determine_recovery(execution_id: str, step: str, error_details: str):
    db = db_instance.db
    recovery_doc = {
        "execution_id": execution_id,
        "step": step,
        "error_details": error_details,
        "status": "Detection",
        "timestamp": datetime.utcnow()
    }
    result = await db["recoveries"].insert_one(recovery_doc)
    
    # Very basic static strategy for MVP
    strategy = "RETRY" if "timeout" in error_details.lower() else "ESCALATE"
    
    await db["recoveries"].update_one(
        {"_id": result.inserted_id},
        {"$set": {"status": "Action_Decided", "strategy": strategy}}
    )
    return {"recovery_id": str(result.inserted_id), "strategy": strategy}

async def get_recovery_state(execution_id: str):
    db = db_instance.db
    doc = await db["recoveries"].find_one({"execution_id": execution_id}, sort=[("timestamp", -1)])
    if doc:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
        doc["timestamp"] = doc["timestamp"].isoformat()
    return doc
