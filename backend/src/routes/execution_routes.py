from fastapi import APIRouter, BackgroundTasks
from pydantic import BaseModel
from src.services.execution_service import (
    initialize_execution, 
    get_execution_state, 
    fetch_all_executions
)
from src.services.workflow_service import get_workflow_by_id
from src.orchestrator.engine import OrchestrationEngine

router = APIRouter()

@router.get("/")
async def get_all_executions():
    data = await fetch_all_executions()
    return {"executions": data}

class StartExecutionReq(BaseModel):
    workflow_id: str
    context: dict = {}

@router.post("/start")
async def start_execution(payload: StartExecutionReq, background_tasks: BackgroundTasks):
    # Fetch workflow to check for demo_context
    workflow = await get_workflow_by_id(payload.workflow_id)
    
    context = payload.context
    # If context is empty or just the placeholder from frontend, and workflow has a demo_context, use it
    if (not context or context.get("inputData") == "AutoFlow Triggered") and workflow and workflow.get("demo_context"):
        context = workflow.get("demo_context")
        print(f"ℹ️ Injecting Demo Context for workflow: {workflow['name']}")

    execution_id = await initialize_execution(payload.workflow_id, context)
    engine = OrchestrationEngine(execution_id, payload.workflow_id, context)
    
    # Run the engine asynchronously without blocking the REST request
    background_tasks.add_task(engine.start)
    
    return {"execution_id": execution_id, "status": "Pending"}

@router.get("/{execution_id}")
async def get_execution(execution_id: str):
    doc = await get_execution_state(execution_id)
    return doc if doc else {"error": "Execution not found"}

@router.get("/{execution_id}/status")
async def get_execution_status(execution_id: str):
    doc = await get_execution_state(execution_id)
    if doc:
        return {"execution_id": execution_id, "status": doc.get("status"), "progress": doc.get("progress", 0)}
    return {"error": "Execution not found"}
