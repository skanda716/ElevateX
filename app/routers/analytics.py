import io
import csv
import json
from typing import Dict, Any
from fastapi import APIRouter, Depends
from fastapi.responses import HTMLResponse, StreamingResponse
from sqlalchemy.orm import Session
import plotly.graph_objects as go
import plotly.io as pio

from app.db import get_db
from app.models import Lead, Representative
from app.services.ml_model import ml_scoring_engine

router = APIRouter(prefix="/analytics", tags=["analytics-plotly-bi"])

@router.get("/ml-metrics")
def get_ml_model_metrics():
    """Return live Scikit-learn / XGBoost training metrics and feature importances."""
    return ml_scoring_engine.metrics

@router.get("/plotly")
def get_plotly_charts(db: Session = Depends(get_db)) -> Dict[str, Any]:
    """Generate real Plotly interactive chart specifications for React & BI dashboards."""
    leads = db.query(Lead).all()
    reps = db.query(Representative).all()

    # 1. Pipeline Value by Specialty
    spec_values: Dict[str, float] = {}
    spec_counts: Dict[str, int] = {}
    tier_counts = {"Hot": 0, "Warm": 0, "Cold": 0}

    for l in leads:
        spec_values[l.specialty] = spec_values.get(l.specialty, 0.0) + float(l.est_value or 50000.0)
        spec_counts[l.specialty] = spec_counts.get(l.specialty, 0) + 1
        tier_counts[l.tier] = tier_counts.get(l.tier, 0) + 1

    fig_bar = go.Figure(data=[
        go.Bar(
            x=list(spec_values.keys()),
            y=[round(v / 1000.0, 1) for v in spec_values.values()],
            marker_color=["#14b8a6", "#06b6d4", "#10b981", "#6366f1", "#f59e0b", "#ec4899"],
            text=[f"${round(v/1000)}k ({spec_counts[k]} leads)" for k, v in spec_values.items()],
            textposition="auto"
        )
    ])
    fig_bar.update_layout(
        title="Pipeline Value ($K) by Therapeutic Specialty (Plotly)",
        template="plotly_dark",
        paper_bgcolor="rgba(15,23,42,0.0)",
        plot_bgcolor="rgba(15,23,42,0.0)",
        margin=dict(l=30, r=20, t=45, b=35),
        height=320
    )

    # 2. Rep Workload vs Capacity
    rep_names = [r.name for r in reps]
    rep_loads = [db.query(Lead).filter(Lead.assigned_rep_id == r.id).count() for r in reps]
    rep_caps = [r.capacity for r in reps]

    fig_rep = go.Figure(data=[
        go.Bar(name="Assigned Leads", x=rep_names, y=rep_loads, marker_color="#14b8a6"),
        go.Bar(name="Max Capacity", x=rep_names, y=rep_caps, marker_color="#334155")
    ])
    fig_rep.update_layout(
        barmode="group",
        title="Representative Workload vs Capacity (Hungarian Balanced)",
        template="plotly_dark",
        paper_bgcolor="rgba(15,23,42,0.0)",
        plot_bgcolor="rgba(15,23,42,0.0)",
        margin=dict(l=30, r=20, t=45, b=40),
        height=320
    )

    # 3. Tier Donut
    fig_tier = go.Figure(data=[
        go.Pie(
            labels=list(tier_counts.keys()),
            values=list(tier_counts.values()),
            hole=0.55,
            marker_colors=["#f43f5e", "#f59e0b", "#64748b"]
        )
    ])
    fig_tier.update_layout(
        title="Lead Priority Tier Distribution",
        template="plotly_dark",
        paper_bgcolor="rgba(15,23,42,0.0)",
        margin=dict(l=20, r=20, t=45, b=20),
        height=300
    )

    return {
        "engine": "Python Plotly 7.1.0",
        "specialty_pipeline": json.loads(pio.to_json(fig_bar)),
        "rep_workload": json.loads(pio.to_json(fig_rep)),
        "tier_distribution": json.loads(pio.to_json(fig_tier)),
        "summary_data": {
            "specialties": [
                {"specialty": k, "value_usd": spec_values[k], "count": spec_counts[k]}
                for k in spec_values
            ],
            "reps": [
                {"name": r.name, "city": r.home_city, "assigned": rep_loads[i], "capacity": r.capacity, "is_on_leave": bool(r.is_on_leave)}
                for i, r in enumerate(reps)
            ],
            "tiers": tier_counts
        }
    }

@router.get("/plotly-report", response_class=HTMLResponse)
def get_plotly_html_report(db: Session = Depends(get_db)):
    """Serve a live standalone interactive Plotly HTML dashboard for executive & Power BI embedding."""
    charts = get_plotly_charts(db)
    fig1 = pio.from_json(json.dumps(charts["specialty_pipeline"]))
    fig2 = pio.from_json(json.dumps(charts["rep_workload"]))
    html1 = pio.to_html(fig1, full_html=False, include_plotlyjs="cdn")
    html2 = pio.to_html(fig2, full_html=False, include_plotlyjs=False)

    return f"""
    <!DOCTYPE html>
    <html>
    <head>
      <title>PharmaLead AI — Interactive Plotly Executive Analytics</title>
      <style>
        body {{ background:#020617; color:#f8fafc; font-family:system-ui,sans-serif; margin:0; padding:24px; }}
        .grid {{ display:grid; grid-template-columns:1fr; gap:24px; max-width:1200px; margin:auto; }}
        .card {{ background:#0f172a; border:1px solid #1e293b; border-radius:16px; padding:16px; }}
        h1 {{ color:#2dd4bf; margin-bottom:4px; }}
        p {{ color:#94a3b8; font-size:14px; margin-top:0; }}
      </style>
    </head>
    <body>
      <div class="grid">
        <div>
          <h1>PharmaLead AI — Plotly Executive Analytics Report</h1>
          <p>Live SQLAlchemy / PostgreSQL-compatible telemetry rendered with Python Plotly 7.1.0</p>
        </div>
        <div class="card">{html1}</div>
        <div class="card">{html2}</div>
      </div>
    </body>
    </html>
    """

@router.get("/export/csv")
def export_powerbi_tableau_csv(db: Session = Depends(get_db)):
    """Export live leads & opportunity analytics dataset in CSV format for Power BI & Tableau."""
    leads = db.query(Lead).all()
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["LeadID", "DoctorName", "Hospital", "City", "Specialty", "Score", "Tier", "Status", "AssignedRep", "EstimatedValueUSD"])

    for l in leads:
        writer.writerow([
            l.id,
            l.doctor_name,
            l.hospital.name if l.hospital else "",
            l.hospital.city if l.hospital else "",
            l.specialty,
            l.score,
            l.tier,
            l.status,
            l.assigned_rep.name if l.assigned_rep else "Unassigned",
            l.est_value or 50000
        ])

    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=pharmalead_bi_export.csv"}
    )
