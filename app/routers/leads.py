import json
import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Lead, Hospital, Representative, AuditLog
from app.schemas import LeadListItem, LeadDetail, LeadCreate, LeadCreateResponse, SummaryRequest, SummaryResponse, DuplicateCandidate
from app.services.scoring import calculate_score
from app.services.duplicates import find_duplicates
from app.services.llm import generate_lead_summary
from app.services.geo import haversine_km

router = APIRouter(prefix="/leads", tags=["leads"])

@router.get("", response_model=List[LeadListItem])
def get_leads(
    tier: Optional[str] = None,
    specialty: Optional[str] = None,
    rep_id: Optional[str] = None,
    status: Optional[str] = None,
    db: Session = Depends(get_db)
):
    q = db.query(Lead)
    if tier:
        q = q.filter(Lead.tier == tier)
    if specialty:
        q = q.filter(Lead.specialty == specialty)
    if rep_id:
        q = q.filter(Lead.assigned_rep_id == rep_id)
    if status:
        q = q.filter(Lead.status == status)

    leads = q.order_by(Lead.score.desc()).all()
    results = []
    for l in leads:
        hosp = l.hospital
        rep = l.assigned_rep
        results.append(LeadListItem(
            id=l.id,
            doctor_name=l.doctor_name,
            hospital=hosp.name if hosp else "Unknown Hospital",
            city=hosp.city if hosp else "Karnataka",
            specialty=l.specialty,
            score=l.score,
            tier=l.tier,
            status=l.status,
            assigned_rep=rep.name if rep else None,
            est_value=l.est_value or 50000.0
        ))
    return results

@router.get("/{lead_id}", response_model=LeadDetail)
def get_lead(lead_id: str, db: Session = Depends(get_db)):
    l = db.query(Lead).filter(Lead.id == lead_id).first()
    if not l:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    hosp = l.hospital
    rep = l.assigned_rep

    dist = None
    if rep and hosp:
        dist = haversine_km(rep.lat, rep.lon, hosp.lat, hosp.lon)

    try:
        top_factors = json.loads(l.top_factors) if l.top_factors else []
    except Exception:
        top_factors = []

    return LeadDetail(
        id=l.id,
        doctor_name=l.doctor_name,
        designation=l.designation or "Senior Consultant",
        specialty=l.specialty,
        hospital_id=l.hospital_id,
        hospital={
            "id": hosp.id,
            "name": hosp.name,
            "city": hosp.city,
            "beds": hosp.beds,
            "lat": hosp.lat,
            "lon": hosp.lon,
            "type": hosp.type
        } if hosp else {},
        phone=l.phone or "",
        email=l.email or "",
        source=l.source or "Medical Conference",
        visits_90d=l.visits_90d or 0,
        days_since_last_contact=l.days_since_last_contact or 0,
        samples_accepted=l.samples_accepted or 0,
        notes=l.notes or "",
        status=l.status,
        score=l.score,
        tier=l.tier,
        top_factors=top_factors,
        assigned_rep={
            "id": rep.id,
            "name": rep.name,
            "home_city": rep.home_city,
            "open_leads": rep.open_leads
        } if rep else None,
        distance_km=dist,
        summary=l.summary,
        next_action=l.next_action,
        est_value=l.est_value or 50000.0
    )

@router.post("", response_model=LeadCreateResponse)
def create_lead(payload: LeadCreate, db: Session = Depends(get_db)):
    hosp = db.query(Hospital).filter(Hospital.id == payload.hospital_id).first()
    if not hosp:
        hosp = db.query(Hospital).first()
        if not hosp:
            raise HTTPException(status_code=400, detail="No hospital available")

    # Score calculation
    score, tier, top_factors = calculate_score(
        visits_90d=payload.visits_90d or 1,
        days_since_last_contact=payload.days_since_last_contact or 5,
        beds=hosp.beds,
        samples_accepted=payload.samples_accepted or 0,
        source=payload.source or "Medical Conference",
        specialty=payload.specialty,
        has_email=bool(payload.email)
    )

    # Duplicate check
    all_leads = db.query(Lead).all()
    dups = find_duplicates(
        new_doctor_name=payload.doctor_name,
        hospital_name=hosp.name,
        existing_leads=all_leads
    )
    dup_candidates = [
        DuplicateCandidate(
            lead_id=d["lead_id"],
            doctor_name=d["doctor_name"],
            hospital=d["hospital"],
            similarity=d["similarity"]
        )
        for d in dups
    ]

    new_id = f"lead-{uuid.uuid4().hex[:6]}"
    lead = Lead(
        id=new_id,
        doctor_name=payload.doctor_name,
        designation=payload.designation,
        specialty=payload.specialty,
        hospital_id=hosp.id,
        phone=payload.phone or "",
        email=payload.email or "",
        source=payload.source or "Medical Conference",
        visits_90d=payload.visits_90d or 1,
        days_since_last_contact=payload.days_since_last_contact or 5,
        samples_accepted=payload.samples_accepted or 0,
        notes=payload.notes or "",
        status="New",
        score=score,
        tier=tier,
        top_factors=json.dumps(top_factors),
        est_value=50000.0 + (hosp.beds * 250)
    )
    db.add(lead)

    audit = AuditLog(
        user_id="rep-capture",
        action="CREATE_LEAD",
        entity="lead",
        entity_id=new_id
    )
    db.add(audit)
    db.commit()
    db.refresh(lead)

    lead_detail = LeadDetail(
        id=lead.id,
        doctor_name=lead.doctor_name,
        designation=lead.designation,
        specialty=lead.specialty,
        hospital_id=hosp.id,
        hospital={
            "id": hosp.id,
            "name": hosp.name,
            "city": hosp.city,
            "beds": hosp.beds,
            "lat": hosp.lat,
            "lon": hosp.lon,
            "type": hosp.type
        },
        phone=lead.phone,
        email=lead.email,
        source=lead.source,
        visits_90d=lead.visits_90d,
        days_since_last_contact=lead.days_since_last_contact,
        samples_accepted=lead.samples_accepted,
        notes=lead.notes,
        status=lead.status,
        score=lead.score,
        tier=lead.tier,
        top_factors=top_factors,
        assigned_rep=None,
        distance_km=None,
        summary=None,
        next_action=None,
        est_value=lead.est_value
    )

    return LeadCreateResponse(
        lead=lead_detail,
        score=score,
        tier=tier,
        top_factors=top_factors,
        duplicate_candidates=dup_candidates
    )

@router.post("/{lead_id}/summary", response_model=SummaryResponse)
def get_summary(lead_id: str, payload: SummaryRequest, db: Session = Depends(get_db)):
    l = db.query(Lead).filter(Lead.id == lead_id).first()
    if not l:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    hosp = l.hospital
    summary, next_action, provider, preview, entities = generate_lead_summary(
        db=db,
        lead=l,
        hospital=hosp,
        force=payload.force or False
    )

    l.summary = summary
    l.next_action = next_action
    db.commit()

    return SummaryResponse(
        summary=summary,
        next_action=next_action,
        provider=provider,
        masked_preview=preview,
        masked_entities=entities
    )
