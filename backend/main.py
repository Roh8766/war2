from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import datetime

app = FastAPI(title="Smart Election Assistant API")

# Add CORS middleware to allow React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for simplicity in dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserData(BaseModel):
    state: str
    city: str
    voterStatus: str # "registered", "unregistered", "unsure"

class TimelineEvent(BaseModel):
    id: str
    title: str
    date: str
    description: str
    type: str # "registration", "research", "polling"

class PollingPlaceRequest(BaseModel):
    state: str
    city: str
    address: Optional[str] = None

# Mock Data for Timeline
def get_mock_timeline(state: str, voter_status: str) -> List[TimelineEvent]:
    base_date = datetime.date.today()
    events = []
    
    if voter_status != "registered":
        events.append(TimelineEvent(
            id="reg-deadline",
            title=f"Voter Registration Deadline - {state}",
            date=(base_date + datetime.timedelta(days=14)).isoformat(),
            description="Last day to register to vote in the upcoming election.",
            type="registration"
        ))
    
    events.append(TimelineEvent(
        id="research-period",
        title="Candidate & Ballot Research",
        date=(base_date + datetime.timedelta(days=21)).isoformat(),
        description="Review sample ballots and research candidate platforms.",
        type="research"
    ))
    
    events.append(TimelineEvent(
        id="election-day",
        title="Election Day",
        date=(base_date + datetime.timedelta(days=35)).isoformat(),
        description="Polls are open from 7:00 AM to 8:00 PM.",
        type="polling"
    ))
    
    return events

@app.post("/api/timeline", response_model=List[TimelineEvent])
async def get_timeline(data: UserData):
    if not data.state:
        raise HTTPException(status_code=400, detail="State is required")
    return get_mock_timeline(data.state, data.voterStatus)

@app.post("/api/polling_place")
async def get_polling_place(data: PollingPlaceRequest):
    if not data.state or not data.city:
        raise HTTPException(status_code=400, detail="State and city are required")
    
    # Mocking Google Civic API / Maps integration
    return {
        "locationName": f"Central High School Gym - {data.city}",
        "address": f"123 Main St, {data.city}, {data.state} 12345",
        "pollingHours": "7:00 AM - 8:00 PM",
        "mapQuery": f"Central High School, {data.city}, {data.state}"
    }

@app.get("/api/health")
async def health_check():
    return {"status": "ok"}
