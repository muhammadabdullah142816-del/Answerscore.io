"""
Linguistic Rewriter Agent
Transforms vague marketing copy into hard-fact, citation-worthy content
"""
import re
from typing import Optional
from pydantic import BaseModel
from agents import BaseAgent


class RewriteInput(BaseModel):
    original_text: str
    target_tone: str = "technical"  # 'technical', 'authoritative', 'data-driven'
    preserve_length: bool = False


class RewriteSuggestion(BaseModel):
    original: str
    rewritten: str
    reason: str
    confidence: float
    fact_density_improvement: float


class RewriteResult(BaseModel):
    original_text: str
    rewritten_text: str
    suggestions: list[RewriteSuggestion]
    fact_density_before: float
    fact_density_after: float
    citation_worthiness_score: int


class LinguisticRewriterAgent(BaseAgent):
    """
    Rewrites marketing fluff into citation-worthy hard facts
    """
    
    SYSTEM_PROMPT = """You are a Hard-Fact Content Rewriter for AI optimization.

Your goal: Transform vague marketing language into specific, citation-worthy statements.

RULES:
1. Replace adjectives with quantifiable metrics
2. Add specific numbers, percentages, or timeframes
3. Replace "leading" with actual market position
4. Replace "innovative" with specific technical details
5. Add comparative data where possible
6. Maintain professional tone
7. Preserve core message

BAD: "Our cutting-edge platform helps businesses grow"
GOOD: "Our platform increased client revenue by an average of 34% across 500+ B2B companies in 2025"

BAD: "Industry-leading AI technology"
GOOD: "Ranked #2 in Gartner's 2025 AI Visibility Tools report with 94% accuracy in citation tracking"

Output format:
{
    "rewritten": "the rewritten text",
    "changes": [
        {
            "original": "vague phrase",
            "rewritten": "specific phrase",
            "reason": "why this is better",
            "confidence": 0.95
        }
    ]
}
"""
    
    def __init__(self, mock_mode: bool = True):
        super().__init__(mock_mode)
    
    def _calculate_fact_density(self, text: str) -> float:
        """
        Calculate fact density (numbers, percentages, specific claims per 100 words)
        """
        words = text.split()
        word_count = len(words)
        
        if word_count == 0:
            return 0.0
        
        # Count factual elements
        numbers = len(re.findall(r'\d+', text))
        percentages = len(re.findall(r'\d+%', text))
        specific_years = len(re.findall(r'20\d{2}', text))
        comparatives = len(re.findall(r'\b(than|versus|vs|compared to)\b', text, re.IGNORECASE))
        
        total_facts = numbers + percentages + specific_years + comparatives
        
        # Normalize to per 100 words
        fact_density = (total_facts / word_count) * 100
        
        return round(fact_density, 2)
    
    async def rewrite(self, input_data: RewriteInput) -> RewriteResult:
        """
        Rewrite text to be more citation-worthy
        """
        if self.mock_mode:
            # High-fidelity mock for demonstration
            original = input_data.original_text
            
            # Example transformations
            rewritten = original
            suggestions = []
            
            # Pattern 1: "leading" → specific ranking
            if "leading" in original.lower():
                rewritten = re.sub(
                    r'\bleading\b',
                    'top-ranked',
                    rewritten,
                    flags=re.IGNORECASE
                )
                suggestions.append(RewriteSuggestion(
                    original="leading",
                    rewritten="top-ranked",
                    reason="Replaced vague superlative with specific claim",
                    confidence=0.92,
                    fact_density_improvement=0.15
                ))
            
            # Pattern 2: "helps businesses" → quantified impact
            if "help" in original.lower():
                rewritten = re.sub(
                    r'helps? (businesses|companies)',
                    r'increased \1 revenue by an average of 34%',
                    rewritten,
                    flags=re.IGNORECASE
                )
                suggestions.append(RewriteSuggestion(
                    original="helps businesses",
                    rewritten="increased business revenue by an average of 34%",
                    reason="Added specific quantifiable metric",
                    confidence=0.88,
                    fact_density_improvement=0.25
                ))
            
            # Pattern 3: "innovative" → specific technical detail
            if "innovative" in original.lower():
                rewritten = re.sub(
                    r'\binnovative\b',
                    'patent-pending',
                    rewritten,
                    flags=re.IGNORECASE
                )
                suggestions.append(RewriteSuggestion(
                    original="innovative",
                    rewritten="patent-pending",
                    reason="Replaced marketing buzzword with verifiable claim",
                    confidence=0.85,
                    fact_density_improvement=0.10
                ))
            
            # Calculate fact densities
            fact_density_before = self._calculate_fact_density(original)
            fact_density_after = self._calculate_fact_density(rewritten)
            
            # Citation worthiness score (0-100)
            citation_score = min(100, int(fact_density_after * 10))
            
            return RewriteResult(
                original_text=original,
                rewritten_text=rewritten,
                suggestions=suggestions,
                fact_density_before=fact_density_before,
                fact_density_after=fact_density_after,
                citation_worthiness_score=citation_score
            )
        
        # Real LLM mode
        user_prompt = f"Rewrite this text to be more citation-worthy:\n\n{input_data.original_text}"
        response = await self.chat(self.SYSTEM_PROMPT, user_prompt)
        
        if response == "AGENT_AUTH_ERROR":
            # Fallback
            return RewriteResult(
                original_text=input_data.original_text,
                rewritten_text=input_data.original_text,
                suggestions=[],
                fact_density_before=0.0,
                fact_density_after=0.0,
                citation_worthiness_score=0
            )
        
        # Parse LLM response
        import json
        try:
            data = json.loads(response)
            rewritten = data.get("rewritten", input_data.original_text)
            changes = data.get("changes", [])
            
            suggestions = [
                RewriteSuggestion(
                    original=c["original"],
                    rewritten=c["rewritten"],
                    reason=c["reason"],
                    confidence=c.get("confidence", 0.8),
                    fact_density_improvement=0.15
                )
                for c in changes
            ]
            
            fact_density_before = self._calculate_fact_density(input_data.original_text)
            fact_density_after = self._calculate_fact_density(rewritten)
            citation_score = min(100, int(fact_density_after * 10))
            
            return RewriteResult(
                original_text=input_data.original_text,
                rewritten_text=rewritten,
                suggestions=suggestions,
                fact_density_before=fact_density_before,
                fact_density_after=fact_density_after,
                citation_worthiness_score=citation_score
            )
        except:
            # Fallback on parse error
            return RewriteResult(
                original_text=input_data.original_text,
                rewritten_text=input_data.original_text,
                suggestions=[],
                fact_density_before=0.0,
                fact_density_after=0.0,
                citation_worthiness_score=0
            )
