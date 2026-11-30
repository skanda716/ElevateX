import json
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Lead, Representative, AssignmentRun, AuditLog
from app.schemas import RepListItem, AssignCompareResponse, MethodMetrics, AssignBatchRequest, AssignBatchResponse, AssignmentItem
from app.services.assignment import naive_assign, hungarian_assign

router = APIRouter(prefix="/assign", tags=["assignment"])

@router.get("/reps", response_model=List[RepListItem])
def get_reps(db: Session = Depends(get_db)):
    reps = db.query(Representative).all()
    out = []
    for r in reps:
        # compute actual open leads from DB
        actual_open = db.query(Lead).filter(Lead.assigned_rep_id == r.id).count()
        r.open_leads = actual_open
        out.append(RepListItem(
            id=r.id,
            name=r.name,
            home_city=r.home_city,
            lat=r.lat,
            lon=r.lon,
            specialty_focus=r.specialty_focus,
            open_leads=actual_open,
            capacity=r.capacity
        ))
    db.commit()
    return out

@router.get("/compare", response_model=AssignCompareResponse)
def compare_assignment_methods(db: Session = Depends(get_db)):
    # Leads needing assignment (or all leads if none unassigned)
    unassigned = db.query(Lead).filter(Lead.assigned_rep_id.is_(None)).all()
    if not unassigned:
        unassigned = db.query(Lead).all()[:15]

    reps = db.query(Representative).all()
    for r in reps:
        r.open_leads = db.query(Lead).filter(Lead.assigned_rep_id == r.id).count()

    _, naive_metrics = naive_assign(unassigned, reps)
    _, hung_metrics = hungarian_assign(unassigned, reps)

    # Reduction percentages
    var_naive = naive_metrics["workload_variance"]
    var_hung = hung_metrics["workload_variance"]
    var_red = round(((var_naive - var_hung) / var_naive * 100), 1) if var_naive > 0 else 0.0

    dist_naive = naive_metrics["avg_distance_km"]
    dist_hung = hung_metrics["avg_distance_km"]
    dist_red = round(((dist_naive - dist_hung) / dist_naive * 100), 1) if dist_naive > 0 else 0.0

    return AssignCompareResponse(
        naive=MethodMetrics(**naive_metrics),
        hungarian=MethodMetrics(**hung_metrics),
        variance_reduction_pct=max(0.0, var_red),
        distance_reduction_pct=max(0.0, dist_red)
    )

@router.post("/batch", response_model=AssignBatchResponse)
def run_batch_assignment(payload: AssignBatchRequest, db: Session = Depends(get_db)):
    unassigned = db.query(Lead).filter(Lead.assigned_rep_id.is_(None)).all()
    if not unassigned:
        unassigned = db.query(Lead).all()[:15]

    reps = db.query(Representative).all()
    for r in reps:
        r.open_leads = db.query(Lead).filter(Lead.assigned_rep_id == r.id).count()

    method = payload.method.lower()
    if method == "naive":
        assignments, metrics = naive_assign(unassigned, reps)
    else:
        assignments, metrics = hungarian_assign(unassigned, reps)

    # Apply to leads in database
    for item in assignments:
        lead = db.query(Lead).filter(Lead.id == item["lead_id"]).first()
        if lead:
            lead.assigned_rep_id = item["rep_id"]
            lead.status = "Assigned"

    # Update rep open_leads counts
    for rep in reps:
        rep.open_leads = db.query(Lead).filter(Lead.assigned_rep_id == rep.id).count()

    # Save run
    run = AssignmentRun(
        method=method,
        n_leads=len(unassigned),
        workload_variance=metrics["workload_variance"],
        avg_distance_km=metrics["avg_distance_km"],
        assignments_json=json.dumps(assignments)
    )
    db.add(run)

    audit = AuditLog(
        user_id="lead-dispatcher",
        action="BATCH_ASSIGN",
        entity="assignment_run",
        entity_id=str(run.id or method)
    )
    db.add(audit)
    db.commit()

    return AssignBatchResponse(
        assignments=[AssignmentItem(**a) for a in assignments],
        metrics=MethodMetrics(**metrics)
    )
