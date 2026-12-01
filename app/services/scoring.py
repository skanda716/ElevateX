import math
from typing import Dict, Any, List, Tuple
from app.services.ml_model import ml_scoring_engine

def calculate_score(
    visits_90d: int,
    days_since_last_contact: int,
    beds: int,
    samples_accepted: int,
    source: str,
    specialty: str,
    has_email: bool
) -> Tuple[float, str, List[Dict[str, Any]]]:
    """Calculate lead conversion probability, priority tier, and top 3 factors using Scikit-learn/XGBoost model."""
    return ml_scoring_engine.predict(
        visits_90d=visits_90d,
        days_since_last_contact=days_since_last_contact,
        beds=beds,
        samples_accepted=samples_accepted,
        source=source,
        specialty=specialty,
        has_email=has_email
    )

def score_lead(lead_data: Dict[str, Any], hospital_data: Dict[str, Any]) -> Dict[str, Any]:
    """Helper wrapper to score a lead from lead and hospital dictionaries."""
    beds = hospital_data.get("bed_count") or hospital_data.get("beds") or 250
    specialty = lead_data.get("specialty", "General")
    has_email = bool(lead_data.get("email"))
    source = lead_data.get("source", "Referral")
    visits_90d = lead_data.get("visits_90d", 3 if beds > 400 else 1)
    days_since_contact = lead_data.get("days_since_last_contact", 7)
    samples_accepted = lead_data.get("samples_accepted", 2 if beds > 300 else 1)

    score, tier, top_factors = calculate_score(
        visits_90d=visits_90d,
        days_since_last_contact=days_since_contact,
        beds=beds,
        samples_accepted=samples_accepted,
        source=source,
        specialty=specialty,
        has_email=has_email
    )

    return {
        "score": score,
        "tier": tier,
        "top_factors": top_factors
    }

