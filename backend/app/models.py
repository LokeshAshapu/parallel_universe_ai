import datetime
import uuid
from sqlalchemy import Column, String, Integer, Text, Float, DateTime
from app.database import Base

class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    # Input parameters
    decision = Column(Text, nullable=False)
    age = Column(Integer, nullable=False)
    country = Column(String(100), nullable=False)
    occupation = Column(String(255), nullable=False)
    skills = Column(Text, nullable=False)
    goals = Column(Text, nullable=False)
    risk_tolerance = Column(String(50), nullable=False)
    time_horizon = Column(String(50), nullable=False)
    simulation_mode = Column(String(50), nullable=False, default="career")
    
    # Generated Outputs
    timelines_json = Column(Text, nullable=True) # Full JSON representation of the 4 timelines
    decision_score = Column(Float, nullable=True) # 0-100 overall score
    recommended_timeline = Column(String(50), nullable=True) # e.g. "A", "B", "C", "D"
    status = Column(String(20), default="generating") # "generating", "completed", "failed"
