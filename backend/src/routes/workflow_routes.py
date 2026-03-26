from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from src.services.workflow_service import get_all_workflows, get_workflow_by_id, create_workflow

router = APIRouter()

class WorkflowCreateReq(BaseModel):
    name: str
    steps: List[dict]
    demo_context: dict = None

@router.get("/")
async def list_workflows():
    workflows = await get_all_workflows()
    return {"workflows": workflows}

@router.get("/{workflow_id}")
async def get_workflow(workflow_id: str):
    workflow = await get_workflow_by_id(workflow_id)
    return workflow if workflow else {"error": "Workflow not found"}

@router.post("/")
async def create_workflow_endpoint(payload: WorkflowCreateReq):
    workflow_id = await create_workflow(payload.name, payload.steps, payload.demo_context)
    return {"id": workflow_id, "name": payload.name, "steps_count": len(payload.steps)}
