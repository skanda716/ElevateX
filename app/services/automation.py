import os
import datetime
from typing import Dict, Any, List
import httpx
from app.services.nosql_store import nosql_store

DEFAULT_WORKFLOWS = [
    {
        "id": "wf-n8n-hot-lead",
        "name": "Hot Lead Instant Rep Routing & SMS/Email Alert",
        "engine": "n8n",
        "trigger": "lead.scored >= 0.70",
        "status": "Active",
        "actions": ["Mask PII (Presidio)", "SciPy Hungarian Assign", "Veeva CRM Sync", "Notify Rep Mobile App"]
    },
    {
        "id": "wf-pa-leave-rebalance",
        "name": "Representative Leave Auto-Reallocation Flow",
        "engine": "Power Automate",
        "trigger": "rep.is_on_leave == true",
        "status": "Active",
        "actions": ["Unassign Open Hospital Leads", "Exclude On-Leave Reps", "Re-run Priority Matrix", "Notify Manager on Teams"]
    },
    {
        "id": "wf-n8n-stalled-deal",
        "name": "Stalled Opportunity GenAI Outreach Nudge",
        "engine": "n8n",
        "trigger": "days_since_last_contact > 14",
        "status": "Active",
        "actions": ["Generate OpenAI Clinical Follow-up", "Check DPDPA Consent", "Push Draft to Rep Copilot"]
    }
]

def trigger_workflow(event_type: str, payload: Dict[str, Any], webhook_url: str | None = None) -> Dict[str, Any]:
    """
    Executes an n8n / Power Automate workflow trigger, dispatches optional HTTP webhook,
    and persists the event in MongoDB NoSQL store.
    """
    target_url = webhook_url or os.getenv("N8N_WEBHOOK_URL") or os.getenv("POWER_AUTOMATE_WEBHOOK_URL")
    delivery_status = "executed_locally"

    if target_url:
        try:
            resp = httpx.post(target_url, json={"event": event_type, "payload": payload}, timeout=3.0)
            delivery_status = f"webhook_dispatched ({resp.status_code})"
        except Exception as e:
            delivery_status = f"webhook_queued_offline ({str(e)[:40]})"

    event_doc = {
        "event_type": event_type,
        "engine": "n8n / Power Automate",
        "delivery_status": delivery_status,
        "payload": payload,
        "timestamp": datetime.datetime.utcnow().isoformat() + "Z"
    }
    nosql_store.insert_document("automation_events", event_doc)
    return event_doc

def get_n8n_blueprint() -> Dict[str, Any]:
    """Returns a valid importable n8n workflow JSON blueprint."""
    return {
        "name": "PharmaLead AI - Hot Lead Qualification & Hungarian Routing",
        "nodes": [
            {
                "parameters": {"httpMethod": "POST", "path": "pharmalead-hot-lead"},
                "name": "PharmaLead Webhook Trigger",
                "type": "n8n-nodes-base.webhook",
                "position": [250, 300]
            },
            {
                "parameters": {"url": "http://localhost:8000/assign/batch", "method": "POST"},
                "name": "SciPy Hungarian Optimizer",
                "type": "n8n-nodes-base.httpRequest",
                "position": [500, 300]
            },
            {
                "parameters": {"url": "http://localhost:8000/integrations/crm/sync", "method": "POST"},
                "name": "Sync Veeva / Salesforce CRM",
                "type": "n8n-nodes-base.httpRequest",
                "position": [750, 300]
            }
        ],
        "connections": {
            "PharmaLead Webhook Trigger": {"main": [[{"node": "SciPy Hungarian Optimizer", "type": "main", "index": 0}]]},
            "SciPy Hungarian Optimizer": {"main": [[{"node": "Sync Veeva / Salesforce CRM", "type": "main", "index": 0}]]}
        }
    }
