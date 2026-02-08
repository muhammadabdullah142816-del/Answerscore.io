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

# --- Traffic Estimator Schemas ---
class TrafficEstimateRequest(BaseModel):
    brand_name: str
    monthly_traffic: int = Field(gt=0, description="Current monthly traffic")
    avg_revenue_per_visit: float = Field(gt=0, description="Average revenue per visit in USD")
    industry: str = Field(default="technology", description="Industry vertical")
    current_geo_score: Optional[int] = Field(None, ge=0, le=100, description="Current GEO score if available")

class TrafficEstimateResponse(BaseModel):
    brand_name: str
    current_monthly_traffic: int
    estimated_ai_leakage_percent: float
    estimated_traffic_loss: int
    revenue_at_risk: float
    annual_revenue_impact: float
    citation_opportunity_score: int
    recommendations: List[str]
    industry_benchmark: dict

# --- Comparison Engine Schemas ---
class ComparisonRequest(BaseModel):
    competitor_slug: str = Field(..., description="Competitor slug (e.g., 'profound', 'otterly')")

class ComparisonFeature(BaseModel):
    name: str
    answerscore: str | bool
    competitor: str | bool
    advantage: str

class ComparisonResponse(BaseModel):
    competitor_name: str
    slug: str
    narrative: str
    shortcomings: str
    features: List[ComparisonFeature]
    pricing_comparison: dict
    verdict: str
    seo_title: str
    seo_description: str

# --- Linguistic Rewriter Schemas ---
class RewriteRequest(BaseModel):
    original_text: str = Field(..., min_length=10, description="Text to rewrite")
    target_tone: str = Field(default="technical", description="Target tone: technical, authoritative, data-driven")
    preserve_length: bool = Field(default=False, description="Try to preserve original length")

class RewriteSuggestion(BaseModel):
    original: str
    rewritten: str
    reason: str
    confidence: float
    fact_density_improvement: float

class RewriteResponse(BaseModel):
    original_text: str
    rewritten_text: str
    suggestions: List[RewriteSuggestion]
    fact_density_before: float
    fact_density_after: float
    citation_worthiness_score: int

