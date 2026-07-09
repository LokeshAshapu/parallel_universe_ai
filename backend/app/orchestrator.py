import json
import logging
from typing import Generator
from openai import OpenAI
from app.config import settings
from app.expert_prompts import SYSTEM_PROMPT
from app.mock_data import stream_mock_timeline

logger = logging.getLogger(__name__)

def run_simulation(
    decision: str,
    age: int,
    country: str,
    occupation: str,
    skills: str,
    goals: str,
    risk_tolerance: str,
    time_horizon: str,
    key_override: str = None,
    model_override: str = None,
    simulation_mode: str = "career"
) -> Generator[str, None, None]:
    """
    Orchestrates the AI simulation. If NVIDIA_API_KEY is provided, it calls NVIDIA NIM.
    Otherwise, it falls back to the high-fidelity mock timeline generator.
    """
    api_key = key_override.strip() if key_override else settings.nvidia_api_key.strip()
    model_name = model_override.strip() if model_override else settings.nvidia_model.strip()
    
    if not api_key:
        logger.info(f"NVIDIA_API_KEY not found. Running in Mock Streaming Mode for domain: {simulation_mode}.")
        yield from stream_mock_timeline(
            decision, age, country, occupation, skills, goals, risk_tolerance, time_horizon, simulation_mode
        )
        return

    logger.info(f"Using NVIDIA API Key. Target model: {model_name}. Domain: {simulation_mode}")
    
    try:
        # Initialize standard OpenAI client pointed to NVIDIA NIM endpoint
        client = OpenAI(
            base_url=settings.nvidia_base_url,
            api_key=api_key
        )

        # Build prompt inputs
        formatted_prompt = SYSTEM_PROMPT.format(
            decision=decision,
            age=age,
            country=country,
            occupation=occupation,
            skills=skills,
            goals=goals,
            risk_tolerance=risk_tolerance,
            time_horizon=time_horizon,
            simulation_mode=simulation_mode
        )

        # Stream status update
        yield "data: " + json.dumps({
            "type": "status", 
            "status": "initializing", 
            "message": f"Connecting to NVIDIA NIM ({model_name})..."
        }) + "\n\n"

        # Call completion stream
        response_stream = client.chat.completions.create(
            model=model_name,
            messages=[
                {"role": "system", "content": "You are a structured scenario simulation engine. You output ONLY raw, valid JSON."},
                {"role": "user", "content": formatted_prompt}
            ],
            temperature=0.7,
            max_tokens=4096,
            stream=True
        )

        yield "data: " + json.dumps({
            "type": "status", 
            "status": "generating", 
            "message": "Orchestrating 7 AI Experts to construct timelines..."
        }) + "\n\n"

        # Stream the completion tokens back
        for chunk in response_stream:
            token = chunk.choices[0].delta.content
            if token:
                # Send the token wrapped in our timeline_chunk event
                yield "data: " + json.dumps({
                    "type": "timeline_chunk",
                    "chunk": token
                }) + "\n\n"

        # Completed generation
        yield "data: " + json.dumps({
            "type": "complete",
            "simulation_id": "api-simulation"
        }) + "\n\n"

    except Exception as e:
        logger.error(f"Error calling NVIDIA NIM API: {e}. Falling back to Mock Streamer.")
        # Fall back gracefully to mock timeline if API fails (e.g. rate limit, bad key)
        yield "data: " + json.dumps({
            "type": "status",
            "status": "warning",
            "message": f"NVIDIA API Error ({str(e)[:40]}...). Falling back to local engine..."
        }) + "\n\n"
        yield from stream_mock_timeline(
            decision, age, country, occupation, skills, goals, risk_tolerance, time_horizon
        )
