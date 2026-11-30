import math
from typing import Dict, Any, List, Tuple

SOURCE_EFFECTS = {
    "Referral": 1.0,
    "Inbound": 0.7,
    "Event": 0.3,
    "Medical Conference": 0.35,
    "Cold Outreach": -0.6
}

SPECIALTY_EFFECTS = {
    "Cardiology": 0.4,
    "Diabetes": 0.3,
    "Oncology": 0.2,
    "Diagnostics": 0.25,
    "Vaccines": 0.2,
    "General": 0.0
}

def calculate_score(
    visits_90d: int,
    days_since_last_contact: int,
    beds: int,
    samples_accepted: int,
    source: str,
    specialty: str,
    has_email: bool
) -> Tuple[float, str, List[Dict[str, Any]]]:
    """Calculate lead conversion probability, priority tier, and top 3 factors."""
    src_eff = SOURCE_EFFECTS.get(source, 0.1)
    spec_eff = SPECIALTY_EFFECTS.get(specialty, 0.1)
    email_penalty = 0.0 if has_email else -0.4

    # Baseline features
    f_visits = 0.35 * visits_90d
    f_contact = -0.05 * days_since_last_contact
    f_beds = 0.002 * beds
    f_samples = 0.5 * samples_accepted

    logit = -2.2 + f_visits + f_contact + f_beds + f_samples + src_eff + spec_eff + email_penalty
    prob = 1.0 / (1.0 + math.exp(-max(min(logit, 10.0), -10.0)))
    score = round(prob, 2)

    tier = "Hot" if score >= 0.70 else "Warm" if score >= 0.40 else "Cold"

    # Compute factor impacts for explainability (SHAP style)
    factors_pool = [
        {
            "feature": "visits_90d",
            "label": f"{visits_90d} visits recorded in last 90 days",
            "impact": round(f_visits, 2),
            "direction": "up" if f_visits >= 0 else "down"
        },
        {
            "feature": "days_since_last_contact",
            "label": f"Contacted {days_since_last_contact} days ago" if days_since_last_contact <= 14 else f"Inactive for {days_since_last_contact} days",
            "impact": round(f_contact, 2),
            "direction": "up" if f_contact >= 0 else "down"
        },
        {
            "feature": "beds",
            "label": f"Hospital capacity of {beds} beds",
            "impact": round(f_beds, 2),
            "direction": "up" if f_beds >= 0 else "down"
        },
        {
            "feature": "source",
            "label": f"{source} lead acquisition channel",
            "impact": round(src_eff, 2),
            "direction": "up" if src_eff >= 0 else "down"
        },
        {
            "feature": "samples_accepted",
            "label": f"{samples_accepted} clinical sample kits accepted",
            "impact": round(f_samples, 2),
            "direction": "up" if f_samples >= 0 else "down"
        }
    ]

    # Sort by absolute impact and return top 3
    factors_pool.sort(key=lambda x: abs(x["impact"]), reverse=True)
    top_3 = factors_pool[:3]

    return score, tier, top_3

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

