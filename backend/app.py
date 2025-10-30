from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import asyncio
import logging
from ingest import start_background_ingestion, get_buses, get_ghost_buses

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Ghost Bus Detector API",
    description="API for detecting and tracking ghost buses using GTFS-Realtime data",
    version="1.0.0"
)

# Add CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    """Start background GTFS ingestion on startup"""
    logger.info("Starting Ghost Bus Detector API...")
    
    # Start background task for GTFS ingestion
    asyncio.create_task(start_background_ingestion())

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Ghost Bus Detector API",
        "version": "1.0.0",
        "endpoints": {
            "buses": "/buses",
            "ghost_buses": "/ghost-buses",
            "health": "/health"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "ghost-bus-detector"}

@app.get("/buses", response_model=List[Dict[str, Any]])
async def get_bus_positions():
    """Get current bus positions"""
    try:
        buses = get_buses()
        logger.info(f"Returning {len(buses)} bus positions")
        return buses
    except Exception as e:
        logger.error(f"Error getting bus positions: {e}")
        return []

@app.get("/buses/count")
async def get_bus_count():
    """Get count of current buses"""
    try:
        buses = get_buses()
        return {"count": len(buses), "timestamp": asyncio.get_event_loop().time()}
    except Exception as e:
        logger.error(f"Error getting bus count: {e}")
        return {"count": 0, "error": str(e)}

@app.get("/ghost-buses", response_model=List[Dict[str, Any]])
async def get_ghost_bus_positions():
    """Get detected ghost buses"""
    try:
        ghost_buses = get_ghost_buses()
        logger.info(f"Returning {len(ghost_buses)} ghost bus positions")
        return ghost_buses
    except Exception as e:
        logger.error(f"Error getting ghost bus positions: {e}")
        return []

@app.get("/ghost-buses/count")
async def get_ghost_bus_count():
    """Get count of detected ghost buses"""
    try:
        ghost_buses = get_ghost_buses()
        return {"count": len(ghost_buses), "timestamp": asyncio.get_event_loop().time()}
    except Exception as e:
        logger.error(f"Error getting ghost bus count: {e}")
        return {"count": 0, "error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 