"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingDown, AlertTriangle, ArrowRight, DollarSign, BarChart3, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Slider } from "../ui/slider";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import Link from "next/link";

const INDUSTRIES = {
    "saas": { name: "SaaS & Tech", lossRate: 0.32, avgRpc: 4.5 },
    "ecommerce": { name: "E-commerce", lossRate: 0.18, avgRpc: 2.2 },
    "service": { name: "Professional Services", lossRate: 0.15, avgRpc: 12.0 },
    "content": { name: "Content & Media", lossRate: 0.45, avgRpc: 0.85 },
    "local": { name: "Local Business", lossRate: 0.12, avgRpc: 8.5 }
};

export function TrafficEstimator() {
    const [traffic, setTraffic] = useState(50000);
    const [industry, setIndustry] = useState("saas");
    const [isCalculated, setIsCalculated] = useState(false);

    const results = useMemo(() => {
        const ind = (INDUSTRIES as any)[industry];
        const lostTraffic = Math.round(traffic * ind.lossRate);
        const lostRevenue = Math.round(lostTraffic * ind.avgRpc);
        const recoveryPotential = Math.round(lostRevenue * 0.65); // 65% recovery with GEO

        return {
            lostTraffic,
            lostRevenue,
            recoveryPotential,
            lossPercentage: (ind.lossRate * 100).toFixed(0)
        };
    }, [traffic, industry]);

    return (
        <Card className="max-w-4xl mx-auto overflow-hidden border-border/50 glass-strong shadow-2xl">
            <div className="grid md:grid-cols-2">
                {/* Input Section */}
                <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border/30">
                    <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20">
                        Zero-Click Loss Calculator
                    </Badge>
                    <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">
                        Estimate Your <span className="text-primary italic">AI Leakage</span>
                    </h2>

                    <div className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Current Monthly Traffic</label>
                            <div className="relative">
                                <Input
                                    type="number"
                                    value={traffic}
                                    onChange={(e) => setTraffic(Number(e.target.value))}
                                    className="bg-background/50 border-border/30 h-14 pl-12 text-xl font-bold"
                                />
                                <BarChart3 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                            </div>
                            <Slider
                                value={[traffic]}
                                min={1000}
                                max={1000000}
                                step={1000}
                                onValueChange={(v: number[]) => setTraffic(v[0])}
                                className="py-4"
                            />
                        </div>

                        <div className="space-y-3">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Industry Sector</label>
                            <Select value={industry} onValueChange={setIndustry}>
                                <SelectTrigger className="h-14 bg-background/50 border-border/30 text-lg font-medium">
                                    <SelectValue placeholder="Select industry" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(INDUSTRIES).map(([key, ind]) => (
                                        <SelectItem key={key} value={key}>{ind.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <Button
                            className="w-full h-14 rounded-xl font-black uppercase text-lg shadow-lg"
                            onClick={() => setIsCalculated(true)}
                        >
                            Calculate Potential Loss
                        </Button>
                    </div>
                </div>

                {/* Results Section */}
                <div className="p-8 md:p-12 bg-muted/30 relative">
                    <AnimatePresence mode="wait">
                        {!isCalculated ? (
                            <motion.div
                                key="intro"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-4"
                            >
                                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Info className="h-8 w-8 text-primary animate-pulse" />
                                </div>
                                <h3 className="font-bold text-xl">Enter your data to see the AI impact.</h3>
                                <p className="text-sm text-muted-foreground">We use 2026 industry benchmarks from OpenAI and Google SGE rollout data.</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="results"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-8"
                            >
                                <div className="p-6 rounded-2xl bg-destructive/10 border border-destructive/20 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 rotate-12 opacity-10">
                                        <TrendingDown className="h-16 w-16" />
                                    </div>
                                    <div className="text-xs font-bold uppercase tracking-widest text-destructive mb-1">Estimated Traffic Loss</div>
                                    <div className="text-5xl font-black text-destructive">{results.lossPercentage}%</div>
                                    <div className="text-sm font-medium mt-1 opacity-60">-{results.lostTraffic.toLocaleString()} visitors / month</div>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                                            <DollarSign className="h-3 w-3" /> Monthly Revenue at Risk
                                        </div>
                                        <div className="text-3xl font-black">${results.lostRevenue.toLocaleString()}</div>
                                    </div>

                                    <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20 relative group">
                                        <div className="absolute inset-0 bg-primary/5 animate-pulse" />
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mb-2">
                                                <TrendingDown className="h-3 w-3 rotate-180" /> Recovery Potential (with GEO)
                                            </div>
                                            <div className="text-3xl font-black text-primary">+${results.recoveryPotential.toLocaleString()}/mo</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <p className="text-xs text-muted-foreground text-center mb-6 px-4">
                                        *Based on generative-answering retrieval rates and zero-click intent modeling for 2026.
                                    </p>
                                    <Button asChild variant="outline" className="w-full h-12 rounded-xl border-primary/50 text-primary hover:bg-primary/10">
                                        <Link href="/boost-visibility" className="flex items-center gap-2">
                                            Reclaim Lost Traffic <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </Card>
    );
}
