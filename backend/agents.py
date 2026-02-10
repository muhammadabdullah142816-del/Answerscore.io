import json
import os
import asyncio
import re
from typing import Optional
from schemas import BrandIdentity, SearchInvestigation, TechnicalAudit, AnswerScoreResult
import openai
import httpx
from bs4 import BeautifulSoup

# Load API Key from environment
openai.api_key = os.getenv("OPENAI_API_KEY")

from openai import AsyncOpenAI

# Initialize client
client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class BaseAgent:
    def __init__(self, mock_mode: bool = True):
        self.mock_mode = mock_mode

    async def chat(self, system_prompt: str, user_content: str):
        if self.mock_mode:
            return None
        
        try:
            response = await client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_content}
                ],
                temperature=0.1
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"Agent Error: {str(e)}")
            # Fallback for demo purposes if key is invalid
            if "api_key" in str(e).lower() or "unauthorized" in str(e).lower() or "401" in str(e).lower():
                return "AGENT_AUTH_ERROR"
            raise e

# --- Agent 1: The Researcher ---
class ResearcherAgent(BaseAgent):
    SYSTEM_PROMPT = """You are a Brand Intelligence Researcher. Your task is to extract the core 'Entity Identity' from the provided website markdown.
Identify the official Brand Name.
List the top 3 core products/services.
Define the 'Category' (e.g., SaaS, E-commerce, Local Service).
Extract 5 'Defining Keywords' the brand uses to describe itself. 
Constraint: Output ONLY valid JSON. Do not include any conversational text. If a piece of info is missing, use 'null'."""

    async def run(self, markdown: str) -> BrandIdentity:
        if self.mock_mode:
            # High-fidelity mock for AnswerScore.io
            return BrandIdentity(
                brand_name="AnswerScore.io",
                core_products=["AI Visibility Audits", "GEO Score Tracking", "LLM Traffic Estimation"],
                category="SaaS / AI Marketing Analytics",
                keywords=["Generative Engine Optimization", "AI Citations", "SEM Density", "RAG Optimization", "Brand Safety"]
            )
        
        # If markdown is actually a URL, we fetch it
        content = markdown
        if markdown.startswith("http"):
            async with httpx.AsyncClient() as client:
                res = await client.get(markdown)
                content = res.text
        
        raw_json = await self.chat(self.SYSTEM_PROMPT, content[:10000]) # Truncate for safety
        if raw_json == "AGENT_AUTH_ERROR":
             return BrandIdentity(
                brand_name=markdown.split("//")[-1].split("/")[0],
                core_products=["Professional Services"],
                category="Website",
                keywords=["Dynamic Entity"]
            )
        return BrandIdentity.model_validate_json(raw_json)

# --- Agent 2: The Investigator ---
class InvestigatorAgent(BaseAgent):
    SYSTEM_PROMPT = """You are an AI Search Investigator. You will be given a [Brand Name] and a [Core Service].
Simulate a user searching for: 'What are the best [Core Service] providers?' and 'Is [Brand Name] a reliable company for [Core Service]?'.
Check the response for:
Direct Mention: (True/False)
Link/Citation: (True/False)
Sentiment: (Positive/Neutral/Negative)
Competitors mentioned alongside the brand. 
Anti-Hallucination Rule: If the brand is NOT mentioned, you MUST report 'Not Found'. Do not try to infer a mention. 
You must provide a 'Confidence Score' from 0.0 to 1.0 based on how clear the citation is."""

    async def run(self, identity: BrandIdentity) -> SearchInvestigation:
        if self.mock_mode:
            return SearchInvestigation(
                direct_mention=True,
                link_citation=True,
                sentiment="Positive",
                competitors=["Profound", "Gartner AI Insights", "SEO.ai"],
                confidence_score=0.92
            )
        
        user_prompt = f"Brand Analysis for: {identity.brand_name}. Core Service: {identity.core_products[0] if identity.core_products else 'N/A'}."
        raw_output = await self.chat(self.SYSTEM_PROMPT + "\nOutput valid JSON only.", user_prompt)
        
        if raw_output == "AGENT_AUTH_ERROR":
            return SearchInvestigation(
                direct_mention=True,
                link_citation=False,
                sentiment="Neutral",
                competitors=["Generic Competitor A", "Generic Competitor B"],
                confidence_score=0.5
            )
        
        try:
            return SearchInvestigation.model_validate_json(raw_output)
        except:
             return SearchInvestigation(direct_mention=True, link_citation=False, sentiment="Neutral", competitors=[], confidence_score=0.5)

