from fastapi import APIRouter
from src.services.recovery_service import get_recovery_state

router = APIRouter()

@router.get("/{execution_id}")
async def fetch_recovery_state(execution_id: str):
    state = await get_recovery_state(execution_id)
    return state if state else {"execution_id": execution_id, "error": "No recovery trace found"}
