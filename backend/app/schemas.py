from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime

# Input Schema
class SimulationCreate(BaseModel):
    decision: str = Field(..., description="The 'what if' decision prompt", min_length=5)
    age: int = Field(..., description="User's age", ge=1, le=120)
    country: str = Field(..., description="User's country")
    occupation: str = Field(..., description="Current occupation")
    skills: str = Field(..., description="Comma-separated list of skills")
    goals: str = Field(..., description="User's goals/desires")
    risk_tolerance: str = Field(..., description="low, medium, or high")
    time_horizon: str = Field(..., description="5, 10, or 20 years")
    simulation_mode: str = Field(default="career", description="education, career, finance, startup, personal, or general")

# Schema for a single yearly event
class YearlyEvent(BaseModel):
    year: int
    event: str
    career_role: str
    happiness_score: int

# Schema for financial outlook
class FinanceOutlook(BaseModel):
    outlook: str
    income_progression: List[float]
    net_worth_progression: List[float]

# Schema for a single timeline
class TimelineDetail(BaseModel):
    summary: str
    career: str
    finance: FinanceOutlook
    skills: List[str]
    relationships: str
    health: str
    risks: List[str]
    opportunities: List[str]
    yearly_events: List[YearlyEvent]
    confidence: int
    recommendation: str

# Full nested response representing the AI generated structure
class SimulationResult(BaseModel):
    timeline_a: TimelineDetail = Field(..., alias="A")
    timeline_b: TimelineDetail = Field(..., alias="B")
    timeline_c: TimelineDetail = Field(..., alias="C")
    timeline_d: TimelineDetail = Field(..., alias="D")
    decision_score: float
    recommended_timeline: str
    opportunity_meter: int
    risk_meter: int
    comparison_summary: str

    class Config:
        populate_by_name = True

# Schema for Database Response
class SimulationResponse(BaseModel):
    id: str
    created_at: datetime
    decision: str
    age: int
    country: str
    occupation: str
    skills: str
    goals: str
    risk_tolerance: str
    time_horizon: str
    simulation_mode: str
    status: str
    decision_score: Optional[float] = None
    recommended_timeline: Optional[str] = None
    timelines: Optional[Dict[str, Any]] = None

    class Config:
        from_attributes = True
