import json
import logging
import uuid
from fastapi import FastAPI, Depends, HTTPException, Query, BackgroundTasks, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from typing import List, Optional

from app.config import settings
from app.database import engine, Base, get_db
from app.models import Simulation
from app.schemas import SimulationCreate, SimulationResponse
from app.orchestrator import run_simulation

# Initialize Database tables
try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    logging.error(f"Error creating database tables: {e}")

app = FastAPI(title="Parallel Universe AI API", version="1.0.0")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logger = logging.getLogger(__name__)

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "database": str(engine.url.drivername)}

@app.post("/api/simulate")
def simulate(
    payload: SimulationCreate,
    x_nvidia_key: Optional[str] = Header(None, alias="X-Nvidia-Key"),
    x_nvidia_model: Optional[str] = Header(None, alias="X-Nvidia-Model"),
    db: Session = Depends(get_db)
):
    """
    Streams the timeline generation using Server-Sent Events (SSE).
    Accumulates the stream in a buffer and persists it to the database upon completion.
    """
    def event_generator():
        # Create a new blank simulation record in the database
        sim_id = str(uuid.uuid4())
        db_simulation = Simulation(
            id=sim_id,
            decision=payload.decision,
            age=payload.age,
            country=payload.country,
            occupation=payload.occupation,
            skills=payload.skills,
            goals=payload.goals,
            risk_tolerance=payload.risk_tolerance,
            time_horizon=payload.time_horizon,
            simulation_mode=payload.simulation_mode,
            status="generating"
        )
        
        try:
            db.add(db_simulation)
            db.commit()
        except Exception as e:
            logger.error(f"Database error writing initial simulation: {e}")

        # Buffer to accumulate tokens
        json_buffer = []
        
        # Get the underlying AI scenario generator stream
        stream = run_simulation(
            decision=payload.decision,
            age=payload.age,
            country=payload.country,
            occupation=payload.occupation,
            skills=payload.skills,
            goals=payload.goals,
            risk_tolerance=payload.risk_tolerance,
            time_horizon=payload.time_horizon,
            key_override=x_nvidia_key,
            model_override=x_nvidia_model,
            simulation_mode=payload.simulation_mode
        )

        for event in stream:
            # We intercept completion or parse chunks to store them
            if event.startswith("data: "):
                try:
                    event_data = json.loads(event[6:].strip())
                    
                    if event_data.get("type") == "timeline_chunk":
                        json_buffer.append(event_data.get("chunk", ""))
                        
                    elif event_data.get("type") == "complete":
                        # We have completed the stream! Save the accumulated buffer to the database.
                        full_json_str = "".join(json_buffer)
                        
                        # Clean up markdown JSON wrapper if the LLM added it despite instructions
                        cleaned_json_str = full_json_str.strip()
                        if cleaned_json_str.startswith("```json"):
                            cleaned_json_str = cleaned_json_str[7:]
                        if cleaned_json_str.endswith("```"):
                            cleaned_json_str = cleaned_json_str[:-3]
                        cleaned_json_str = cleaned_json_str.strip()

                        try:
                            # Parse JSON to validate and extract metadata
                            parsed_data = json.loads(cleaned_json_str)
                            db_simulation.timelines_json = cleaned_json_str
                            db_simulation.decision_score = parsed_data.get("decision_score", 50.0)
                            db_simulation.recommended_timeline = parsed_data.get("recommended_timeline", "A")
                            db_simulation.status = "completed"
                            db.commit()
                            logger.info(f"Successfully saved completed simulation: {sim_id}")
                        except Exception as parse_err:
                            logger.error(f"Failed to parse completed JSON or write database: {parse_err}")
                            # Keep raw string anyway in DB
                            db_simulation.timelines_json = cleaned_json_str
                            db_simulation.status = "failed"
                            db.commit()

                        # Override the completion ID with our database ID so the frontend can load/share it
                        event = "data: " + json.dumps({
                            "type": "complete",
                            "simulation_id": sim_id
                        }) + "\n\n"

                except Exception as ex:
                    logger.error(f"Error wrapping stream event: {ex}")

            yield event

    return StreamingResponse(event_generator(), media_type="text/event-stream")

@app.get("/api/simulations", response_model=List[SimulationResponse])
def get_simulations(db: Session = Depends(get_db)):
    """
    Returns the list of all past simulations.
    """
    sims = db.query(Simulation).order_by(Simulation.created_at.desc()).all()
    response = []
    for s in sims:
        timelines_dict = None
        if s.timelines_json:
            try:
                timelines_dict = json.loads(s.timelines_json)
            except Exception:
                pass
        
        response.append(SimulationResponse(
            id=s.id,
            created_at=s.created_at,
            decision=s.decision,
            age=s.age,
            country=s.country,
            occupation=s.occupation,
            skills=s.skills,
            goals=s.goals,
            risk_tolerance=s.risk_tolerance,
            time_horizon=s.time_horizon,
            simulation_mode=s.simulation_mode,
            status=s.status,
            decision_score=s.decision_score,
            recommended_timeline=s.recommended_timeline,
            timelines=timelines_dict
        ))
    return response

@app.get("/api/simulations/{sim_id}", response_model=SimulationResponse)
def get_simulation(sim_id: str, db: Session = Depends(get_db)):
    """
    Returns the details of a single simulation.
    """
    s = db.query(Simulation).filter(Simulation.id == sim_id).first()
    if not s:
        raise HTTPException(status_code=404, detail="Simulation not found")
        
    timelines_dict = None
    if s.timelines_json:
        try:
            timelines_dict = json.loads(s.timelines_json)
        except Exception:
            pass

    return SimulationResponse(
        id=s.id,
        created_at=s.created_at,
        decision=s.decision,
        age=s.age,
        country=s.country,
        occupation=s.occupation,
        skills=s.skills,
        goals=s.goals,
        risk_tolerance=s.risk_tolerance,
        time_horizon=s.time_horizon,
        simulation_mode=s.simulation_mode,
        status=s.status,
        decision_score=s.decision_score,
        recommended_timeline=s.recommended_timeline,
        timelines=timelines_dict
    )

@app.delete("/api/simulations/{sim_id}")
def delete_simulation(sim_id: str, db: Session = Depends(get_db)):
    """
    Deletes a simulation.
    """
    s = db.query(Simulation).filter(Simulation.id == sim_id).first()
    if not s:
        raise HTTPException(status_code=404, detail="Simulation not found")
    db.delete(s)
    db.commit()
    return {"message": "Simulation deleted successfully"}
