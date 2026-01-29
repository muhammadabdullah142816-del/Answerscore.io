import os
from dotenv import load_dotenv
load_dotenv() # Load variables from .env BEFORE other imports

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .schemas import AuditRequest, AuditResponse
from .agents import ResearcherAgent, InvestigatorAgent, AuditorAgent, JudgeAgent
import asyncio

app = FastAPI(title="AnswerScore AI Citation Audit API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize agents in mock mode by default for testing
MOCK_MODE = os.getenv("MOCK_MODE", "True").lower() == "true"

researcher = ResearcherAgent(mock_mode=MOCK_MODE)
investigator = InvestigatorAgent(mock_mode=MOCK_MODE)
auditor = AuditorAgent(mock_mode=MOCK_MODE)
judge = JudgeAgent(mock_mode=MOCK_MODE)

@app.post("/api/v1/audit", response_model=AuditResponse)
async def run_audit(request: AuditRequest):
    try:
        # Step 1: Research Phase (Sequential)
        # If it's a domain/URL, use it directly
        url = request.content_markdown
        if not url.startswith("http"):
            url = f"https://{url}" if "." in url else url

        identity = await researcher.run(url)
        
        # Step 2: Investigation & Technical Audit (Parallel)
        investigation_task = investigator.run(identity)
        audit_task = auditor.run(url if url.startswith("http") else "https://answerscore.io")
        
        investigation, technical = await asyncio.gather(investigation_task, audit_task)
        
        # Step 3: Scoring Phase (Sequential)
        score = await judge.run(investigation, technical)
        
        return AuditResponse(
            identity=identity,
            investigation=investigation,
            technical=technical,
            score=score
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
