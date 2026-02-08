"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, TrendingDown, DollarSign, BarChart3, Sparkles, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TrafficEstimateResult {
    brand_name: string;
    current_monthly_traffic: number;
    estimated_ai_leakage_percent: number;
    estimated_traffic_loss: number;
    revenue_at_risk: number;
    annual_revenue_impact: number;
    citation_opportunity_score: number;
    recommendations: string[];
    industry_benchmark: {
        average_leakage: number;
        your_leakage: number;
        performance: string;
    };
}

export function TrafficCalculator() {
    const [brandName, setBrandName] = useState("");
    const [monthlyTraffic, setMonthlyTraffic] = useState("");
    const [revenuePerVisit, setRevenuePerVisit] = useState("");
    const [industry, setIndustry] = useState("technology");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<TrafficEstimateResult | null>(null);
    const [error, setError] = useState("");

    const handleCalculate = async () => {
        setError("");
        setLoading(true);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
            const response = await fetch(`${apiUrl}/api/v1/traffic-estimate`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    brand_name: brandName,
                    monthly_traffic: parseInt(monthlyTraffic),
                    avg_revenue_per_visit: parseFloat(revenuePerVisit),
                    industry: industry,
                })
            });

            if (!response.ok) {
                throw new Error("Calculation failed");
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError("Failed to calculate traffic estimate. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Input Form */}
            <Card className="p-8 rounded-[3rem] border-2 border-border/50 bg-card/50 backdrop-blur-sm">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Revenue-at-Risk Calculator</h3>
                        <p className="text-sm text-muted-foreground">Enter your metrics to calculate AI traffic leakage</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="brand">Brand Name</Label>
                            <Input
                                id="brand"
                                placeholder="e.g., AnswerScore"
                                value={brandName}
                                onChange={(e) => setBrandName(e.target.value)}
                                className="h-12"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="industry">Industry</Label>
                            <Select value={industry} onValueChange={setIndustry}>
                                <SelectTrigger id="industry" className="h-12">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="saas">SaaS</SelectItem>
                                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                                    <SelectItem value="b2b">B2B Services</SelectItem>
                                    <SelectItem value="healthcare">Healthcare</SelectItem>
                                    <SelectItem value="finance">Finance</SelectItem>
                                    <SelectItem value="education">Education</SelectItem>
                                    <SelectItem value="marketing">Marketing</SelectItem>
                                    <SelectItem value="technology">Technology</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="traffic">Monthly Organic Traffic</Label>
                            <Input
                                id="traffic"
                                type="number"
                                placeholder="e.g., 50000"
                                value={monthlyTraffic}
                                onChange={(e) => setMonthlyTraffic(e.target.value)}
                                className="h-12"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="revenue">Avg Revenue Per Visit ($)</Label>
                            <Input
                                id="revenue"
                                type="number"
                                step="0.01"
                                placeholder="e.g., 2.50"
                                value={revenuePerVisit}
                                onChange={(e) => setRevenuePerVisit(e.target.value)}
                                className="h-12"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 p-4 rounded-2xl bg-destructive/10 text-destructive border border-destructive/20">
                            <AlertCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">{error}</span>
                        </div>
                    )}

                    <Button
                        onClick={handleCalculate}
                        disabled={loading || !brandName || !monthlyTraffic || !revenuePerVisit}
                        className="w-full h-14 rounded-full text-base font-black uppercase tracking-widest"
                        size="lg"
                    >
                        {loading ? "Calculating..." : "Calculate Revenue Impact"}
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </Card>

            {/* Results */}
            {result && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="p-6 rounded-[2rem] border-2 border-destructive/20 bg-destructive/5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
                                    <TrendingDown className="w-5 h-5 text-destructive" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Traffic Loss</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-destructive">{result.estimated_traffic_loss.toLocaleString()}</div>
                                <div className="text-sm text-muted-foreground">visits/month ({result.estimated_ai_leakage_percent}% leakage)</div>
                            </div>
                        </Card>

                        <Card className="p-6 rounded-[2rem] border-2 border-destructive/20 bg-destructive/5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
                                    <DollarSign className="w-5 h-5 text-destructive" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Monthly Risk</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-destructive">${result.revenue_at_risk.toLocaleString()}</div>
                                <div className="text-sm text-muted-foreground">revenue at risk</div>
                            </div>
                        </Card>

                        <Card className="p-6 rounded-[2rem] border-2 border-primary/20 bg-primary/5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-primary" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Opportunity</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-primary">{result.citation_opportunity_score}</div>
                                <div className="text-sm text-muted-foreground">citation score /100</div>
                            </div>
                        </Card>
                    </div>

                    {/* Annual Impact */}
                    <Card className="p-8 rounded-[3rem] border-2 border-border/50 bg-gradient-to-br from-destructive/10 to-destructive/5">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-2">Annual Revenue Impact</div>
                                <div className="text-5xl font-black text-destructive">${result.annual_revenue_impact.toLocaleString()}</div>
                            </div>
                            <div className="w-20 h-20 rounded-full bg-destructive/20 flex items-center justify-center">
                                <BarChart3 className="w-10 h-10 text-destructive" />
                            </div>
                        </div>
                    </Card>

                    {/* Industry Benchmark */}
                    <Card className="p-6 rounded-[2rem] border-2 border-border/50">
                        <h4 className="text-lg font-black uppercase tracking-tight mb-4">Industry Benchmark</h4>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <div className="text-xs text-muted-foreground mb-1">Industry Average</div>
                                <div className="text-2xl font-bold">{(result.industry_benchmark.average_leakage * 100).toFixed(1)}%</div>
                            </div>
                            <div>
                                <div className="text-xs text-muted-foreground mb-1">Your Leakage</div>
                                <div className="text-2xl font-bold text-destructive">{(result.industry_benchmark.your_leakage * 100).toFixed(1)}%</div>
                            </div>
                            <div>
                                <div className="text-xs text-muted-foreground mb-1">Performance</div>
                                <Badge variant={result.industry_benchmark.performance === "Above Average" ? "default" : "destructive"}>
                                    {result.industry_benchmark.performance}
                                </Badge>
                            </div>
                        </div>
                    </Card>

                    {/* Recommendations */}
                    <Card className="p-8 rounded-[3rem] border-2 border-primary/20 bg-primary/5">
                        <h4 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary" />
                            Recovery Roadmap
                        </h4>
                        <div className="space-y-4">
                            {result.recommendations.map((rec, index) => (
                                <div key={index} className="flex gap-4 p-4 rounded-2xl bg-background/50 border border-border/50">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 font-black text-primary">
                                        {index + 1}
                                    </div>
                                    <p className="text-sm leading-relaxed">{rec}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
