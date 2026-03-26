from src.db.connection import db_instance
from datetime import datetime

async def log_audit_trail(workflow_id: str, execution_id: str, step: str, agent: str, decision: str, input_data: dict, output_data: dict, reasoning: str = None):
    db = db_instance.db
    audit_doc = {
        "workflowId": workflow_id,
        "executionId": execution_id,
        "step": step,
        "agent": agent,
        "input": input_data,
        "output": output_data,
        "decision": decision,
        "reasoning": reasoning,
        "timestamp": datetime.utcnow(),
        "status": "SUCCESS" if decision in ["SUCCESS", "APPROVED"] else "FAILED"
    }
    await db["audit_logs"].insert_one(audit_doc)

async def fetch_audit_trail(execution_id: str):
    db = db_instance.db
    logs = []
    cursor = db["audit_logs"].find({"executionId": execution_id}).sort("timestamp", 1)
    async for document in cursor:
        document["id"] = str(document["_id"])
        del document["_id"]
        document["timestamp"] = document["timestamp"].isoformat()
        logs.append(document)
    return logs
async def fetch_latest_audit_by_agent(agent_name: str):
    db = db_instance.db
    doc = await db["audit_logs"].find_one({"agent": agent_name}, sort=[("timestamp", -1)])
    if doc:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
        doc["timestamp"] = doc["timestamp"].isoformat()
    return doc
