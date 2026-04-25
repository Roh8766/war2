from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_get_timeline_success():
    data = {"state": "California", "city": "Los Angeles", "voterStatus": "unregistered"}
    response = client.post("/api/timeline", json=data)
    assert response.status_code == 200
    events = response.json()
    assert len(events) == 3
    assert events[0]["id"] == "reg-deadline"
    assert events[0]["type"] == "registration"

def test_get_timeline_registered():
    data = {"state": "California", "city": "Los Angeles", "voterStatus": "registered"}
    response = client.post("/api/timeline", json=data)
    assert response.status_code == 200
    events = response.json()
    assert len(events) == 2
    assert "reg-deadline" not in [e["id"] for e in events]

def test_get_timeline_missing_state():
    data = {"state": "", "city": "Los Angeles", "voterStatus": "registered"}
    response = client.post("/api/timeline", json=data)
    assert response.status_code == 400

def test_get_polling_place_success():
    data = {"state": "New York", "city": "Albany"}
    response = client.post("/api/polling_place", json=data)
    assert response.status_code == 200
    res_data = response.json()
    assert "locationName" in res_data
    assert res_data["locationName"] == "Central High School Gym - Albany"

def test_get_polling_place_missing_fields():
    data = {"state": "", "city": "Albany"}
    response = client.post("/api/polling_place", json=data)
    assert response.status_code == 400
