import asyncio
from src.services.workflow_service import get_workflow_by_id
from src.services.execution_service import update_execution_status
from src.services.agent_service import log_agent_activity
from src.services.audit_service import log_audit_trail
from src.agents.agent_manager import agent_manager
from src.recovery.engine import RecoveryEngine
from src.queues.events import event_queue

class OrchestrationEngine:
    def __init__(self, execution_id: str, workflow_id: str, initial_context: dict):
        self.execution_id = execution_id
        self.workflow_id = workflow_id
        self.context = initial_context
        self.recovery_engine = RecoveryEngine()

    async def start(self):
        print(f"⚡ Starting orchestration for execution {self.execution_id}")
        await update_execution_status(self.execution_id, "Running", 5)
        
        workflow = await get_workflow_by_id(self.workflow_id)
        if not workflow:
            await update_execution_status(self.execution_id, "Failed", 0)
            print(f"❌ Workflow {self.workflow_id} not found.")
            return

        steps = workflow.get("steps", [])
        total_steps = len(steps)
        if total_steps == 0:
            await update_execution_status(self.execution_id, "Completed", 100)
            return

        for i, step in enumerate(steps):
            step_name = step.get("name", f"Step {i+1}")
            agent_role = step.get("agent", "GenericBot")
            
            max_retries = 1
            attempts = 0
            success = False
            
            while attempts <= max_retries and not success:
                attempts += 1
                progress = int(5 + ((i) / total_steps) * 90)
                await update_execution_status(self.execution_id, "Running", progress)
                
                try:
                    print(f"\n🔄 Executing step: '{step_name}' with Agent: '{agent_role}' (Attempt: {attempts})")
                    await log_agent_activity(self.execution_id, agent_role, f"Starting step evaluation: {step_name} [{attempts}/{max_retries}]", {"context_keys": list(self.context.keys())})
                    
                    # Publish TASK_STARTED Event
                    await event_queue.publish_event("TASK_STARTED", self.execution_id, {"step": step_name, "agent": agent_role})
                    
                    print(f"🧠 Awaiting Provider LLM API Execution...")
                    step_result_data = await asyncio.to_thread(
                        agent_manager.execute_agent_task,
                        agent_role,
                        step_name,
                        self.context
                    )
                    
                    # Extract reasoning if available from the new agent protocol
                    reasoning = step_result_data.get("reasoning", "Context variables evaluated successfully.")
                    actual_result = step_result_data.get("result", step_result_data)
                    
                    step_result = {"status": "SUCCESS", "output": actual_result}
                    
                    self.context[step_name] = actual_result
                    await log_agent_activity(self.execution_id, agent_role, f"Execution Successful.", {"output": actual_result})
                    
                    await log_audit_trail(
                        workflow_id=self.workflow_id,
                        execution_id=self.execution_id,
                        step=step_name,
                        agent=agent_role,
                        decision="SUCCESS",
                        input_data=self.context,
                        output_data=step_result,
                        reasoning=reasoning
                    )
                    
                    # Publish TASK_COMPLETED Event
                    await event_queue.publish_event("TASK_COMPLETED", self.execution_id, {"step": step_name, "output": step_result_data})
                    
                    success = True

                except Exception as e:
                    print(f"⚠️ Step '{step_name}' failed critically: {e}")
                    # Publish TASK_FAILED Event
                    await event_queue.publish_event("TASK_FAILED", self.execution_id, {"step": step_name, "error": str(e)})
                    
                    await log_agent_activity(self.execution_id, agent_role, f"Execution Exception Logged.", {"error": str(e)})
                    
                    await log_audit_trail(
                        workflow_id=self.workflow_id,
                        execution_id=self.execution_id,
                        step=step_name,
                        agent=agent_role,
                        decision="FAILED",
                        input_data=self.context,
                        output_data={"error": str(e)},
                        reasoning=str(e)
                    )
                    
                    recovery_decision = await self.recovery_engine.analyze_and_recover(
                        self.execution_id, step_name, str(e), self.context
                    )
                    
                    # Publish RECOVERY_TRIGGERED Event
                    await event_queue.publish_event("RECOVERY_TRIGGERED", self.execution_id, {
                        "step": step_name, 
                        "recovery_strategy": recovery_decision["strategy"]
                    })
                    
                    if recovery_decision["strategy"] == "RETRY" and attempts <= max_retries:
                        print(f"🔧 Applying Recovery context patch organically and retrying!")
                        self.context = recovery_decision["amended_context"]
                    else:
                        print(f"🚨 Escaping continuous loop limit. Halting Execution Sequence (ESCALATED).")
                        await update_execution_status(self.execution_id, "ESCALATED", progress)
                        return  

        # Capture the final result from the last successful step
        final_output_val = self.context.get(steps[-1].get("name", f"Step {len(steps)}"), "No final output captured.")
        await update_execution_status(self.execution_id, "Completed", 100, final_result=final_output_val)
        print(f"✅ Execution {self.execution_id} completed successfully.")
