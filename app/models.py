import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from .db import Base

class Hospital(Base):
    __tablename__ = "hospitals"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    city = Column(String, nullable=False, index=True)
    state = Column(String, default="Karnataka")
    lat = Column(Float, nullable=False)
    lon = Column(Float, nullable=False)
    beds = Column(Integer, default=100)
    type = Column(String, default="Private") # Government / Private / Trust

    leads = relationship("Lead", back_populates="hospital")

class Representative(Base):
    __tablename__ = "reps"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    home_city = Column(String, nullable=False)
    lat = Column(Float, nullable=False)
    lon = Column(Float, nullable=False)
    specialty_focus = Column(String, default="Oncology") # Cardiology / Diabetes / Oncology / General
    capacity = Column(Integer, default=40)
    open_leads = Column(Integer, default=0)
    is_on_leave = Column(Boolean, default=False)
    leave_reason = Column(String, default="")

    leads = relationship("Lead", back_populates="assigned_rep")

class Lead(Base):
    __tablename__ = "leads"

    id = Column(String, primary_key=True, index=True)
    doctor_name = Column(String, nullable=False, index=True)
    designation = Column(String, default="Senior Consultant")
    specialty = Column(String, nullable=False, index=True) # Oncology, Cardiology, Diagnostics, Vaccines, etc.
    hospital_id = Column(String, ForeignKey("hospitals.id"), nullable=False)
    phone = Column(String, default="")
    email = Column(String, default="")
    source = Column(String, default="Medical Conference") # Referral / Inbound / Event / Cold Outreach
    visits_90d = Column(Integer, default=1)
    days_since_last_contact = Column(Integer, default=5)
    samples_accepted = Column(Integer, default=0)
    notes = Column(Text, default="")
    status = Column(String, default="New") # New / Assigned / Converted / Lost / Clinical Discussion / Proposal
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    score = Column(Float, default=0.5)
    tier = Column(String, default="Warm") # Hot / Warm / Cold
    top_factors = Column(Text, default="[]") # JSON string
    assigned_rep_id = Column(String, ForeignKey("reps.id"), nullable=True)
    summary = Column(Text, nullable=True)
    next_action = Column(Text, nullable=True)
    est_value = Column(Float, default=50000.0)

    hospital = relationship("Hospital", back_populates="leads")
    assigned_rep = relationship("Representative", back_populates="leads")

class AssignmentRun(Base):
    __tablename__ = "assignment_runs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    method = Column(String, nullable=False) # naive / hungarian
    n_leads = Column(Integer, default=0)
    workload_variance = Column(Float, default=0.0)
    avg_distance_km = Column(Float, default=0.0)
    assignments_json = Column(Text, default="[]")

class LLMCache(Base):
    __tablename__ = "llm_cache"

    key = Column(String, primary_key=True, index=True)
    response = Column(Text, nullable=False)
    provider = Column(String, default="template")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Consent(Base):
    __tablename__ = "consents"

    id = Column(Integer, primary_key=True, autoincrement=True)
    lead_id = Column(String, index=True)
    channel = Column(String, default="Email")
    granted = Column(Boolean, default=True)
    recorded_at = Column(DateTime, default=datetime.datetime.utcnow)
    source = Column(String, default="Webinar Opt-in")

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String, default="system")
    action = Column(String, nullable=False)
    entity = Column(String, nullable=False)
    entity_id = Column(String, nullable=False)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
