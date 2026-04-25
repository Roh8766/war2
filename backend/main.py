"""
Smart Election Assistant — Secure FastAPI Backend
Implements: strict CORS, rate limiting, security headers,
input validation, structured logging, and all API endpoints.
"""
import datetime
import logging
import os
from typing import List, Optional

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, field_validator
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

# ─── Logging ────────────────────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("election_assistant")

# ─── Rate Limiter ────────────────────────────────────────────────────────────
limiter = Limiter(key_func=get_remote_address)

# ─── App Initialisation ──────────────────────────────────────────────────────
app = FastAPI(
    title="Smart Election Assistant API",
    version="2.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ─── CORS ────────────────────────────────────────────────────────────────────
# Read allowed origins from env; default to localhost for dev
_raw_origins = os.environ.get(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173",
)
ALLOWED_ORIGINS: List[str] = [o.strip() for o in _raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Accept"],
)

# ─── Security Headers Middleware ─────────────────────────────────────────────
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), camera=(), microphone=()"
    response.headers["Strict-Transport-Security"] = (
        "max-age=63072000; includeSubDomains; preload"
    )
    return response


# ─── Global Error Handlers ────────────────────────────────────────────────────
@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    logger.error("Unhandled error on %s: %s", request.url.path, exc, exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred. Please try again later."},
    )


# ─── Pydantic Models (strict input validation) ───────────────────────────────
VALID_STATES = {
    "California", "New York", "Texas", "Florida", "Illinois",
    "Pennsylvania", "Ohio", "Georgia", "North Carolina", "Michigan",
}

class UserData(BaseModel):
    state: str = Field(..., min_length=2, max_length=50)
    city: str = Field(..., min_length=2, max_length=80)
    voterStatus: str = Field(..., pattern=r"^(registered|unregistered|unsure)$")

    @field_validator("state")
    @classmethod
    def validate_state(cls, v: str) -> str:
        if v not in VALID_STATES:
            raise ValueError(f"State '{v}' is not supported.")
        return v


class PollingPlaceRequest(BaseModel):
    state: str = Field(..., min_length=2, max_length=50)
    city: str = Field(..., min_length=2, max_length=80)
    address: Optional[str] = Field(None, max_length=200)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=500)


class TimelineEvent(BaseModel):
    id: str
    title: str
    date: str
    description: str
    type: str


# ─── Data Layer ───────────────────────────────────────────────────────────────
CANDIDATE_DB = {
    "California": [
        {
            "id": "ca-1",
            "name": "Elena Reyes",
            "party": "Democrat",
            "office": "Governor",
            "city": "Los Angeles",
            "avatar": "ER",
            "color": "#3b82f6",
            "policies": ["Climate Action", "Housing Reform", "Universal Healthcare"],
            "bio": "Former State Senator with 12 years of public service, champion of renewable energy.",
        },
        {
            "id": "ca-2",
            "name": "Marcus Thorn",
            "party": "Republican",
            "office": "Governor",
            "city": "San Diego",
            "avatar": "MT",
            "color": "#ef4444",
            "policies": ["Tax Cuts", "Public Safety", "Business Growth"],
            "bio": "Business entrepreneur and retired military officer focused on economic development.",
        },
        {
            "id": "ca-3",
            "name": "Priya Singh",
            "party": "Independent",
            "office": "Senator",
            "city": "San Francisco",
            "avatar": "PS",
            "color": "#8b5cf6",
            "policies": ["Tech Regulation", "Education", "Healthcare Access"],
            "bio": "Tech policy expert advocating for balanced innovation and privacy rights.",
        },
    ],
    "New York": [
        {
            "id": "ny-1",
            "name": "James O'Brien",
            "party": "Democrat",
            "office": "Governor",
            "city": "New York City",
            "avatar": "JO",
            "color": "#3b82f6",
            "policies": ["Transit Reform", "Affordable Housing", "Education"],
            "bio": "Mayor of Buffalo for 8 years, known for urban renewal initiatives.",
        },
        {
            "id": "ny-2",
            "name": "Susan Park",
            "party": "Republican",
            "office": "Senator",
            "city": "Albany",
            "avatar": "SP",
            "color": "#ef4444",
            "policies": ["Tax Relief", "Small Business", "Law Enforcement"],
            "bio": "Former District Attorney focused on community safety and economic opportunity.",
        },
    ],
    "Texas": [
        {
            "id": "tx-1",
            "name": "Carlos Vega",
            "party": "Democrat",
            "office": "Governor",
            "city": "Houston",
            "avatar": "CV",
            "color": "#3b82f6",
            "policies": ["Border Policy", "Energy Transition", "Education Funding"],
            "bio": "Harris County Commissioner advocating for working families across Texas.",
        },
        {
            "id": "tx-2",
            "name": "Roy Henderson",
            "party": "Republican",
            "office": "Governor",
            "city": "Dallas",
            "avatar": "RH",
            "color": "#ef4444",
            "policies": ["Energy Independence", "Second Amendment", "Lower Taxes"],
            "bio": "Oil executive turned politician promoting Texas energy dominance.",
        },
    ],
}

