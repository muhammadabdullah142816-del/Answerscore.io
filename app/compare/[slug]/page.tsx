"use client";

import { useParams } from "next/navigation";
import { ComparisonTable, CompetitionSchema } from "@/components/seo/comparison-table";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { AdSlot } from "@/components/home/ui-sections";
import { Sparkles, ArrowLeft, ShieldCheck, AlertTriangle, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import comparisons from "@/data/comparisons.json";

export default function ComparePage() {
    const params = useParams();
    const slug = params?.slug as string;
    const comparison = (comparisons as any)[slug];

    if (!comparison) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="text-center">
                    <h2 className="text-4xl font-black mb-4">Comparison Not Found</h2>
                    <Button asChild><Link href="/">Go Back Home</Link></Button>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-background">
            <CompetitionSchema competitorName={comparison.name} features={comparison.features} />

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

            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="flex justify-center gap-4 mb-6">
                            <div className="p-4 rounded-3xl bg-primary/10 text-primary border border-primary/20"><Zap className="h-8 w-8" /></div>
                            <div className="flex items-center text-4xl font-black opacity-20">VS</div>
                            <div className="p-4 rounded-3xl bg-muted/50 text-muted-foreground border border-border/50 opacity-50"><ShieldCheck className="h-8 w-8" /></div>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
                            AnswerScore vs <span className="text-primary">{comparison.name}</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                            {comparison.narrative}. A technical deep-dive into why AnswerScore is the definitive engine for AI citation intelligence.
                        </p>
                    </div>

                    <div className="mb-12">
                        <ComparisonTable
                            competitorName={comparison.name}
                            features={comparison.features}
                            usPricing={comparison.pricing.us}
                            themPricing={comparison.pricing.them}
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        <div className="p-8 rounded-4xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Zap className="h-20 w-20" /></div>
                            <h3 className="text-2xl font-bold mb-4">The AnswerScore Advantage</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                AnswerScore is built for the **Generative Search Era**. Unlike legacy SEO tools, we monitor semantic density and real-time hallucination rates to ensure your brand is cited accurately by LLMs.
                            </p>
                        </div>
                        <div className="p-8 rounded-4xl bg-muted/20 border border-border/50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><AlertTriangle className="h-20 w-20" /></div>
                            <h3 className="text-2xl font-bold mb-4">Technical Gap in {comparison.name}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {comparison.shortcomings} Legacy architectures often fail to track RAG-based retrieval signals, leaving brands invisible in AI answer blocks.
                            </p>
                        </div>
                    </div>

                    <div className="py-12 border-t border-border/20">
                        <AdSlot type="leaderboard" className="opacity-40" />
                    </div>

                    <div className="mt-12 p-12 rounded-[3rem] bg-black text-white text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-40" />
                        <h2 className="relative z-10 text-3xl md:text-5xl font-black mb-6 italic">RECLAIM YOUR AI VISIBILITY.</h2>
                        <p className="relative z-10 text-lg text-white/60 mb-8 max-w-lg mx-auto">
                            Stop losing ground to competitors. Get your free AI Readiness Audit today and dominate the Knowledge Graph.
                        </p>
                        <Button asChild size="lg" className="relative z-10 rounded-2xl px-12 h-16 text-lg bg-primary hover:bg-primary/90 text-white shadow-2xl">
                            <Link href="/">Start Free Audit</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    );
}
