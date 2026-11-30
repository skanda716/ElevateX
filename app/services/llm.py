import hashlib
import json
from typing import Dict, Any, Tuple
from sqlalchemy.orm import Session
from app.models import LLMCache
from app.services.privacy import mask_text, assert_no_pii

TEMPLATE_SUMMARY = (
    "Dr. {doctor_name} ({designation}) is associated with {hospital_name} in {city} "
    "({beds} beds, {hosp_type}). Focus area is {specialty}. Priority tier is {tier} "
    "based on hospital scale, visit frequency, and historical sample kit engagement."
)

TEMPLATE_ACTION = (
    "Schedule an in-person clinical detailing session highlighting formulary integration "
    "and trial outcomes. Prioritize cold-chain delivery assurance and peer-review studies."
)

def generate_lead_summary(
    db: Session,
    lead: Any,
    hospital: Any,
    force: bool = False
) -> Tuple[str, str, str, str, list]:
    """
    Returns (summary, next_action, provider, masked_preview, masked_entities).
    Masks PII first, then checks SHA-256 cache.
    """
    raw_notes = f"{lead.doctor_name} at {hospital.name}. Phone: {lead.phone}. Notes: {lead.notes}"
    masked_text, entities = mask_text(raw_notes)

    cache_key = hashlib.sha256(f"{lead.id}:{lead.score}:{masked_text}".encode()).hexdigest()

    if not force:
        cached = db.query(LLMCache).filter(LLMCache.key == cache_key).first()
        if cached:
            try:
                data = json.loads(cached.response)
                return data["summary"], data["next_action"], cached.provider, masked_text, entities
            except Exception:
                pass

    summary = TEMPLATE_SUMMARY.format(
        doctor_name=lead.doctor_name,
        designation=lead.designation or "Senior Consultant",
        hospital_name=hospital.name if hospital else "Multi-Specialty Hospital",
        city=hospital.city if hospital else "Karnataka",
        beds=hospital.beds if hospital else 250,
        hosp_type=hospital.type if hospital else "Tertiary",
        specialty=lead.specialty,
        tier=lead.tier
    )

    next_action = TEMPLATE_ACTION
    assert_no_pii(summary)

    resp_data = {"summary": summary, "next_action": next_action}
    cache_entry = LLMCache(
        key=cache_key,
        response=json.dumps(resp_data),
        provider="template"
    )
    db.merge(cache_entry)
    db.commit()

    return summary, next_action, "template", masked_text, entities
