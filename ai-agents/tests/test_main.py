import pytest
from fastapi.testclient import TestClient
from src.main import app

client = TestClient(app)


def test_root():
    """Test root endpoint"""
    response = client.get("/")
    assert response.status_code == 200
    assert "service" in response.json()
    assert response.json()["service"] == "CodeOrchestra AI Agents"


def test_health_check():
    """Test health check endpoint"""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
    assert "timestamp" in response.json()


def test_chat_endpoint():
    """Test chat endpoint"""
    payload = {
        "prompt": "Hello, world!",
        "max_tokens": 100,
        "temperature": 0.7,
    }
    response = client.post("/api/chat", json=payload)
    # Without API key, we expect the mock response
    assert response.status_code == 200
    assert "response" in response.json()


def test_analyze_endpoint():
    """Test analyze endpoint"""
    payload = {
        "text": "This is a test text for analysis.",
        "analysis_type": "sentiment",
    }
    response = client.post("/api/analyze", json=payload)
    assert response.status_code == 200
    assert "result" in response.json()
    assert "analysis_type" in response.json()


def test_code_review_endpoint():
    """Test code review endpoint"""
    payload = {
        "code": "def hello():\n    print('hello')",
        "language": "python",
    }
    response = client.post("/api/code-review", json=payload)
    assert response.status_code == 200
    assert "review" in response.json()
    assert "language" in response.json()
    assert response.json()["language"] == "python"


def test_code_review_validation():
    """Test code review endpoint validation"""
    # Missing required fields
    response = client.post("/api/code-review", json={})
    assert response.status_code == 422
