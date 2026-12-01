import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from app.db import engine, Base
from app.routers import leads, assign, dashboard, auth, analytics, integrations
from app.schemas import HealthResponse
from app.services.llm import get_active_llm_mode
from app.services.privacy import get_privacy_engine
from app.services.ml_model import ml_scoring_engine

# Initialize database schema
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="PharmaLead AI Enterprise Backend API",
    description="Intelligent Hospital Lead Prioritization, XGBoost/Scikit-learn Scoring, NLP Extraction, OAuth2 RBAC Security, Plotly Analytics & n8n Automation",
    version="2.0.0"
)

# Enable CORS for frontend Vite dev server & production builds
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routers
app.include_router(auth.router)
app.include_router(leads.router)
app.include_router(assign.router)
app.include_router(dashboard.router)
app.include_router(analytics.router)
app.include_router(integrations.router)

@app.get("/health", response_model=HealthResponse)
def health_check():
    return HealthResponse(
        status="healthy",
        version="2.0.0",
        database="sqlalchemy_postgres_ready_plus_mongodb",
        llm_mode=get_active_llm_mode(),
        privacy_engine=get_privacy_engine(),
        model_loaded=True,
        components={
            "ai_ml": ml_scoring_engine.engine_name,
            "nlp": "sklearn_tfidf_spacy_ner",
            "security": "oauth2_jwt_rbac_fernet",
            "hungarian_optimizer": "scipy_ready",
            "analytics": "plotly_7_powerbi_csv",
            "automation": "n8n_power_automate"
        }
    )

# Serve built React frontend (dist/) for unified public single-URL cloud deployment
DIST_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "dist")
if os.path.isdir(DIST_DIR):
    assets_dir = os.path.join(DIST_DIR, "assets")
    if os.path.isdir(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/")
    def serve_spa_root():
        return FileResponse(os.path.join(DIST_DIR, "index.html"))

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", "8000"))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=False)