CONSTITUENCY_DB = {
    "California": [
        {"id": "ca-d1", "name": "District 1 - Northern CA", "representative": "Rep. Doug LaMalfa", "party": "Republican", "nextElection": "Nov 2026"},
        {"id": "ca-d12", "name": "District 12 - San Francisco", "representative": "Rep. Nancy Pelosi", "party": "Democrat", "nextElection": "Nov 2026"},
        {"id": "ca-d33", "name": "District 33 - Los Angeles", "representative": "Rep. Ted Lieu", "party": "Democrat", "nextElection": "Nov 2026"},
    ],
    "New York": [
        {"id": "ny-d1", "name": "District 1 - Eastern Long Island", "representative": "Rep. Nick LaLota", "party": "Republican", "nextElection": "Nov 2026"},
        {"id": "ny-d12", "name": "District 12 - Manhattan", "representative": "Rep. Jerry Nadler", "party": "Democrat", "nextElection": "Nov 2026"},
    ],
    "Texas": [
        {"id": "tx-d1", "name": "District 1 - East Texas", "representative": "Rep. Nathaniel Moran", "party": "Republican", "nextElection": "Nov 2026"},
        {"id": "tx-d7", "name": "District 7 - Houston", "representative": "Rep. Lizzie Fletcher", "party": "Democrat", "nextElection": "Nov 2026"},
        {"id": "tx-d30", "name": "District 30 - Dallas", "representative": "Rep. Jasmine Crockett", "party": "Democrat", "nextElection": "Nov 2026"},
    ],
    "Florida": [
        {"id": "fl-d1", "name": "District 1 - Pensacola", "representative": "Rep. Matt Gaetz", "party": "Republican", "nextElection": "Nov 2026"},
        {"id": "fl-d7", "name": "District 7 - Central FL", "representative": "Rep. Cory Mills", "party": "Republican", "nextElection": "Nov 2026"},
    ],
}

