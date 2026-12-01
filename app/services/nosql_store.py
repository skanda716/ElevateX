import os
import json
import datetime
from typing import Dict, Any, List

try:
    from pymongo import MongoClient
    PYMONGO_AVAILABLE = True
except ImportError:
    PYMONGO_AVAILABLE = False

try:
    import mongomock
    MONGOMOCK_AVAILABLE = True
except ImportError:
    MONGOMOCK_AVAILABLE = False

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "data")
os.makedirs(DATA_DIR, exist_ok=True)
NOSQL_BACKING_FILE = os.path.join(DATA_DIR, "mongo_crm_store.json")

class NoSQLDocumentStore:
    """
    MongoDB Document Store for unstructured clinical interaction notes,
    CRM sync payloads, and n8n/Power Automate execution logs.
    Connects to live MONGODB_URI if configured, otherwise uses PyMongo/MongoMock + disk persistence.
    """
    def __init__(self):
        self.mongo_uri = os.getenv("MONGODB_URI")
        self.mode = "mongomock_persisted"
        self.db = None

        if self.mongo_uri and PYMONGO_AVAILABLE:
            try:
                client = MongoClient(self.mongo_uri, serverSelectionTimeoutMS=2000)
                client.admin.command("ping")
                self.db = client["pharmalead_nosql"]
                self.mode = "mongodb_live"
            except Exception:
                self.db = None

        if self.db is None and MONGOMOCK_AVAILABLE:
            client = mongomock.MongoClient()
            self.db = client["pharmalead_nosql"]
            self.mode = "pymongo_mongomock"
            self._hydrate_from_disk()

    def _hydrate_from_disk(self):
        if not os.path.exists(NOSQL_BACKING_FILE) or self.db is None:
            return
        try:
            with open(NOSQL_BACKING_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
            for col_name, docs in data.items():
                if isinstance(docs, list) and docs:
                    self.db[col_name].insert_many(docs)
        except Exception:
            pass

    def _persist_to_disk(self):
        if self.mode == "mongodb_live" or self.db is None:
            return
        try:
            snapshot = {}
            for col_name in ["clinical_notes", "crm_sync_logs", "automation_events"]:
                docs = list(self.db[col_name].find({}, {"_id": 0}))
                snapshot[col_name] = docs
            with open(NOSQL_BACKING_FILE, "w", encoding="utf-8") as f:
                json.dump(snapshot, f, indent=2, default=str)
        except Exception:
            pass

    def insert_document(self, collection: str, doc: Dict[str, Any]) -> Dict[str, Any]:
        payload = {**doc, "timestamp": doc.get("timestamp") or datetime.datetime.utcnow().isoformat() + "Z"}
        if self.db is not None:
            self.db[collection].insert_one(dict(payload))
            self._persist_to_disk()
        return payload

    def list_documents(self, collection: str, limit: int = 20) -> List[Dict[str, Any]]:
        if self.db is None:
            return []
        docs = list(self.db[collection].find({}, {"_id": 0}))
        return list(reversed(docs))[:limit]

    def get_stats(self) -> Dict[str, Any]:
        if self.db is None:
            return {"mode": "unavailable", "collections": {}}
        return {
            "mode": self.mode,
            "collections": {
                "clinical_notes": self.db["clinical_notes"].count_documents({}),
                "crm_sync_logs": self.db["crm_sync_logs"].count_documents({}),
                "automation_events": self.db["automation_events"].count_documents({})
            }
        }

nosql_store = NoSQLDocumentStore()
