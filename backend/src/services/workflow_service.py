from bson import ObjectId
from src.db.connection import db_instance
from datetime import datetime

async def create_workflow(name: str, steps: list, demo_context: dict = None) -> str:
    db = db_instance.db
    workflow_doc = {
        "name": name,
        "steps": steps,
        "demo_context": demo_context or {},
        "created_at": datetime.utcnow()
    }
    result = await db["workflows"].insert_one(workflow_doc)
    return str(result.inserted_id)

async def get_all_workflows():
    db = db_instance.db
    workflows = []
    cursor = db["workflows"].find({})
    async for document in cursor:
        document["id"] = str(document["_id"])
        del document["_id"]
        workflows.append(document)
    return workflows

async def get_workflow_by_id(workflow_id: str):
    db = db_instance.db
    doc = await db["workflows"].find_one({"_id": ObjectId(workflow_id)})
    if doc:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
    return doc
