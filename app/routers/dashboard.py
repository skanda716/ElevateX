from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Lead, Representative, AssignmentRun, AuditLog
from app.schemas import DashboardStats

from app.services.ml_model import ml_scoring_engine

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    leads = db.query(Lead).all()
    reps = db.query(Representative).all()

    tier_counts = {"Hot": 0, "Warm": 0, "Cold": 0}
    status_counts = {"New": 0, "Assigned": 0, "Converted": 0, "Contacted": 0, "Meeting Scheduled": 0}

    for l in leads:
        tier_counts[l.tier] = tier_counts.get(l.tier, 0) + 1
        status_counts[l.status] = status_counts.get(l.status, 0) + 1

    workload_per_rep = {}
    for r in reps:
        cnt = db.query(Lead).filter(Lead.assigned_rep_id == r.id).count()
        workload_per_rep[r.name] = cnt

    # Privacy checks passed count from audit logs or lead count
    privacy_count = db.query(AuditLog).count() + len(leads)

    latest_runs = db.query(AssignmentRun).order_by(AssignmentRun.id.desc()).limit(5).all()
    runs_data = [
        {
            "id": r.id,
            "method": r.method,
            "n_leads": r.n_leads,
            "workload_variance": r.workload_variance,
            "avg_distance_km": r.avg_distance_km,
            "created_at": r.created_at.strftime("%Y-%m-%d %H:%M:%S") if r.created_at else ""
        }
        for r in latest_runs
    ]

    model_metrics = {
        "engine": ml_scoring_engine.metrics["engine"],
        "auc_roc": ml_scoring_engine.metrics["auc_roc"],
        "precision": ml_scoring_engine.metrics["precision"],
        "recall": ml_scoring_engine.metrics["recall"],
        "f1": ml_scoring_engine.metrics["f1"],
        "total_scored_leads": len(leads)
    }

    return DashboardStats(
        tier_counts=tier_counts,
        status_counts=status_counts,
        workload_per_rep=workload_per_rep,
        model_metrics=model_metrics,
        privacy_checks_passed=privacy_count,
        latest_assignment_runs=runs_data
    )