# Rule-based chatbot knowledge base
CHATBOT_RULES = {
    "register": {
        "keywords": ["register", "registration", "sign up", "enroll", "how to register"],
        "response": (
            "## 📋 How to Register to Vote\n\n"
            "**Step 1 — Check Eligibility**\n"
            "You must be a U.S. citizen, at least 18 years old on Election Day, and a resident of your state.\n\n"
            "**Step 2 — Choose Your Method**\n"
            "• **Online** (42 states + DC): Visit vote.gov\n"
            "• **By Mail**: Download the National Voter Registration Form\n"
            "• **In Person**: Your local election office, DMV, or library\n\n"
            "**Step 3 — Submit Before Deadline**\n"
            "Most states require registration **15–30 days before the election**.\n\n"
            "**Step 4 — Verify Your Registration**\n"
            "Check your status at vote.gov/am-i-registered-to-vote\n\n"
            "Would you like to know about **voter ID requirements** or **polling locations**? 🗳️"
        ),
    },
    "id": {
        "keywords": ["id", "identification", "photo id", "what id", "id required", "id do i need"],
        "response": (
            "## 🪪 Voter ID Requirements\n\n"
            "ID requirements vary by state. Here's a general breakdown:\n\n"
            "**Strict Photo ID States** (TX, IN, WI, GA, etc.)\n"
            "• Must present government-issued photo ID\n"
            "• Driver's license, passport, state ID card\n\n"
            "**Non-Strict Photo ID States** (FL, MI, etc.)\n"
            "• Photo ID preferred but not always required\n"
            "• Can sign an affidavit if no photo ID\n\n"
            "**No Photo ID Required** (CA, NY, IL, etc.)\n"
            "• State uses signature matching or other methods\n"
            "• Poll workers verify using voter rolls\n\n"
            "💡 **Tip**: Always bring ID just in case — it speeds up the process!\n\n"
            "Want to know about **mail-in voting** or **polling hours**? 📬"
        ),
    },
    "mail": {
        "keywords": ["mail", "absentee", "mail-in", "mail in", "postal vote", "vote by mail"],
        "response": (
            "## 📬 How to Vote by Mail\n\n"
            "**Step 1 — Request Your Ballot**\n"
            "Apply for a mail-in ballot at your state's election website.\n"
            "Deadline: Usually **7–15 days before the election**.\n\n"
            "**Step 2 — Fill It Out Carefully**\n"
            "• Read all instructions on the ballot\n"
            "• Use the correct pen (usually black or blue ink)\n"
            "• Do NOT fold or damage the ballot\n\n"
            "**Step 3 — Return Your Ballot**\n"
            "• **By Mail**: Must be postmarked by Election Day (varies by state)\n"
            "• **Drop Box**: Find your nearest official ballot drop box\n"
            "• **In Person**: Deliver to your election office\n\n"
            "**Step 4 — Track Your Ballot**\n"
            "Many states let you track your ballot online to confirm it was received.\n\n"
            "Need help finding your **polling place** or **registration deadlines**? 🗺️"
        ),
    },
    "polling": {
        "keywords": ["polling", "poll", "where vote", "polling place", "polling station", "where do i vote", "voting location"],
        "response": (
            "## 🏛️ Finding Your Polling Place\n\n"
            "**How to Find It**\n"
            "1. Visit **vote.gov/polling-place-locator**\n"
            "2. Enter your registered address\n"
            "3. Your polling location will be shown on a map\n\n"
            "**Polling Hours**\n"
            "Most states: **6:00 AM – 8:00 PM** (local time)\n"
            "Some states open as early as 5:00 AM or close at 9:00 PM\n\n"
            "**What to Bring**\n"
            "• Your voter registration card (if you have it)\n"
            "• Valid photo ID (requirements vary by state)\n"
            "• Filled-out sample ballot (you can reference it in the booth)\n\n"
            "💡 **Pro Tip**: Vote early in the morning or after 7 PM to avoid long lines!\n\n"
            "Use our **Wizard above** to find your exact polling place. 🧙"
        ),
    },
    "early": {
        "keywords": ["early voting", "early vote", "before election day", "vote early", "pre-election"],
        "response": (
            "## ⏰ Early Voting Guide\n\n"
            "**What Is Early Voting?**\n"
            "Early voting lets you cast your ballot before Election Day — no excuse needed in most states!\n\n"
            "**Typical Early Voting Window**\n"
            "• Usually opens **10–14 days before Election Day**\n"
            "• Ends **1–3 days before Election Day**\n\n"
            "**Advantages of Early Voting**\n"
            "✅ Shorter lines than Election Day\n"
            "✅ More flexible hours (some locations open weekends)\n"
            "✅ Reduces risk if you have an emergency on Election Day\n"
            "✅ Gives you time to fix any issues with your ballot\n\n"
            "**How to Find Early Voting Sites**\n"
            "Visit your county election board's website or check vote.gov\n\n"
            "Ready to use our **Wizard** to find polling locations? 🗺️"
        ),
    },
    "candidate": {
        "keywords": ["candidate", "who is running", "candidates", "who to vote for", "ballot", "platform"],
        "response": (
            "## 🧑‍💼 Researching Candidates\n\n"
            "**Where to Find Reliable Info**\n"
            "• **Ballotpedia.org** — Non-partisan candidate profiles\n"
            "• **Vote.gov** — Official links per state\n"
            "• **League of Women Voters** — Candidate questionnaires\n"
            "• **OpenSecrets.org** — Campaign finance data\n\n"
            "**What to Look For**\n"
            "1. **Policy positions** — Do their stances match your priorities?\n"
            "2. **Track record** — What have they done previously in office?\n"
            "3. **Endorsements** — Who supports them and why?\n"
            "4. **Campaign funding** — Where does their money come from?\n\n"
            "**Evaluating Campaigns**\n"
            "Be critical of extreme claims. Look for primary sources and cross-reference multiple outlets.\n\n"
            "💡 Check our **Candidate Cards** section below the map for local profiles! 🃏"
        ),
    },
    "deadline": {
        "keywords": ["deadline", "when", "last day", "time limit", "due date", "how long"],
        "response": (
            "## 📅 Key Election Deadlines\n\n"
            "**Voter Registration Deadlines**\n"
            "• Most states: **15–30 days before Election Day**\n"
            "• Some states offer **same-day registration** (CA, NY, WI, CO, etc.)\n\n"
            "**Mail-in Ballot Request Deadlines**\n"
            "• Typically **7–15 days before Election Day**\n"
            "• Some states allow requests up to **1 day before**\n\n"
            "**Mail-in Ballot Return Deadlines**\n"
            "• Must be **postmarked by Election Day** (most states)\n"
            "• Some states require receipt by a specific date after Election Day\n\n"
            "**Early Voting**\n"
            "• Opens: Usually 10 days before Election Day\n"
            "• Closes: 1–3 days before Election Day\n\n"
            "Use our **Wizard** to see your personalized timeline! 📋"
        ),
    },
    "help": {
        "keywords": ["help", "hello", "hi", "hey", "start", "what can you do", "guide", "assist"],
        "response": (
            "## 👋 Welcome to the Election Assistant!\n\n"
            "I can help you with:\n\n"
            "🗳️ **How to Register** — Eligibility & registration steps\n"
            "🪪 **Voter ID Requirements** — What you need to bring\n"
            "📬 **Mail-in Voting** — Absentee ballot guide\n"
            "🏛️ **Finding Your Polling Place** — Location & hours\n"
            "⏰ **Early Voting** — Dates and benefits\n"
            "🧑‍💼 **Researching Candidates** — Where to find info\n"
            "📅 **Key Deadlines** — Registration & ballot deadlines\n\n"
            "Just type your question or tap one of the suggestion chips below! 💬"
        ),
    },
}


