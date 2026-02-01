import os
import re
from dotenv import load_dotenv

# Attempt to load from root .env if backend .env doesn't exist or is empty
if not os.path.exists(".env") and os.path.exists("../.env.local"):
    load_dotenv("../.env.local")
elif os.path.exists(".env"):
    load_dotenv(".env")

import asyncio
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import AuditRequest, AuditResponse, BlogGenerationRequest, BlogGenerationResponse
from agents import ResearcherAgent, InvestigatorAgent, AuditorAgent, JudgeAgent, BlogGeneratorAgent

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
# We'll default to True if MOCK_MODE is not set at all
mock_env = os.getenv("MOCK_MODE")
MOCK_MODE = mock_env.lower() == "true" if mock_env else True

researcher = ResearcherAgent(mock_mode=MOCK_MODE)
investigator = InvestigatorAgent(mock_mode=MOCK_MODE)
auditor = AuditorAgent(mock_mode=MOCK_MODE)
judge = JudgeAgent(mock_mode=MOCK_MODE)
blog_generator = BlogGeneratorAgent(mock_mode=MOCK_MODE)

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

@app.post("/api/v1/blogs/generate", response_model=BlogGenerationResponse)
async def generate_blog(request: BlogGenerationRequest):
    try:
        content = await blog_generator.run(request.category, request.topic_suggestion)
        
        # Extract title and date for the filename
        # Basic parsing of frontmatter
        title_match = re.search(r'title:\s*"(.*)"', content)
        title = title_match.group(1) if title_match else "Generated Post"
        
        # Generate slug
        slug = re.sub(r'[^a-zA-Z0-9]', '-', title.lower()).strip('-')
        slug = re.sub(r'-+', '-', slug)
        
        # Determine path
        # Map category to directory
        dir_map = {
            "blog": "blog",
            "newsroom": "newsroom",
            "hallucinations": "hallucinations",
            "geo-playbook": "geo-playbook",
            "visibility-index": "visibility-index"
        }
        target_dir = dir_map.get(request.category, "blog")
        
        # Create full path (working directory is repository root)
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        filepath = os.path.join(base_dir, "content", target_dir, f"{slug}.mdx")
        
        # Ensure directory exists
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        # Write file
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
            
        return BlogGenerationResponse(
            message="Blog post generated successfully",
            slug=slug,
            filepath=filepath,
            title=title,
            category=request.category
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Generation failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
