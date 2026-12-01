from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class HealthResponse(BaseModel):
    status: str = "ok"
    version: Optional[str] = "2.0.0"
    database: Optional[str] = "connected"
    llm_mode: str = "openai_azure_ready_guardrail_template"
    privacy_engine: str = "presidio"
    model_loaded: bool = True
    components: Optional[Dict[str, str]] = None

class ScoreFactor(BaseModel):
    feature: str
    label: str
    impact: float
    direction: str

class DuplicateCandidate(BaseModel):
    lead_id: str
    doctor_name: str
    hospital: str
    similarity: float

class LeadCreate(BaseModel):
    doctor_name: str
    designation: Optional[str] = "Senior Consultant"
    specialty: str = "Oncology"
    hospital_id: str
    phone: Optional[str] = ""
    email: Optional[str] = ""
    source: Optional[str] = "Medical Conference"
    visits_90d: Optional[int] = 1
    days_since_last_contact: Optional[int] = 5
    samples_accepted: Optional[int] = 0
    notes: Optional[str] = ""

class LeadListItem(BaseModel):
    id: str
    doctor_name: str
    hospital: str
    city: str
    specialty: str
    score: float
    tier: str
    status: str
    assigned_rep: Optional[str] = None
    est_value: Optional[float] = 50000.0

class LeadDetail(BaseModel):
    id: str
    doctor_name: str
    designation: str
    specialty: str
    hospital_id: str
    hospital: Dict[str, Any]
    phone: str
    email: str
    source: str
    visits_90d: int
    days_since_last_contact: int
    samples_accepted: int
    notes: str
    status: str
    score: float
    tier: str
    top_factors: List[Dict[str, Any]]
    assigned_rep: Optional[Dict[str, Any]] = None
    distance_km: Optional[float] = None
    summary: Optional[str] = None
    next_action: Optional[str] = None
    est_value: Optional[float] = 50000.0

class LeadCreateResponse(BaseModel):
    lead: LeadDetail
    score: float
    tier: str
    top_factors: List[Dict[str, Any]]
    duplicate_candidates: List[DuplicateCandidate]

class SummaryRequest(BaseModel):
    force: Optional[bool] = False

class SummaryResponse(BaseModel):
    summary: str
    next_action: str
    provider: str
    masked_preview: str
    masked_entities: List[Dict[str, Any]]

class RepListItem(BaseModel):
    id: str
    name: str
    home_city: str
    lat: float
    lon: float
    specialty_focus: str
    open_leads: int
    capacity: int
    is_on_leave: Optional[bool] = False
    leave_reason: Optional[str] = None

class RepLeaveToggleRequest(BaseModel):
    is_on_leave: bool
    leave_reason: Optional[str] = "Medical / Annual Leave"

class MethodMetrics(BaseModel):
    workload_variance: float
    avg_distance_km: float
    max_load: int
    per_rep_counts: Dict[str, int]

class AssignCompareResponse(BaseModel):
    naive: MethodMetrics
    hungarian: MethodMetrics
    variance_reduction_pct: float
    distance_reduction_pct: float

class AssignBatchRequest(BaseModel):
    method: str = "hungarian"
    exclude_reps_on_leave: Optional[bool] = True
    priority_only: Optional[bool] = False

class AssignmentItem(BaseModel):
    lead_id: str
    rep_id: str
    distance_km: float

class AssignBatchResponse(BaseModel):
    assignments: List[AssignmentItem]
    metrics: MethodMetrics

class DashboardStats(BaseModel):
    tier_counts: Dict[str, int]
    status_counts: Dict[str, int]
    workload_per_rep: Dict[str, int]
    model_metrics: Dict[str, Any]
    privacy_checks_passed: int
    latest_assignment_runs: List[Dict[str, Any]]