def get_chatbot_response(message: str) -> str:
    """Rule-based chatbot — matches keywords for fast, offline responses."""
    msg_lower = message.lower()
    for rule in CHATBOT_RULES.values():
        if any(kw in msg_lower for kw in rule["keywords"]):
            return rule["response"]
    return (
        "I'm not sure about that specific question. Here's what I can help with:\n\n"
        "• **How to register** — Type 'register'\n"
        "• **Voter ID** — Type 'ID'\n"
        "• **Mail-in voting** — Type 'mail'\n"
        "• **Polling places** — Type 'polling'\n"
        "• **Early voting** — Type 'early voting'\n"
        "• **Candidates** — Type 'candidates'\n"
        "• **Deadlines** — Type 'deadline'\n\n"
        "For official info, visit **vote.gov** 🗳️"
    )


def get_mock_timeline(state: str, voter_status: str) -> List[TimelineEvent]:
    base_date = datetime.date.today()
    events: List[TimelineEvent] = []

    if voter_status != "registered":
        events.append(TimelineEvent(
            id="reg-deadline",
            title=f"Voter Registration Deadline — {state}",
            date=(base_date + datetime.timedelta(days=14)).isoformat(),
            description="Last day to register to vote in the upcoming election. Check your state's specific deadline at vote.gov.",
            type="registration",
        ))

    events.append(TimelineEvent(
        id="early-voting",
        title="Early Voting Period Begins",
        date=(base_date + datetime.timedelta(days=18)).isoformat(),
        description="Early voting opens at select locations. Find your nearest early voting site on your county election board's website.",
        type="research",
    ))

    events.append(TimelineEvent(
        id="research-period",
        title="Candidate & Ballot Research Recommended",
        date=(base_date + datetime.timedelta(days=21)).isoformat(),
        description="Review your sample ballot and research candidate platforms before Election Day. Visit ballotpedia.org for non-partisan profiles.",
        type="research",
    ))

    events.append(TimelineEvent(
        id="mail-deadline",
        title="Mail-in Ballot Request Deadline",
        date=(base_date + datetime.timedelta(days=28)).isoformat(),
        description="Last day to request an absentee or mail-in ballot. Check your state's rules for return deadlines.",
        type="registration",
    ))

    events.append(TimelineEvent(
        id="election-day",
        title="🗳️ Election Day",
        date=(base_date + datetime.timedelta(days=35)).isoformat(),
        description="Polls are open from 6:00 AM to 8:00 PM (hours vary by state). Bring your ID and check your polling place location in advance.",
        type="polling",
    ))

    return events


