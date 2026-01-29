import pytest
from httpx import AsyncClient
from .main import app

@pytest.mark.asyncio
async def test_audit_endpoint():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        response = await ac.post("/api/v1/audit", json={
            "url": "https://answerscore.io",
            "content_markdown": "# AnswerScore.io\nWe provide AI visibility audits."
        })
    
    assert response.status_code == 200
    data = response.json()
    assert "identity" in data
    assert "score" in data
    assert data["identity"]["brand_name"] == "AnswerScore.io"
    assert data["score"]["final_score"] > 0
    print("\n✅ Audit Orchestration Successful")
    print(f"Final Score: {data['score']['final_score']}")
