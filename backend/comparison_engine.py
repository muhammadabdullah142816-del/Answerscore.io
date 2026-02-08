"""
Comparison Engine Agent
Generates dynamic competitor comparisons
"""
import json
from typing import Optional
from pydantic import BaseModel


class ComparisonFeature(BaseModel):
    name: str
    answerscore: str | bool
    competitor: str | bool
    advantage: str  # 'us', 'them', 'neutral'


class ComparisonResult(BaseModel):
    competitor_name: str
    slug: str
    narrative: str
    shortcomings: str
    features: list[ComparisonFeature]
    pricing_comparison: dict
    verdict: str
    seo_title: str
    seo_description: str


class ComparisonEngineAgent:
    """
    Generates SEO-optimized competitor comparisons
    """
    
    # Core AnswerScore features
    ANSWERSCORE_FEATURES = {
        "AI Visibility Tracking": True,
        "Real-time Hallucination Alerts": True,
        "Programmatic GEO Roadmap": True,
        "Entity Seeding Tools": True,
        "llms.txt Generator": True,
        "JSON-LD Schema Generator": True,
        "Citation Density Analysis": True,
        "RAG Retrieval Testing": True,
        "Competitor Benchmarking": True,
        "Traffic Estimator": True,
        "Revenue-at-Risk Calculator": True,
        "Hard-Fact Linguistic Rewrites": True,
        "Free Tier": True,
        "API Access": True,
        "Webhook Integrations": True
    }
    
    def __init__(self, mock_mode: bool = True):
        self.mock_mode = mock_mode
    
    def generate_comparison(
        self, 
        competitor_name: str,
        competitor_features: dict,
        narrative: str,
        shortcomings: str
    ) -> ComparisonResult:
        """
        Generate a comprehensive comparison
        """
        # Generate slug
        slug = competitor_name.lower().replace(" ", "-").replace(".", "")
        
        # Build feature comparison
        features = []
        
        # Compare features
        all_features = set(self.ANSWERSCORE_FEATURES.keys()) | set(competitor_features.keys())
        
        for feature in sorted(all_features):
            our_value = self.ANSWERSCORE_FEATURES.get(feature, False)
            their_value = competitor_features.get(feature, False)
            
            # Determine advantage
            if our_value and not their_value:
                advantage = "us"
            elif their_value and not our_value:
                advantage = "them"
            else:
                advantage = "neutral"
            
            features.append(ComparisonFeature(
                name=feature,
                answerscore=our_value,
                competitor=their_value,
                advantage=advantage
            ))
        
        # Pricing comparison
        pricing = {
            "answerscore": "Free tier available, Pro from $49/mo",
            "competitor": competitor_features.get("pricing", "Contact for pricing")
        }
        
        # Generate verdict
        our_advantages = sum(1 for f in features if f.advantage == "us")
        their_advantages = sum(1 for f in features if f.advantage == "them")
        
        if our_advantages > their_advantages * 1.5:
            verdict = f"AnswerScore offers {our_advantages - their_advantages} more critical GEO features than {competitor_name}, with superior real-time monitoring and a more accessible pricing model."
        elif our_advantages > their_advantages:
            verdict = f"AnswerScore provides better value with {our_advantages - their_advantages} additional features and more transparent pricing than {competitor_name}."
        else:
            verdict = f"While {competitor_name} is a solid choice, AnswerScore excels in real-time hallucination monitoring and programmatic GEO optimization."
        
        # SEO optimization
        seo_title = f"AnswerScore vs {competitor_name}: Which AI Visibility Tool is Better in 2026?"
        seo_description = f"{narrative}. Compare features, pricing, and capabilities. {shortcomings} See why AnswerScore is the superior choice for AI citation tracking."
        
        return ComparisonResult(
            competitor_name=competitor_name,
            slug=slug,
            narrative=narrative,
            shortcomings=shortcomings,
            features=features,
            pricing_comparison=pricing,
            verdict=verdict,
            seo_title=seo_title,
            seo_description=seo_description
        )
    
    def get_all_comparisons(self) -> dict:
        """
        Get all available comparisons (from data/comparisons.json)
        """
        # This would load from database in production
        return {
            "profound": {
                "name": "Profound.ai",
                "narrative": "The Legacy Enterprise Choice",
                "shortcomings": "High cost, slow update cycles, lack of real-time hallucination monitoring."
            },
            "otterly": {
                "name": "Otterly AI",
                "narrative": "Beginner-Friendly Automation",
                "shortcomings": "Basic reporting only, no technical schema generation, shallow retrieval analysis."
            },
            "semrush": {
                "name": "SEMrush",
                "narrative": "Traditional SEO Giant",
                "shortcomings": "No AI-specific features, focused on traditional search, expensive for GEO needs."
            },
            "ahrefs": {
                "name": "Ahrefs",
                "narrative": "Backlink-Focused SEO Tool",
                "shortcomings": "Limited AI visibility tracking, no citation monitoring, no GEO optimization."
            }
        }
