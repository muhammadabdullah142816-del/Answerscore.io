from pydantic import BaseModel, Field
from typing import List, Optional

# --- Agent 1: Researcher Schemas ---
class BrandIdentity(BaseModel):
    brand_name: Optional[str] = Field(None, description="Official Brand Name")
    core_products: List[str] = Field(default_factory=list, description="Top 3 core products/services")
    category: Optional[str] = Field(None, description="Category (e.g., SaaS, E-commerce, Local Service)")
    keywords: List[str] = Field(default_factory=list, description="5 Defining Keywords")

# --- Agent 2: Investigator Schemas ---
class SearchInvestigation(BaseModel):
    direct_mention: bool
    link_citation: bool
    sentiment: str = Field(pattern="^(Positive|Neutral|Negative)$")
    competitors: List[str]
    confidence_score: float = Field(ge=0.0, le=1.0)

# --- Agent 3: Auditor Schemas ---
class TechnicalAudit(BaseModel):
    crawlability_score: int = Field(ge=0, le=100)
    blocked_bots: List[str]
    schema_found: bool
    action_list: List[str]

# --- Agent 4: Judge Schemas ---
class AnswerScoreResult(BaseModel):
    final_score: int = Field(ge=0, le=100)
    breakdown: dict
    executive_summary: str
    next_step: str

# --- Orchestration Schemas ---
class AuditRequest(BaseModel):
    url: Optional[str] = None
    content_markdown: str

class AuditResponse(BaseModel):
    identity: BrandIdentity
    investigation: SearchInvestigation
    technical: TechnicalAudit
    score: AnswerScoreResult
# --- Blog Generation Schemas ---
class BlogGenerationRequest(BaseModel):
    category: str = Field(..., description="Target category: blog, newsroom, hallucinations, geo-playbook, or visibility-index")
    topic_suggestion: Optional[str] = Field(None, description="Optional topic or prompt for the AI")

class BlogGenerationResponse(BaseModel):
    message: str
    slug: str
    filepath: str
    title: str
    category: str
