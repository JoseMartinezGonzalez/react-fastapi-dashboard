from fastapi import APIRouter
import random
from datetime import datetime

router = APIRouter()

@router.get("/stats")
def get_stats():
    # Simulated dynamic data
    data = {
        "timestamp": datetime.utcnow().isoformat(),
        "users_online": random.randint(5, 200),
        "requests_per_minute": random.randint(10, 1000),
        "errors_last_24h": random.randint(0, 10)
    }
    return data
