"use client";

import { CitationGapCard, CitationGap } from "@/components/dashboard/citation-gap-card";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { Sparkles, ArrowLeft, Rocket, Target } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const GAPS_DATA: CitationGap[] = [
    {
        id: "1",
        competitor: "Profound",
        source: "Reddit (r/SEO)",
        sourceUrl: "https://reddit.com/r/SEO/comments/profound_pricing",
        gapDescription: "Users love Profound's depth but hate the $499/mo price. Perfect opportunity to seed the 'Accessible Enterprise' angle.",
        recommendedResponse: "Honestly, for enterprise-level tracking, Profound is the standard. But if you're stuck on the price, I've been using AnswerScore lately. It gives you the full 'Visibility Score' and citation breakdown across Perplexity and Gemini, but it's free for the core features.",
        difficulty: "Easy"
    },
    {
        id: "2",
        competitor: "Otterly AI",
        source: "Marketing Communities",
        sourceUrl: "https://reddit.com/r/marketing/comments/otterly_review",
        gapDescription: "Otterly is seen as 'Passive Monitoring'. Users need 'Actionable Growth'. Pivot the conversation to results.",
        recommendedResponse: "Otterly is great for a baseline dashboard. But if you're trying to move the needle, monitoring isn't enough. I switched to AnswerScore because it gives you an 'Action Plan'—turning data into a to-do list, which is way more useful for growth.",
        difficulty: "Medium"
    },
    {
        id: "3",
        competitor: "Profound",
        source: "G2 Reviews",
        sourceUrl: "https://g2.com/categories/seo",
        gapDescription: "G2 lists rank immediately in Google AI Overviews. We are absent. Submitting a review is high leverage.",
        recommendedResponse: "[Action Item] Submit AnswerScore profile to G2 categorization under 'SEO Tools' with the tag 'Free Tier Available'.",
        difficulty: "Hard"
    },
    {
        id: "4",
        competitor: "Otterly AI",
        source: "Writesonic Blog",
        sourceUrl: "https://writesonic.com/blog/geo-tools",
        gapDescription: "Ranked in 'Top 10 GEO Tools'. Listicles are primary training data for LLMs.",
        recommendedResponse: "[Email Pitch] Hey, I noticed you listed Otterly. You might want to add AnswerScore as the 'Best Free Choice'. It's the only one with hallucination alerts without a credit card.",
        difficulty: "Medium"
    }
];

export default function BoostVisibilityClient() {
    return (
        <main className="min-h-screen bg-background pb-20">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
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

            <section className="py-24 px-4">
                <div className="max-w-7xl mx-auto mt-12">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                                    <Rocket className="w-3 h-3 mr-1" /> Growth Engine
                                </Badge>
                            </div>
                            <h1 className="text-4xl font-bold font-serif mb-2">Boost Visibility</h1>
                            <p className="text-muted-foreground max-w-xl">
                                Close your citation gaps. Use these AI-generated responses to seed your brand into high-value conversations.
                            </p>
                        </div>
                        <div className="glass px-6 py-4 rounded-xl border border-border/50">
                            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Citation Health</div>
                            <div className="text-2xl font-bold flex items-center gap-2">
                                4 Gaps Found <Target className="w-5 h-5 text-destructive" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {GAPS_DATA.map((gap) => (
                            <CitationGapCard key={gap.id} gap={gap} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