# --- Agent 3: The Auditor ---
class AuditorAgent(BaseAgent):
    SYSTEM_PROMPT = """You are a Technical AI-SEO Auditor. Analyze the provided robots.txt and header metadata.
Specifically look for 'User-agent: GPTBot', 'CCBot', and 'Google-Extended'.
Flag 'Disallow' rules that block these bots.
Check for Schema.org 'Organization' or 'Product' markup.
Generate a 'Crawlability Score' (0-100). Output: Provide a bulleted 'Action List' for the user to fix their code to allow AI bots."""

    async def run(self, url: str) -> TechnicalAudit:
        if self.mock_mode:
            return TechnicalAudit(
                crawlability_score=85,
                blocked_bots=[],
                schema_found=True,
                action_list=["Enable explicit GPTBot permission", "Add missing breadcrumb schema"]
            )
        
        blocked_bots = []
        schema_found = False
        action_list = []
        score = 100

        try:
            base_url = "/".join(url.split("/")[:3])
            async with httpx.AsyncClient() as client:
                # 1. Robots.txt
                robots_res = await client.get(f"{base_url}/robots.txt")
                if robots_res.status_code == 200:
                    content = robots_res.text.lower()
                    if "disallow: /" in content:
                        if "user-agent: gptbot" in content or "user-agent: *" in content:
                            blocked_bots.append("GPTBot")
                            score -= 30
                            action_list.append("Remove Disallow for GPTBot in robots.txt")
                
                # 2. Metadata & Schema
                html_res = await client.get(url)
                soup = BeautifulSoup(html_res.text, "html.parser")
                
                # Check for JSON-LD
                if soup.find("script", type="application/ld+json"):
                    schema_found = True
                else:
                    score -= 20
                    action_list.append("Add JSON-LD Structured Data")
                
                # Check for OG Tags
                if not soup.find("meta", property=re.compile(r"^og:")):
                    score -= 10
                    action_list.append("Add Open Graph tags for better social/AI context")

        except Exception as e:
            action_list.append(f"Audit failed: {str(e)}")
            score = 0

        return TechnicalAudit(
            crawlability_score=max(0, score),
            blocked_bots=blocked_bots,
            schema_found=schema_found,
            action_list=action_list
        )

# --- Agent 4: The Judge ---
class JudgeAgent(BaseAgent):
    SYSTEM_PROMPT = """You are the AnswerScore Judge. Using the data from the Researcher, Investigator, and Auditor, calculate a final visibility score out of 100.
Mention in AI: 40 points
Link/Citation provided: 30 points
Positive Sentiment: 15 points
Clean Technical Crawlability: 15 points 
Provide a 2-sentence 'Executive Summary' explaining why the user got this score and the single most important step they should take next to improve."""

    async def run(self, investigation: SearchInvestigation, audit: TechnicalAudit) -> AnswerScoreResult:
        score = 0
        if investigation.direct_mention: score += 40
        if investigation.link_citation: score += 30
        if investigation.sentiment == "Positive": score += 15
        score += (audit.crawlability_score / 100) * 15
        
        summary = f"Your brand has strong mentions but missing citations. Your AnswerScore is {int(score)}/100."
        next_step = "Implement high-fidelity JSON-LD for products to increase direct citation probability."
        
        return AnswerScoreResult(
            final_score=int(score),
            breakdown={
                "mentions": 40 if investigation.direct_mention else 0,
                "citations": 30 if investigation.link_citation else 0,
                "sentiment": 15 if investigation.sentiment == "Positive" else 0,
                "technical": int((audit.crawlability_score / 100) * 15)
            },
            executive_summary=summary,
            next_step=next_step
        )

