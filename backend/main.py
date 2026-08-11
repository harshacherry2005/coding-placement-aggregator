from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models.schemas import PlatformHandles, AggregatedDashboardData
from services.aggregator_service import get_aggregated_dashboard

app = FastAPI(
    title="Student Coding Profile & Placement Readiness Aggregator API",
    description="Multi-platform analytics engine and data science Placement Readiness Index calculator.",
    version="1.0.0"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Placement Readiness Aggregator API",
        "version": "1.0.0",
        "docs_url": "/docs"
    }

@app.post("/api/dashboard", response_model=AggregatedDashboardData)
async def fetch_dashboard(handles: PlatformHandles):
    """
    Fetch aggregated stats, PRI score, peer benchmarks, and placement recommendations.
    """
    try:
        return await get_aggregated_dashboard(handles)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error aggregating coding profile data: {str(e)}")

@app.get("/api/demo-dashboard", response_model=AggregatedDashboardData)
async def get_demo_dashboard():
    """
    Returns pre-loaded demo dashboard for instant visual presentation.
    """
    default_handles = PlatformHandles(
        leetcode="neal_wu",
        codeforces="tourist",
        hackerrank="genghis_code",
        codechef="genghis_chef"
    )
    return await get_aggregated_dashboard(default_handles)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
