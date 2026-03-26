from fastapi import APIRouter
from src.services.audit_service import fetch_audit_trail

router = APIRouter()

@router.get("/{execution_id}")
async def get_audit_trail(execution_id: str):
    logs = await fetch_audit_trail(execution_id)
    return {"execution_id": execution_id, "logs": logs}
