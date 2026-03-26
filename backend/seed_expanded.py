import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timedelta
from bson import ObjectId
import os
from src.utils.config import settings

# Use project settings
MONGO_URI = settings.MONGO_URI
MONGO_DB_NAME = settings.MONGO_DB_NAME

async def seed_expanded():
    client = AsyncIOMotorClient(MONGO_URI)
    db = client[MONGO_DB_NAME]
    
    # 1. Clear existing data
    await db.workflows.delete_many({})
    await db.executions.delete_many({})
    await db.agent_activities.delete_many({})
    await db.audit_logs.delete_many({})
    print("Cleared existing database collections.")

    # 2. Seed Workflows with demo_context
    workflows = [
        {
            "_id": ObjectId(),
            "name": "Employee Onboarding (Demo)",
            "description": "Automated pipeline compiling new hire data and generating IT provisions.",
            "demo_context": {
                "hire_name": "John Doe",
                "department": "Engineering",
                "role": "Senior Frontend Developer",
                "start_date": "2026-04-01",
                "manager": "Sarah Jenkins"
            },
            "steps": [
                {"name": "Extract Hire Details", "agent": "DataExtractorBot", "purpose": "Extract name and department."},
                {"name": "Validate Compliance", "agent": "ComplianceWatchdog", "purpose": "Verify onboarding rules."},
                {"name": "Provision IT Resources", "agent": "ITProvisionAgent", "purpose": "Generate software access."}
            ]
        },
        {
            "_id": ObjectId(),
            "name": "Meeting Intelligence & Task Delegation",
            "description": "Multi-agent system extracting decisions, creating tasks, and escalating stalls.",
            "demo_context": {
                "transcript": "Meeting on 2026-03-25. Attendees: Alex, Sam, Jo. Decision: Ship the billing module by Friday. Alex to handle migrations. Sam to finalize UI components. Jo to review security. SLA: 48 hours for code reviews.",
                "project": "Nexus Billing Integration"
            },
            "steps": [
                {"name": "Extract Decisions", "agent": "TranscriptAnalyzer", "purpose": "Analyze meeting transcript."},
                {"name": "Assign Owners", "agent": "ProjectManagerBot", "purpose": "Assign tasks to leads."},
                {"name": "Verify Feasibility", "agent": "OperationsWatchdog", "purpose": "Check SLA breaches."}
            ]
        },
        {
            "_id": ObjectId(),
            "name": "Automated Customer Support",
            "description": "Orchestrating agent-driven ticket classification and automated resolution.",
            "demo_context": {
                "ticket_id": "SUP-9912",
                "customer_query": "I am unable to reset my password using the mobile dashboard. I get a timeout error after clicking 'Submit'.",
                "account_tier": "Premium",
                "customer_email": "jane@techcorp.io"
            },
            "steps": [
                {"name": "Classify Ticket", "agent": "SupportClassifier", "purpose": "Categorize incoming issues."},
                {"name": "Draft Response", "agent": "SolutionArchitect", "purpose": "Generate resolution steps."},
                {"name": "Notify User", "agent": "NotificationBot", "purpose": "Send status update."}
            ]
        }
    ]
    
    # We need to manually add created_at as workflow_service.create_workflow does
    for wf in workflows:
        wf["created_at"] = datetime.utcnow()
        
    await db.workflows.insert_many(workflows)
    print(f"Seeded {len(workflows)} workflows with demo contexts.")

    # 3. Seed Executions (Past data)
    now = datetime.utcnow()
    executions = [
        {
            "_id": ObjectId(),
            "workflow_id": str(workflows[0]["_id"]),
            "status": "Success",
            "progress": 100,
            "context": workflows[0]["demo_context"],
            "started_at": now - timedelta(hours=5),
            "updated_at": now - timedelta(hours=4, minutes=50),
            "final_result": "Onboarding Completed Successfully."
        },
        {
            "_id": ObjectId(),
            "workflow_id": str(workflows[1]["_id"]),
            "status": "Failed",
            "progress": 66,
            "context": workflows[1]["demo_context"],
            "started_at": now - timedelta(hours=3),
            "updated_at": now - timedelta(hours=2, minutes=45),
            "final_result": "OperationsWatchdog: SLA Breach detected. Manual intervention required."
        }
    ]
    await db.executions.insert_many(executions)
    print(f"Seeded {len(executions)} past executions.")

    # 4. Seed Agent Activities
    activities = []
    # Activities for first execution
    e1_id = str(executions[0]["_id"])
    activities.extend([
        {"execution_id": e1_id, "agent": "DataExtractorBot", "action": "Extraction Start", "details": {"input": "John Doe"}, "timestamp": now - timedelta(hours=5)},
        {"execution_id": e1_id, "agent": "DataExtractorBot", "action": "Extraction Success", "details": {"output": "Extracted John Doe, ENG"}, "timestamp": now - timedelta(hours=4, minutes=58)},
        {"execution_id": e1_id, "agent": "ComplianceWatchdog", "action": "Validation Start", "details": {"input": "ENG Dept"}, "timestamp": now - timedelta(hours=4, minutes=57)},
        {"execution_id": e1_id, "agent": "ComplianceWatchdog", "action": "Validation Success", "details": {"result": "PASSED"}, "timestamp": now - timedelta(hours=4, minutes=55)},
    ])

    await db.agent_activities.insert_many(activities)
    print(f"Seeded {len(activities)} agent activities.")

    # 5. Seed Audit Logs
    audit_logs = [
        {
            "workflowId": str(workflows[0]["_id"]),
            "executionId": e1_id,
            "step": "Extract Hire Details",
            "agent": "DataExtractorBot",
            "input": workflows[0]["demo_context"],
            "output": {"result": "Successful Parse", "hireDetails": {"name": "John Doe", "dept": "Engineering"}},
            "decision": "SUCCESS",
            "reasoning": "All mandatory fields found in the provided demo context.",
            "timestamp": now - timedelta(hours=4, minutes=59),
            "status": "SUCCESS"
        }
    ]
    await db.audit_logs.insert_many(audit_logs)
    print(f"Seeded {len(audit_logs)} audit logs.")

if __name__ == "__main__":
    asyncio.run(seed_expanded())
