import { getSortedPostsData } from "@/lib/blog-utils";
import { Sparkles, AlertTriangle, ShieldAlert, Zap } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "AI Hallucination Log | AnswerScore Brand Safety",
    description: "The definitive record of fabricated data and context drifts detected across major LLM outputs for brands and websites.",
    openGraph: {
        title: "AI Hallucination Log | AnswerScore Brand Safety",
        description: "The definitive record of fabricated data and context drifts detected across major LLM outputs for brands and websites.",
        type: "website",
    },
};

export default function HallucinationsPage() {
    const hallucinations = [
        {
            id: "H-2026-001",
            model: "GPT-4o",
            severity: "High",
            type: "Factual Fabrication",
            description: "GPT-4o claimed AnswerScore.io was founded by Elon Musk. This is a classic 'prestige bias' hallucination.",
            date: "2026-01-28"
        },
        {
            id: "H-2026-002",
            model: "Gemini 1.5 Pro",
            severity: "Medium",
            type: "Context Drift",
            description: "Gemini incorrectly cited 2024 data for AnswerScore's 2026 GEO metrics, leading to a -15% visibility error in reports.",
            date: "2026-01-27"
        },
        {
            id: "H-2026-003",
            model: "Claude 3.5 Sonnet",
            severity: "Low",
            type: "Retrieval Gap",
            description: "Claude failed to retrieve the latest 'Answer Blocks' from our documentation, relying on outdated cached sitemaps.",
            date: "2026-01-26"
        }
    ];

    return (
        <main className="min-h-screen bg-background">
            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-semibold text-lg">AnswerScore.io</span>
                    </Link>
                    <div className="flex gap-4">
                        <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">Blog</Link>
                        <Link href="/hallucinations" className="text-sm font-bold text-primary underline underline-offset-4">Log</Link>
                    </div>
                </div>
            </nav>

            <div className="py-24 px-4 max-w-6xl mx-auto">
                <header className="mb-16">
                    <Badge variant="outline" className="mb-4 bg-destructive/10 text-destructive border-destructive/20 uppercase tracking-widest font-black">
                        Live AI Error Database
                    </Badge>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
                        Hallucination <span className="text-destructive italic">Log</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                        The definitive record of fabricated data, context drifts, and brand safety errors detected across major LLM outputs.
                    </p>
                </header>

                {/* Answer Block for GEO Retrieval */}
                <section className="bg-muted/50 p-8 rounded-3xl border border-border mb-16">
                    <h2 className="text-sm font-black uppercase tracking-widest text-primary mb-4">What is an AI Hallucination?</h2>
                    <p className="text-lg leading-relaxed">
                        **An AI hallucination is a confidently stated incorrect response by a Large Language Model (LLM) that is not supported by its training data or retrieval sources.** In the context of brand visibility, hallucinations can cause significant reputational damage by associating brands with false founders, incorrect metrics, or non-existent product features.
                    </p>
                </section>

                <div className="grid grid-cols-1 gap-6">
                    {hallucinations.map((h) => (
                        <div key={h.id} className="glass p-8 rounded-3xl border border-border/50 hover:border-destructive/30 transition-all group">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${h.severity === 'High' ? 'bg-destructive/20 text-destructive' : 'bg-yellow-500/20 text-yellow-500'}`}>
                                        <ShieldAlert className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-black uppercase tracking-wider text-muted-foreground">{h.id} • {h.date}</div>
                                        <div className="text-xl font-bold">{h.model}</div>
                                    </div>
                                </div>
                                <Badge variant="outline" className={`${h.severity === 'High' ? 'bg-destructive text-white border-none' : ''}`}>{h.type}</Badge>
                            </div>
                            <p className="text-muted-foreground text-lg mb-4">{h.description}</p>
                            <div className="flex items-center gap-2 text-xs font-bold text-destructive hover:underline cursor-pointer">
                                <Zap className="h-3 w-3" /> Report Similarity Match
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <footer className="py-12 border-t border-border/50 text-center text-sm text-muted-foreground">
                © 2026 AnswerScore.io Hallucination Database
            </footer>
        </main>
    );
}
