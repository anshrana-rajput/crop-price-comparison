from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.prices import router as prices_router
from app.api.routers.mandis import router as mandis_router
from app.core.database import Base, engine
from app.models.crop import Crop
from app.models.mandi import Mandi
from app.models.price import Price


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Crop Price Comparison API",
    description="Backend API for helping farmers compare mandi prices and make better selling decisions.",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prices_router)
app.include_router(mandis_router)

@app.get("/")
def root():
    return {
        "message": "Crop Price Comparison API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
    
