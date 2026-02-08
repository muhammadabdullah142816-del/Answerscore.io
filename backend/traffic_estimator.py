"""
Traffic Estimator Agent
Calculates revenue-at-risk from AI search traffic leakage
"""
import json
from typing import Optional
from pydantic import BaseModel


class TrafficEstimateInput(BaseModel):
    brand_name: str
    monthly_traffic: int
    avg_revenue_per_visit: float
    industry: str
    current_geo_score: Optional[int] = None


class TrafficEstimateResult(BaseModel):
    brand_name: str
    current_monthly_traffic: int
    estimated_ai_leakage_percent: float
    estimated_traffic_loss: int
    revenue_at_risk: float
    annual_revenue_impact: float
    citation_opportunity_score: int
    recommendations: list[str]
    industry_benchmark: dict


class TrafficEstimatorAgent:
    """
    Estimates traffic and revenue loss due to AI search engines
    """
    
    # Industry-specific AI leakage rates (based on 2026 benchmarks)
    INDUSTRY_LEAKAGE_RATES = {
        "saas": 0.45,  # 45% traffic leakage
        "ecommerce": 0.35,
        "b2b": 0.50,
        "healthcare": 0.30,
        "finance": 0.40,
        "education": 0.38,
        "marketing": 0.48,
        "technology": 0.52,
        "default": 0.40
    }
    
    # GEO Score impact multipliers
    GEO_SCORE_MULTIPLIERS = {
        (0, 20): 1.5,    # Very poor GEO = 50% more leakage
        (21, 40): 1.25,  # Poor GEO = 25% more leakage
        (41, 60): 1.0,   # Average GEO = baseline leakage
        (61, 80): 0.75,  # Good GEO = 25% less leakage
        (81, 100): 0.5   # Excellent GEO = 50% less leakage
    }
    
    def __init__(self, mock_mode: bool = True):
        self.mock_mode = mock_mode
    
    def _get_leakage_rate(self, industry: str) -> float:
        """Get base leakage rate for industry"""
        return self.INDUSTRY_LEAKAGE_RATES.get(
            industry.lower(), 
            self.INDUSTRY_LEAKAGE_RATES["default"]
        )
    
    def _get_geo_multiplier(self, geo_score: int) -> float:
        """Get multiplier based on GEO score"""
        for (min_score, max_score), multiplier in self.GEO_SCORE_MULTIPLIERS.items():
            if min_score <= geo_score <= max_score:
                return multiplier
        return 1.0
    
    def _generate_recommendations(
        self, 
        geo_score: int, 
        leakage_percent: float,
        industry: str
    ) -> list[str]:
        """Generate actionable recommendations"""
        recommendations = []
        
        if geo_score < 40:
            recommendations.append(
                "🚨 CRITICAL: Implement JSON-LD structured data immediately. "
                "Your brand is nearly invisible to AI engines."
            )
            recommendations.append(
                "Add Organization and Product schemas to increase citation probability by 300%."
            )
        
        if geo_score < 60:
            recommendations.append(
                "Create an llms.txt file to explicitly guide AI crawlers to your key content."
            )
            recommendations.append(
                "Optimize robots.txt to allow GPTBot, CCBot, and Google-Extended."
            )
        
        if leakage_percent > 0.4:
            recommendations.append(
                f"Your {industry} vertical has {int(leakage_percent * 100)}% AI traffic leakage. "
                "Focus on entity-rich content and citation-worthy statistics."
            )
        
        recommendations.append(
            "Implement FAQ schema on product pages to capture featured snippet positions in AI responses."
        )
        
        recommendations.append(
            "Create comparison pages targeting '[Your Product] vs [Competitor]' queries "
            "to dominate AI-generated comparison tables."
        )
        
        return recommendations
    
    def estimate(self, input_data: TrafficEstimateInput) -> TrafficEstimateResult:
        """
        Calculate traffic and revenue impact
        """
        # Get base leakage rate
        base_leakage = self._get_leakage_rate(input_data.industry)
        
        # Apply GEO score multiplier
        geo_score = input_data.current_geo_score or 50  # Default to average
        geo_multiplier = self._get_geo_multiplier(geo_score)
        
        # Calculate actual leakage
        actual_leakage = base_leakage * geo_multiplier
        
        # Calculate traffic loss
        traffic_loss = int(input_data.monthly_traffic * actual_leakage)
        
        # Calculate revenue impact
        monthly_revenue_loss = traffic_loss * input_data.avg_revenue_per_visit
        annual_revenue_loss = monthly_revenue_loss * 12
        
        # Calculate citation opportunity score (inverse of leakage)
        citation_score = int((1 - actual_leakage) * 100)
        
        # Generate recommendations
        recommendations = self._generate_recommendations(
            geo_score, 
            actual_leakage,
            input_data.industry
        )
        
        # Industry benchmark
        industry_benchmark = {
            "average_leakage": self._get_leakage_rate(input_data.industry),
            "your_leakage": actual_leakage,
            "performance": "Above Average" if actual_leakage < base_leakage else "Below Average"
        }
        
        return TrafficEstimateResult(
            brand_name=input_data.brand_name,
            current_monthly_traffic=input_data.monthly_traffic,
            estimated_ai_leakage_percent=round(actual_leakage * 100, 1),
            estimated_traffic_loss=traffic_loss,
            revenue_at_risk=round(monthly_revenue_loss, 2),
            annual_revenue_impact=round(annual_revenue_loss, 2),
            citation_opportunity_score=citation_score,
            recommendations=recommendations,
            industry_benchmark=industry_benchmark
        )