# ─── API Routes ───────────────────────────────────────────────────────────────
@app.get("/api/health")
async def health_check():
    return {"status": "ok", "version": "2.0.0", "timestamp": datetime.datetime.utcnow().isoformat()}


@app.post("/api/timeline", response_model=List[TimelineEvent])
@limiter.limit("30/minute")
async def get_timeline(request: Request, data: UserData):
    logger.info("Timeline request — state=%s city=%s status=%s", data.state, data.city, data.voterStatus)
    return get_mock_timeline(data.state, data.voterStatus)


@app.post("/api/polling_place")
@limiter.limit("30/minute")
async def get_polling_place(request: Request, data: PollingPlaceRequest):
    logger.info("Polling place request — state=%s city=%s", data.state, data.city)
    return {
        "locationName": f"Central Community Center — {data.city}",
        "address": f"123 Democracy Ave, {data.city}, {data.state} 12345",
        "pollingHours": "6:00 AM – 8:00 PM",
        "mapQuery": f"Community Center, {data.city}, {data.state}",
    }


@app.post("/api/chat")
@limiter.limit("60/minute")
async def chat(request: Request, data: ChatRequest):
    logger.info("Chat request — message_length=%d", len(data.message))
    response = get_chatbot_response(data.message)
    return {"response": response}


@app.get("/api/candidates")
@limiter.limit("30/minute")
async def get_candidates(request: Request, state: str):
    if state not in VALID_STATES:
        raise HTTPException(status_code=400, detail="Unsupported state.")
    candidates = CANDIDATE_DB.get(state, [])
    logger.info("Candidates request — state=%s count=%d", state, len(candidates))
    return {"state": state, "candidates": candidates}


@app.get("/api/constituencies")
@limiter.limit("30/minute")
async def get_constituencies(request: Request, state: str):
    if state not in VALID_STATES:
        raise HTTPException(status_code=400, detail="Unsupported state.")
    constituencies = CONSTITUENCY_DB.get(state, [])
    logger.info("Constituencies request — state=%s count=%d", state, len(constituencies))
    return {"state": state, "constituencies": constituencies}


# ─── Static Frontend Serving ──────────────────────────────────────────────────
if os.path.exists("static"):
    logger.info("Static directory found. Serving frontend.")

    @app.get("/{rest_of_path:path}")
    async def serve_frontend(rest_of_path: str):
        if rest_of_path.startswith("api"):
            raise HTTPException(status_code=404)
        target_path = rest_of_path or "index.html"
        file_path = os.path.join("static", target_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
        index_path = os.path.join("static", "index.html")
        if os.path.exists(index_path):
            return FileResponse(index_path)
        return JSONResponse(status_code=404, content={"error": "Not found"})
else:
    logger.warning("'static' directory not found. Frontend will not be served.")

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="info")