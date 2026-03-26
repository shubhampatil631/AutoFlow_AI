import os
import json
from groq import Groq
from src.utils.config import settings

class AgentManager:
    def __init__(self):
        if settings.GROQ_API_KEY:
            self.client = Groq(api_key=settings.GROQ_API_KEY)
            self.model_name = settings.GROQ_MODEL
        else:
            print("WARNING: Groq API Key missing. Agent tasks will fail.")
            self.client = None

    def execute_agent_task(self, agent_role: str, step_name: str, context: dict) -> dict:
        if not self.client:
             raise Exception("LLM Provider not configured. Set GROQ_API_KEY.")

        formatted_context = json.dumps(context, indent=2)
        
        system_prompt = f"""You are an expert autonomous AI agent specialized in the role of '{agent_role}'. 
You execute workflow tasks accurately and safely.
You exist to make decisions and generate valid structured output.
Your response MUST be a valid JSON object with two fields:
1. 'reasoning': A concise string explaining your chain-of-thought, rules checked, and decision logic.
2. 'result': The actual output or data resulting from your task.

Do not include markdown codeblocks or conversational text, just raw JSON."""

        user_prompt = f"""
        Perform the following step in the workflow sequence: '{step_name}'.
        
        Current workflow state and context data variables:
        {formatted_context}
        
        Analyze the data, perform your role's duties, and output the result as JSON with 'reasoning' and 'result' keys.
        """

        print(f"🤖 [AutoFlow Agent] Kicking off task for step: '{step_name}' with Agent Role: '{agent_role}'")
        
        try:
            response = self.client.chat.completions.create(
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                model=self.model_name,
                temperature=0.1
            )
            raw_result = response.choices[0].message.content

            try:
                # Sanitize markdown formatting
                clean_result = str(raw_result).strip()
                if clean_result.startswith("```json"):
                    clean_result = clean_result[7:]
                if clean_result.startswith("```"):
                    clean_result = clean_result[3:]
                if clean_result.endswith("```"):
                    clean_result = clean_result[:-3]
                
                result_data = json.loads(clean_result.strip())
            except json.JSONDecodeError:
                result_data = {"raw_output": str(raw_result)}
                
        except Exception as e:
            raise Exception(f"Agent execution failed: {str(e)}")

        return result_data

agent_manager = AgentManager()
