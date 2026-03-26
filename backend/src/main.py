from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.routes.workflow_routes import router as workflow_router
from src.routes.execution_routes import router as execution_router
from src.routes.agent_routes import router as agent_router
from src.routes.audit_routes import router as audit_router
from src.routes.recovery_routes import router as recovery_router
from src.db.connection import connect_to_mongo, close_mongo_connection

app = FastAPI(title="AutoFlow AI - Backend API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

@app.get("/")
def health_check():
    return {"status": "operational", "service": "AutoFlow AI Orchestrator"}

app.include_router(workflow_router, prefix="/api/workflows", tags=["Workflows"])
app.include_router(execution_router, prefix="/api/executions", tags=["Executions"])
app.include_router(agent_router, prefix="/api/agents", tags=["Agents"])
app.include_router(audit_router, prefix="/api/audit", tags=["Audit"])
app.include_router(recovery_router, prefix="/api/recovery", tags=["Recovery"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("src.main:app", host="0.0.0.0", port=8000, reload=True)
