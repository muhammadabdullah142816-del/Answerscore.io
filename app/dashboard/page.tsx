"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, ShieldAlert, Zap, ArrowUpRight, History, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface DashboardStats {
    total_audits: number;
    avg_geo_score: number;
    traffic_at_risk: number;
    citation_growth: number;
    top_engines: Array<{ name: string; score: number }>;
    recent_activity: Array<{ action: string; brand: string; date: string }>;
}

export default function DashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching dashboard data from the new Analytics Engine
        setTimeout(() => {
            setStats({
                total_audits: 14,
                avg_geo_score: 72,
                traffic_at_risk: 32400,
                citation_growth: 18.2,
                top_engines: [
                    { name: "ChatGPT", score: 88 },
                    { name: "Gemini", score: 76 },
                    { name: "Claude", score: 64 },
                    { name: "Perplexity", score: 55 }
                ],
                recent_activity: [
                    { action: "Audit Performed", brand: "AnswerScore", date: "2 hours ago" },
                    { action: "Traffic Estimated", brand: "CloudDev", date: "Yesterday" },
                    { action: "Content Rewritten", brand: "DataStack", date: "2 days ago" }
                ]
            });
            setLoading(false);
        }, 1200);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Loading Intelligence Dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-background p-4 md:p-12">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20 uppercase tracking-widest font-black">
                            Analytics 2.0
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">
                            Intelligence <span className="text-primary">Dashboard</span>
                        </h1>
                        <p className="text-muted-foreground mt-2 max-w-xl">
                            Real-time visibility metrics and competitive citation signals across the generative search landscape.
                        </p>
                    </div>
                </div>

                {/* Top Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MetricCard title="Total Audits" value={stats?.total_audits} change="+2 this week" icon={<History className="h-5 w-5" />} />
                    <MetricCard title="Avg GEO Score" value={stats?.avg_geo_score} change="+4 points" icon={<Zap className="h-5 w-5 text-primary" />} />
                    <MetricCard title="Traffic at Risk" value={`$${stats?.traffic_at_risk.toLocaleString()}`} change="5.4% improvement" icon={<ShieldAlert className="h-5 w-5 text-destructive" />} />
                    <MetricCard title="Citation Growth" value={`${stats?.citation_growth}%` ?? "0%"} change="Rising trend" icon={<TrendingUp className="h-5 w-5 text-success" />} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Top Engines */}
                    <Card className="lg:col-span-12 glass overflow-hidden border-white/10">
                        <CardHeader>
                            <CardTitle className="text-2xl font-black uppercase tracking-tight flex items-center gap-2 italic">
                                <Zap className="h-6 w-6 text-primary" />
                                Visibility per Engine
                            </CardTitle>
                            <CardDescription>Citation authority scores across major LLMs</CardDescription>
                        </CardHeader>
                        <CardContent className="h-80 flex items-end gap-2 md:gap-4 px-6 pb-12">
                            {stats?.top_engines.map((engine, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                                    <div className="relative w-full h-full flex flex-col justify-end">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${engine.score}%` }}
                                            transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                                            className="w-full bg-gradient-to-t from-primary/20 to-primary rounded-t-xl group-hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-all"
                                        />
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-black opacity-0 group-hover:opacity-100 transition-opacity">
                                            {engine.score}%
                                        </div>
                                    </div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                                        {engine.name}
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card className="lg:col-span-12 glass border-white/10">
                        <CardHeader>
                            <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-2 italic">
                                <Calendar className="h-5 w-5 text-muted-foreground" />
                                Recent Activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {stats?.recent_activity.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <Zap className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-sm tracking-tight">{item.action}</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{item.brand}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-[10px] font-bold opacity-40">{item.date}</span>
                                        <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}

function MetricCard({ title, value, change, icon }: { title: string; value: any; change: string; icon: React.ReactNode }) {
    return (
        <Card className="glass group hover:bg-primary/5 transition-all duration-500 border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">
                    {title}
                </CardTitle>
                <div className="opacity-40 group-hover:scale-110 transition-transform">
                    {icon}
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-black italic tracking-tighter">{value}</div>
                <p className="text-[9px] font-bold text-muted-foreground mt-1 uppercase tracking-widest">{change}</p>
            </CardContent>
        </Card>
    );
}
