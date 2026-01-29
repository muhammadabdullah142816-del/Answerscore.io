"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingDown, AlertTriangle, ArrowRight, Info } from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";

export function TrafficCalculator() {
    const [monthlyRevenue, setMonthlyRevenue] = useState([50000]);
    const [aiAnswerDensity, setAiAnswerDensity] = useState([40]);
    const [currentCtr, setCurrentCtr] = useState([5]);

    const results = useMemo(() => {
        const revenue = monthlyRevenue[0];
        const density = aiAnswerDensity[0] / 100;
        const ctrLoss = 0.9; // 90% traffic loss for AI-answered queries without citation

        const revenueAtRisk = revenue * density * ctrLoss;
        const projectedRevenue = revenue - revenueAtRisk;

        // Generate chart data
        const data = Array.from({ length: 6 }, (_, i) => {
            const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i];
            const riskFactor = (i / 5) * density;
            return {
                name: month,
                current: revenue,
                projected: revenue * (1 - riskFactor * ctrLoss)
            };
        });

        return {
            revenueAtRisk,
            projectedRevenue,
            percentageLost: (revenueAtRisk / revenue) * 100,
            chartData: data
        };
    }, [monthlyRevenue, aiAnswerDensity]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Inputs */}
            <div className="lg:col-span-5 space-y-6">
                <Card className="glass border-primary/20 bg-background/50 backdrop-blur-xl">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold flex items-center gap-2">
                            <DollarSign className="w-5 h-5 text-primary" />
                            Impact Parameters
                        </CardTitle>
                        <CardDescription>Adjust the sliders to see your projected revenue at risk.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Monthly Organic Revenue</label>
                                <span className="text-primary font-bold">${monthlyRevenue[0].toLocaleString()}</span>
                            </div>
                            <Slider
                                value={monthlyRevenue}
                                onValueChange={setMonthlyRevenue}
                                max={1000000}
                                step={5000}
                                className="py-4"
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">AI Answer Density</label>
                                <Badge variant="outline" className="border-amber-500/50 text-amber-500">{aiAnswerDensity[0]}%</Badge>
                            </div>
                            <Slider
                                value={aiAnswerDensity}
                                onValueChange={setAiAnswerDensity}
                                max={100}
                                step={1}
                                className="py-4"
                            />
                            <p className="text-[10px] text-muted-foreground">The % of your top keywords currently resulting in direct AI answers.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Organic CTR</label>
                                <span className="text-foreground font-semibold">{currentCtr[0]}%</span>
                            </div>
                            <Slider
                                value={currentCtr}
                                onValueChange={setCurrentCtr}
                                max={20}
                                step={0.1}
                                className="py-4"
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-destructive/5 border-destructive/20">
                    <CardContent className="pt-6 flex gap-4">
                        <AlertTriangle className="w-8 h-8 text-destructive shrink-0" />
                        <div>
                            <h4 className="font-bold text-destructive">High Risk Alert</h4>
                            <p className="text-sm text-destructive/80 leading-relaxed">
                                Based on current LLM behavior, 90% of users do not click through to a website when the answer is provided directly in the interface unless the brand is cited as the primary authority.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Results & Chart */}
            <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="glass-strong border-destructive/30 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <TrendingDown className="w-12 h-12 text-destructive" />
                        </div>
                        <CardHeader className="pb-2">
                            <CardDescription className="uppercase tracking-widest text-[10px] font-bold">Monthly Revenue at Risk</CardDescription>
                            <CardTitle className="text-3xl font-black text-destructive">${results.revenueAtRisk.toLocaleString(undefined, { maximumFractionDigits: 0 })}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground">
                                <span className="text-destructive font-bold">{results.percentageLost.toFixed(1)}%</span> of total organic revenue
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-strong border-primary/30 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <DollarSign className="w-12 h-12 text-primary" />
                        </div>
                        <CardHeader className="pb-2">
                            <CardDescription className="uppercase tracking-widest text-[10px] font-bold">Projected Monthly Revenue</CardDescription>
                            <CardTitle className="text-3xl font-black text-primary">${results.projectedRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground">
                                With current AI citation levels
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="glass border-border/50 h-[400px]">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">6-Month Revenue Projection (AI Impact)</CardTitle>
                        <CardDescription>Baseline vs. Projected Trend without GEO Optimization</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full pt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={results.chartData}>
                                <defs>
                                    <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                                    tickFormatter={(val) => `$${val / 1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                                    itemStyle={{ fontSize: '13px', fontWeight: 'bold' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="current"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorCurrent)"
                                    name="Baseline Revenue"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="projected"
                                    stroke="hsl(var(--destructive))"
                                    strokeWidth={3}
                                    strokeDasharray="5 5"
                                    fillOpacity={1}
                                    fill="url(#colorProjected)"
                                    name="AI Impact (No GEO)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="flex justify-center pt-4">
                    <button className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-xl shadow-primary/20 flex items-center gap-3">
                        Secure Your Citations Now
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
