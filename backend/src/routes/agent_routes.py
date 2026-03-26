from fastapi import APIRouter
from src.services.agent_service import fetch_activities, get_all_agents, fetch_agent_activity_by_name
from src.services.audit_service import fetch_latest_audit_by_agent

router = APIRouter()

@router.get("/")
async def list_all_agents():
    agents = await get_all_agents()
    return {"agents": agents}

@router.get("/activity/{execution_id}")
async def get_agent_activity(execution_id: str):
    activities = await fetch_activities(execution_id)
    return {"execution_id": execution_id, "activities": activities}

@router.get("/activity/role/{role_name}")
async def get_role_activity(role_name: str):
    activities = await fetch_agent_activity_by_name(role_name)
    return {"agent": role_name, "activities": activities}

@router.get("/reasoning/{role_name}")
async def get_agent_reasoning(role_name: str):
    log = await fetch_latest_audit_by_agent(role_name)
    return {"agent": role_name, "log": log}
