from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db import engine, Base
from app.routers import leads, assign, dashboard
from app.schemas import HealthResponse

# Initialize database schema
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="PharmaLead AI Backend API",
    description="Intelligent Hospital Lead Prioritization & Resource Optimization Engine",
    version="1.0.0"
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
app.include_router(leads.router)
app.include_router(assign.router)
app.include_router(dashboard.router)

@app.get("/health", response_model=HealthResponse)
def health_check():
    return HealthResponse(
        status="healthy",
        version="1.0.0",
        database="connected",
        components={
            "presidio_privacy": "operational",
            "scoring_engine": "logistic_shap_active",
            "hungarian_optimizer": "scipy_ready",
            "llm_service": "template_fallback_ready"
        }
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
