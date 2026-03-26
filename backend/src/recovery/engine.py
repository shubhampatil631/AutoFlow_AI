import json
from src.agents.agent_manager import agent_manager
from src.services.recovery_service import log_failure_and_determine_recovery

class RecoveryEngine:
    async def analyze_and_recover(self, execution_id: str, step_name: str, error_msg: str, current_context: dict) -> dict:
        print(f"🚨 [Recovery Engine] Analyzing failure for step '{step_name}'")
        
        # 1. Log initial detection mapping to DB
        await log_failure_and_determine_recovery(execution_id, step_name, error_msg)
        
        # 2. Use the Super-Agent (System Watchdog) to classify and generate fixed context
        try:
            recovery_prompt_context = {
                "failed_step": step_name,
                "error_message": error_msg,
                "workflow_state": current_context
            }
            
            print(f"🛠️ [Recovery Engine] Asking LLM Watchdog to classify and propose a context patch fix...")
            
            # We reuse our agent manager, but inherently configure it as a recovery specialist
            recovery_result = agent_manager.execute_agent_task(
                agent_role="System Watchdog and Autonomous Recovery Specialist",
                step_name="Auto-Healing Classification & Context Amendment",
                context=recovery_prompt_context
            )
            
            # The LLM Watchdog returns a JSON with strategy (RETRY, ESCALATE) and the amended_context
            strategy = recovery_result.get("strategy", "RETRY")  # Default to RETRY if confident
            amended_context = recovery_result.get("amended_context", current_context)
            reasoning = recovery_result.get("reasoning", "Basic generic classification implemented.")
            
            print(f"⚕️ [Recovery Engine] Decision: {strategy} | LLM Reasoning: {reasoning}")
            
            return {
                "strategy": strategy,
                "amended_context": amended_context,
                "reasoning": reasoning
            }
            
        except Exception as e:
            print(f"⚠️ [Recovery Engine] LLM self-healing pipeline failed: {str(e)}")
            return {
                "strategy": "ESCALATE",
                "amended_context": current_context,
                "reasoning": "Exception occurred within watchdog generation. Safely escalating."
            }
