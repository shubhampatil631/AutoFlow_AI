import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from src.utils.config import settings

async def seed():
    client = AsyncIOMotorClient(settings.MONGO_URI)
    db = client[settings.MONGO_DB_NAME]
    
    existing = await db.workflows.find_one({"name": "Employee Onboarding (Demo)"})
    if existing:
        print(f"Demo workflow already exists with ID: {str(existing['_id'])}")
        return

    demo_workflow = {
        "name": "Employee Onboarding (Demo)",
        "description": "Automated pipeline compiling new hire data and generating IT provisions.",
        "steps": [
            {
                "name": "Extract Hire Details",
                "agent": "DataExtractorBot",
                "purpose": "Simulate extracting new hire info (name 'John Doe', department 'Engineering')."
            },
            {
                "name": "Validate Compliance",
                "agent": "ComplianceWatchdog",
                "purpose": "Verify all mandatory onboarding rules are satisfied for Engineering."
            },
            {
                "name": "Provision IT Resources",
                "agent": "ITProvisionAgent",
                "purpose": "Generate IT software provisioning commands for the validated hire."
            }
        ]
    }
    
    result = await db.workflows.insert_one(demo_workflow)
    print(f"✅ Successfully seeded Demo Workflow with ID: {str(result.inserted_id)}")
    
    # Check for Meeting Intelligence Demo
    existing_meeting = await db.workflows.find_one({"name": "Meeting Intelligence & Task Delegation"})
    if not existing_meeting:
        meeting_workflow = {
            "name": "Meeting Intelligence & Task Delegation",
            "description": "Multi-agent system extracting decisions, creating tasks, and escalating stalls.",
            "steps": [
                {
                    "name": "Extract Decisions from Transcript",
                    "agent": "TranscriptAnalyzer",
                    "purpose": "Analyze the attached meeting transcript and extract concrete decisions and action items."
                },
                {
                    "name": "Assign Owners & Timelines",
                    "agent": "ProjectManagerBot",
                    "purpose": "Assign extracted tasks to engineering and design leads with SLA deadlines."
                },
                {
                    "name": "Verify Execution Feasibility",
                    "agent": "OperationsWatchdog",
                    "purpose": "Review assigned tasks for SLA breaches. Suggest escalations if timelines are unrealistic."
                }
            ]
        }
        res2 = await db.workflows.insert_one(meeting_workflow)
        print(f"✅ Successfully seeded Meeting Intelligence Workflow with ID: {str(res2.inserted_id)}")

if __name__ == "__main__":
    asyncio.run(seed())
