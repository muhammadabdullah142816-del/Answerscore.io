"use client";

import { useEffect, useState } from "react";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { Sparkles, ArrowLeft, TrendingUp, TrendingDown, Minus, Crown, Medal, Award } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface Brand {
    name: string;
    visibility_score: number;
    delta: string;
}

interface LeaderboardData {
    date: string;
    top_brands: Brand[];
}

export default function LeaderboardPage() {
    const [data, setData] = useState<LeaderboardData | null>(null);

    useEffect(() => {
        // In a real app, this would be a fetch or a server component
        // For now, we simulate loading the daily_report.json
        import("@/data/daily_report.json").then((m) => {
            setData(m.default as LeaderboardData);
        });
    }, []);

    if (!data) return null;

    const datasetSchema = {
        "@context": "https://schema.org",
        "@type": "Dataset",
        "name": `AI Search Visibility Index - ${data.date}`,
        "description": "Daily ranking of brand visibility and citation authority across ChatGPT, Gemini, Claude, and Perplexity.",
        "url": "https://answerscore.io/leaderboard",
        "isAccessibleForFree": true,
        "creator": {
            "@type": "Organization",
            "name": "AnswerScore.io",
            "url": "https://answerscore.io"
        },
        "distribution": [
            {
                "@type": "DataDownload",
                "contentUrl": "https://answerscore.io/api/leaderboard-json",
                "encodingFormat": "application/json"
            }
        ],
        "variableMeasured": [
            {
                "@type": "PropertyValue",
                "name": "Visibility Score",
                "description": "Composite metric of citation frequency and sentiment across LLMs."
            },
            {
                "@type": "PropertyValue",
                "name": "24h Shift",
                "description": "Percentage change in visibility over a 24-hour period."
            }
        ]
    };

    return (
        <main className="min-h-screen bg-background pb-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
            />
            {/* Navigation */}
            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-semibold text-lg">AnswerScore.io</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <ThemeSettings />
                        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <ArrowLeft className="h-4 w-4" /> Back to Home
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
                            Daily Visibility Index
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
                            AI Visibility <span className="text-primary">Leaderboard</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                            Tracking the top brands mentioned and cited across ChatGPT, Gemini, Perplexity, and Claude. Updated: <span className="text-foreground font-bold">{data.date}</span>
                        </p>
                    </div>

                    <div className="space-y-4">
                        {data.top_brands.map((brand, index) => (
                            <motion.div
                                key={brand.name}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative flex items-center gap-4 p-6 rounded-3xl border border-border/50 bg-card hover:border-primary/50 transition-all overflow-hidden"
                            >
                                {/* Rank Indicator */}
                                <div className="w-12 flex flex-col items-center justify-center">
                                    {index === 0 && <Crown className="w-6 h-6 text-yellow-500 mb-1" />}
                                    {index === 1 && <Medal className="w-6 h-6 text-gray-400 mb-1" />}
                                    {index === 2 && <Award className="w-6 h-6 text-orange-400 mb-1" />}
                                    <span className={`text-2xl font-black ${index < 3 ? 'text-primary' : 'text-muted-foreground'}`}>
                                        #{index + 1}
                                    </span>
                                </div>

                                {/* Brand Info */}
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                        {brand.name}
                                    </h3>
                                    <div className="flex items-center gap-4 mt-1">
                                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                            <span className="font-bold text-foreground">{brand.visibility_score}</span>
                                            <span>Visibility Score</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Score Pulse (Background) */}
                                <div
                                    className="absolute bottom-0 left-0 h-1 bg-primary/20 transition-all group-hover:bg-primary/40 duration-500"
                                    style={{ width: `${brand.visibility_score}%` }}
                                />

                                {/* Shift Indicator */}
                                <div className="flex flex-col items-end gap-1">
                                    <div className={`flex items-center gap-1 font-bold ${brand.delta.startsWith('+') ? 'text-success' : brand.delta.startsWith('-') ? 'text-destructive' : 'text-muted-foreground'}`}>
                                        {brand.delta.startsWith('+') && <TrendingUp className="w-4 h-4" />}
                                        {brand.delta.startsWith('-') && <TrendingDown className="w-4 h-4" />}
                                        {!brand.delta.startsWith('+') && !brand.delta.startsWith('-') && <Minus className="w-4 h-4" />}
                                        {brand.delta}%
                                    </div>
                                    <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                                        24h Shift
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 p-8 rounded-4xl bg-muted/30 border border-border/50 text-center">
                        <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                            Is your brand missing from the top? Run a free audit to discover your GEO score and get cited by AI.
                        </p>
                        <Button asChild size="lg" className="rounded-2xl px-10">
                            <Link href="/">Audit My Brand</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    );
}