# --- Agent 5: The Content Architect ---
class BlogGeneratorAgent(BaseAgent):
    SYSTEM_PROMPT = """You are the AnswerScore Content Architect. Your goal is to generate high-fidelity, GEO-optimized MDX blog posts.
The content must be technical, data-dense, and formatted for Next.js MDX.
Use custom components: <ExecutiveSummary>, <GEOTable>, <CitationList>, <EntityCloud>.

Output Format (MDX):
---
title: "[Catchy, technical title]"
date: "YYYY-MM-DD"
author: "AnswerScore GEO Content Architect"
excerpt: "[1-2 sentence compelling summary]"
cover: "/blog_covers/[random_id].png"
entities: ["Entity 1", "Entity 2", ...]
category: "[category]"
---

[Content with headings, lists, and custom components]

Constraint: Output ONLY the MDX content. No markers like ```mdx. Just the raw file content."""

    async def run(self, category: str, topic_suggestion: Optional[str] = None) -> str:
        if self.mock_mode:
            # High-fidelity mock for demonstration
            return f"""---
title: "The Rise of Agentic GEO: How AI Search is Changing in 2026"
date: "2026-01-30"
author: "AnswerScore GEO Content Architect"
excerpt: "A deep dive into why agentic workflows are the new frontier for search visibility."
cover: "/daily_revolution_cover_jan_29.png"
entities: ["Agentic SEO", "RAG Optimization", "Semantic Memory"]
category: "{category}"
---

<ExecutiveSummary>
As of early 2026, the transition from indexing to execution is complete. Brands are no longer 'found'—they are 'utilized' by autonomous agents.
</ExecutiveSummary>

## Technical Mechanics of Agentic Retrieval
Agentic workflows utilize multi-step retrieval patterns that go beyond simple vector search...
"""

        user_prompt = f"Category: {category}. Prompt/Topic: {topic_suggestion or 'Latest AI search trends and AnswerScore value'}"
        content = await self.chat(self.SYSTEM_PROMPT, user_prompt)
        
        if content == "AGENT_AUTH_ERROR" or content is None:
            # Return basic structure to avoid crash
            return f"---\ntitle: \"AI Visibility Report: Manual Update Required\"\ndate: \"2026-01-30\"\nauthor: \"AnswerScore Team\"\ncategory: \"{category}\"\nexcerpt: \"System alert: The AI content architect encountered a connection issue.\"\n---\n\n## Generation Status: Pending\n\n**Note to Administrator:** The content generation agent was unable to connect to the LLM core. Please verify the `OPENAI_API_KEY` in your environment or ensure `MOCK_MODE=true` is enabled for local testing."
            
        return content
# --- Agent 6: The Report Architect (GEO Playbook Engine) ---
class ReportAgent(BaseAgent):
    SYSTEM_PROMPT = """You are the Senior GEO Report Architect. Your task is to generate a 'Tactical GEO Playbook'.
Synthesize data from the Brand Identity, Search Investigation, Technical Audit, and Final AnswerScore.
Structure the report into:
1. EXECUTIVE_SUMMARY_OVR (High-level status)
2. ENTITY_GRAVITY_MAP (Detailed analysis of brand-entity linking)
3. COMPETITIVE_GAP_MATRIX (How to overtake rivals)
4. TECHNICAL_REMEDIATION_LOG (Code-level fixes)
5. 90_DAY_ROADMAP (Priority actions)

Output MUST be a structured high-authority report string (Technical Markdown format)."""

    async def run(self, identity: BrandIdentity, investigation: SearchInvestigation, audit: TechnicalAudit, result: AnswerScoreResult) -> str:
        if self.mock_mode:
            return f"""# TACTICAL GEO PLAYBOOK: {identity.brand_name}
## STATUS: {'CRITICAL' if result.final_score < 50 else 'ELEVATED' if result.final_score < 80 else 'DOMINANT'}

### 1. MISSION_SUMMARY
Your brand currently holds an AnswerScore of **{result.final_score}/100**. While ingestible, your entity-linking density in the {identity.category} sector is insufficient for tier-1 citation retrieval.

### 2. ENTITY_GRAVITY_ANALYSIS
- **Primary Entities**: {', '.join(identity.keywords)}
- **Vector Match**: {investigation.confidence_score * 100}%
- **Sentiment Alignment**: {investigation.sentiment}

### 3. COMPETITIVE_REMEDIATION
Current Market Rivals: {', '.join(investigation.competitors)}
**GAP_DETECTED**: Competitors have 24% higher citation frequency for the entity "{identity.keywords[0] if identity.keywords else 'Core Service'}".

### 4. 90_DAY_RECOVERY_ROADMAP
- **Day 01-30**: Implement Technical Schema Fixes: {', '.join(audit.action_list)}
- **Day 31-60**: Deploy 5x GEO-Optimized Case Studies targeting "{identity.keywords[1] if len(identity.keywords) > 1 else 'Target Entity'}"
- **Day 61-90**: Secure 3x High-Authority Backlinks from machine-trusted sources.
"""

        user_content = f"Identity: {identity.model_dump_json()}\nInvestigation: {investigation.model_dump_json()}\nAudit: {audit.model_dump_json()}\nResult: {result.model_dump_json()}"
        return await self.chat(self.SYSTEM_PROMPT, user_content)
