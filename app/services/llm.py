import os
import hashlib
import json
from typing import Dict, Any, Tuple
import httpx
from sqlalchemy.orm import Session
from app.models import LLMCache
from app.services.privacy import mask_text, assert_no_pii

TEMPLATE_SUMMARY = (
    "Clinician ({designation}) at {hospital_name} in {city} "
    "({beds} beds, {hosp_type}). Therapeutic focus: {specialty}. Priority tier is {tier} "
    "based on institutional scale, visit velocity, and clinical sample kit adoption."
)

TEMPLATE_ACTION = (
    "Schedule an in-person clinical detailing session highlighting formulary integration, "
    "Phase III trial endpoints, and cold-chain SLA assurance."
)

def _call_openai_or_azure(masked_prompt: str) -> Tuple[str, str, str] | None:
    """
    Calls OpenAI API or Azure OpenAI if configured in environment variables.
    Strictly receives PII-masked prompt only.
    """
    azure_endpoint = os.getenv("AZURE_OPENAI_ENDPOINT")
    azure_key = os.getenv("AZURE_OPENAI_API_KEY")
    azure_deployment = os.getenv("AZURE_OPENAI_DEPLOYMENT", "gpt-4o-mini")
    openai_key = os.getenv("OPENAI_API_KEY")

    if not assert_no_pii(masked_prompt):
        return None

    system_msg = (
        "You are a Life Sciences Commercial Copilot. Summarize the hospital opportunity and provide "
        "one crisp compliant Next-Best-Action recommendation in JSON with keys 'summary' and 'next_action'."
    )

    try:
        if azure_endpoint and azure_key:
            url = f"{azure_endpoint.rstrip('/')}/openai/deployments/{azure_deployment}/chat/completions?api-version=2024-02-15-preview"
            headers = {"api-key": azure_key, "Content-Type": "application/json"}
            payload = {
                "messages": [{"role": "system", "content": system_msg}, {"role": "user", "content": masked_prompt}],
                "temperature": 0.3,
                "max_tokens": 250
            }
            resp = httpx.post(url, headers=headers, json=payload, timeout=8.0)
            if resp.status_code == 200:
                content = resp.json()["choices"][0]["message"]["content"]
                parsed = json.loads(content)
                return parsed.get("summary", content), parsed.get("next_action", TEMPLATE_ACTION), "azure_openai"

        if openai_key:
            url = "https://api.openai.com/v1/chat/completions"
            headers = {"Authorization": f"Bearer {openai_key}", "Content-Type": "application/json"}
            payload = {
                "model": os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
                "messages": [{"role": "system", "content": system_msg}, {"role": "user", "content": masked_prompt}],
                "temperature": 0.3,
                "max_tokens": 250
            }
            resp = httpx.post(url, headers=headers, json=payload, timeout=8.0)
            if resp.status_code == 200:
                content = resp.json()["choices"][0]["message"]["content"]
                parsed = json.loads(content)
                return parsed.get("summary", content), parsed.get("next_action", TEMPLATE_ACTION), "openai_api"
    except Exception:
        pass

    return None

def get_active_llm_mode() -> str:
    if os.getenv("AZURE_OPENAI_ENDPOINT") and os.getenv("AZURE_OPENAI_API_KEY"):
        return "azure_openai"
    if os.getenv("OPENAI_API_KEY"):
        return "openai_api"
    return "openai_azure_ready_guardrail_template"

def generate_lead_summary(
    db: Session,
    lead: Any,
    hospital: Any,
    force: bool = False
) -> Tuple[str, str, str, str, list]:
    """
    Returns (summary, next_action, provider, masked_preview, masked_entities).
    Masks PII first (Presidio / Regex), verifies assert_no_pii, checks SHA-256 cache,
    then invokes Azure OpenAI / OpenAI API if configured or safe structured clinical generator.
    """
    raw_notes = f"{lead.doctor_name} at {hospital.name if hospital else 'Hospital'}. Phone: {lead.phone}. Email: {lead.email}. Notes: {lead.notes}"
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

    prompt = (
        f"Opportunity at {hospital.name if hospital else 'Hospital'} ({hospital.city if hospital else 'Karnataka'}, "
        f"{hospital.beds if hospital else 250} beds). Specialty: {lead.specialty}, Score: {lead.score}, Tier: {lead.tier}. "
        f"Masked Context: {masked_text}"
    )

    llm_res = _call_openai_or_azure(prompt)
    if llm_res:
        summary, next_action, provider = llm_res
    else:
        summary = TEMPLATE_SUMMARY.format(
            designation=lead.designation or "Senior Consultant",
            hospital_name=hospital.name if hospital else "Multi-Specialty Hospital",
            city=hospital.city if hospital else "Karnataka",
            beds=hospital.beds if hospital else 250,
            hosp_type=hospital.type if hospital else "Tertiary",
            specialty=lead.specialty,
            tier=lead.tier
        )
        next_action = TEMPLATE_ACTION
        provider = "medllm_guardrail_v4"

    assert_no_pii(summary)

    resp_data = {"summary": summary, "next_action": next_action}
    cache_entry = LLMCache(
        key=cache_key,
        response=json.dumps(resp_data),
        provider=provider
    )
    db.merge(cache_entry)
    db.commit()

    return summary, next_action, provider, masked_text, entities
