"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Shield, AlertTriangle, CheckCircle, ArrowRight, RefreshCcw, ChartBar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdSlot } from "@/components/home/ui-sections";
import Link from "next/link";

const STEPS = [
    {
        id: "content",
        title: "Content Density",
        question: "How would you describe your primary content type?",
        options: [
            { label: "Short marketing blurbs", value: 10, detail: "Low information density; AI engines may deprioritize." },
            { label: "Standard blog posts", value: 40, detail: "Moderate visibility; likely requires GEO optimization." },
            { label: "Deep technical guides / Case studies", value: 80, detail: "High citation potential; LLMs prefer data-dense nodes." },
            { label: "Data-heavy research / Whitepapers", value: 100, detail: "Ideal for RAG systems and authoritative citations." },
        ],
    },
    {
        id: "schema",
        title: "Semantic Structure",
        question: "Do you currently use JSON-LD Schema markup?",
        options: [
            { label: "No / Not sure", value: 0, detail: "Significant invisibility gap; crawlers struggle to extract brand data." },
            { label: "Basic Organization Schema only", value: 30, detail: "Base level coverage; missing critical Software/FAQ signals." },
            { label: "Organization + FAQ Schema", value: 70, detail: "Strong technical signal; well-positioned for AI answers." },
            { label: "Comprehensive (Org, FAQ, Software, Person)", value: 100, detail: "S-Tier technical SEO; machine-readable foundation." },
        ],
    },
    {
        id: "authority",
        title: "Entity Authority",
        question: "Is your brand listed in major S-Tier directories (G2, Product Hunt, Wikipedia)?",
        options: [
            { label: "None yet", value: 10, detail: "Low 'Verification' signal for LLM knowledge graphs." },
            { label: "1-2 niche directories", value: 50, detail: "Moderate authority; needs consistent sameAs linkages." },
            { label: "Listed on S-Tier platforms", value: 100, detail: "High entity authority; likely cited as a verified source." },
        ],
    },
];

export default function AIReadinessAnalyzerClient() {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [isComplete, setIsComplete] = useState(false);

    const handleSelect = (value: number) => {
        const stepId = STEPS[currentStep].id;
        setAnswers({ ...answers, [stepId]: value });

        if (currentStep < STEPS.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setIsComplete(true);
        }
    };

    const calculateScore = () => {
        const total = Object.values(answers).reduce((a, b) => a + b, 0);
        return Math.round(total / STEPS.length);
    };

    const score = calculateScore();
    const progress = ((currentStep + 1) / STEPS.length) * 100;

    return (
        <div className="min-h-screen bg-background py-20 px-4">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-semibold text-lg">AnswerScore.io</span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <Link href="/tools" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Tools</Link>
                        <Link href="/" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Home</Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto mt-12">
                <div className="text-center mb-12">
                    <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-xs font-mono bg-primary/10 text-primary border-primary/20 uppercase tracking-widest">
                        Diagnostic Tool // v1.0
                    </Badge>
                    <h1 className="font-serif text-4xl md:text-5xl font-black mb-4 tracking-tighter">
                        AI READINESS <span className="text-primary">ANALYZER</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Measure your "AI Survival Score" and identify visibility gaps.
                    </p>
                </div>

                <AnimatePresence mode="wait">
                    {!isComplete ? (
                        <motion.div
                            key="quiz"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <div className="mb-8">
                                <div className="flex justify-between text-xs font-mono text-muted-foreground mb-2">
                                    <span>STEP {currentStep + 1} OF {STEPS.length}</span>
                                    <span>{Math.round(progress)}% COMPLETE</span>
                                </div>
                                <Progress value={progress} className="h-1" />
                            </div>

                            <Card className="p-8 border-border/50 glass-strong relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-primary/20">
                                    {STEPS[currentStep].title.toUpperCase()}
                                </div>

                                <h2 className="text-2xl font-bold mb-8 tracking-tight">
                                    {STEPS[currentStep].question}
                                </h2>

                                <div className="grid gap-4">
                                    {STEPS[currentStep].options.map((option, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSelect(option.value)}
                                            className="group flex flex-col text-left p-6 rounded-xl border border-border/40 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 relative overflow-hidden"
                                        >
                                            <div className="absolute left-0 top-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <span className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{option.label}</span>
                                            <span className="text-sm text-muted-foreground/80 leading-snug">{option.detail}</span>
                                        </button>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-8"
                        >
                            <Card className="p-12 border-primary/30 glass-strong text-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />

                                <div className="flex justify-center mb-8">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                                        <div className="relative w-32 h-32 rounded-full border-4 border-primary flex items-center justify-center">
                                            <span className="text-5xl font-black text-primary">{score}</span>
                                        </div>
                                    </div>
                                </div>

                                <h2 className="text-3xl font-bold mb-4 tracking-tighter uppercase">
                                    AI SURVIVAL SCORE: {score >= 80 ? "EXCELLENT" : score >= 50 ? "MODERATE" : "CRITICAL"}
                                </h2>

                                <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
                                    {score >= 80
                                        ? "You are primed for the AI Search era. Your content is highly extractable and your authority signals are strong."
                                        : score >= 50
                                            ? "You have a solid foundation but are likely losing traffic to competitors with higher information density."
                                            : "Your brand is nearly invisible to AI crawlers. You are at high risk of losing 90% of search traffic by 2027."}
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Button size="lg" className="px-8 font-bold" onClick={() => window.location.href = "/"}>
                                        Full GEO Audit <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                    <Button size="lg" variant="outline" onClick={() => { setIsComplete(false); setCurrentStep(0); setAnswers({}); }}>
                                        <RefreshCcw className="mr-2 h-4 w-4" /> Reset Analyzer
                                    </Button>
                                </div>
                            </Card>

                            <AdSlot type="in-feed" className="opacity-40" />

                            <div className="grid md:grid-cols-2 gap-6">
                                <Card className="p-6 border-border/40 bg-card/50">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Shield className="text-primary w-5 h-5" />
                                        <h3 className="font-bold">Next Steps</h3>
                                    </div>
                                    <ul className="text-sm text-muted-foreground space-y-3">
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary font-mono inline-block mt-0.5">•</span>
                                            Implement "Question-Led" headers to match user prompts.
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary font-mono inline-block mt-0.5">•</span>
                                            Deploy specialized FAQ schema for AI extraction.
                                        </li>
                                    </ul>
                                </Card>
                                <Card className="p-6 border-border/40 bg-card/50">
                                    <div className="flex items-center gap-3 mb-4">
                                        <ChartBar className="text-primary w-5 h-5" />
                                        <h3 className="font-bold">Industry Benchmark</h3>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        The average B2B score in the SaaS sector is currently **38**. Achieving a score above **70** puts you in the top 5% of AI-discoverable brands.
                                    </p>
                                </Card>
                            </div>

                            <AdSlot type="leaderboard" className="opacity-40" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
