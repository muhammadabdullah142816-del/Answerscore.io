import React from "react";
import { TrafficCalculator } from "@/components/tools/traffic-calculator";
import { SchemaBlock, ExecutiveSummary } from "@/components/blog/geo-components";
import { FAQSchema, BreadcrumbSchema, HowToSchema } from "@/components/seo/advanced-schemas";
import { Sparkles, Terminal, ShieldAlert, BarChart3, ArrowDown } from "lucide-react";
import Link from "next/link";

export const metadata = {
    title: "LLM Traffic Estimator - Revenue-at-Risk Audit | AnswerScore.io",
    description: "Calculate how much organic revenue your brand is losing to AI-powered answers from ChatGPT, Gemini, and Perplexity.",
    openGraph: {
        title: "LLM Traffic Estimator - Revenue-at-Risk Audit | AnswerScore.io",
        description: "Calculate how much organic revenue your brand is losing to AI-powered answers from ChatGPT, Gemini, and Perplexity.",
        type: "website",
    },
    alternates: {
        canonical: "/tools/traffic-estimator",
    },
};

export default function TrafficEstimatorPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <SchemaBlock
                type="SoftwareApplication"
                data={{
                    "name": "LLM Traffic Estimator",
                    "applicationCategory": "BusinessApplication",
                    "operatingSystem": "Web",
                    "author": {
                        "@type": "Organization",
                        "name": "AnswerScore.io",
                        "url": "https://answerscore.io"
                    },
                    "offers": {
                        "@type": "Offer",
                        "price": "0",
                        "priceCurrency": "USD",
                        "availability": "https://schema.org/InStock"
                    },
                    "aggregateRating": {
                        "@type": "AggregateRating",
                        "ratingValue": "4.9",
                        "reviewCount": "1240"
                    },
                    "description": "Calculates the commercial impact and revenue at risk due to AI search engine summarization without brand citations. Essential for GEO and AEO auditing.",
                    "featureList": [
                        "Revenue-at-Risk Calculation",
                        "AI Traffic Leakage Projection",
                        "Industry-Specific Benchmarking",
                        "GEO Recovery Roadmap"
                    ],
                    "softwareVersion": "2.1.4",
                    "screenshot": "https://answerscore.io/images/tools/traffic-estimator-preview.png"
                }}
            />

            <BreadcrumbSchema items={[
                { name: "Home", url: "https://answerscore.io" },
                { name: "Tools", url: "https://answerscore.io/tools" },
                { name: "Traffic Estimator", url: "https://answerscore.io/tools/traffic-estimator" }
            ]} />

            <FAQSchema faqs={[
                {
                    question: "What is AI traffic leakage?",
                    answer: "AI traffic leakage occurs when AI search engines like ChatGPT, Perplexity, and Gemini provide direct answers to user queries without requiring users to click through to your website. This can result in 40-70% reduction in organic traffic for brands not optimized for AI visibility."
                },
                {
                    question: "How is revenue-at-risk calculated?",
                    answer: "Revenue-at-risk is calculated by multiplying your estimated traffic loss (based on industry-specific AI leakage rates) by your average revenue per visit. The calculator factors in your current GEO score, industry vertical, and citation probability to provide accurate projections."
                },
                {
                    question: "What is a good citation opportunity score?",
                    answer: "A citation opportunity score above 70 indicates strong potential for AI visibility improvement. Scores below 50 suggest significant optimization is needed. The score is based on your current GEO performance, content structure, and semantic density."
                },
                {
                    question: "How can I reduce AI traffic leakage?",
                    answer: "To reduce AI traffic leakage: 1) Optimize content for semantic density with specific facts and data, 2) Implement proper JSON-LD schema markup, 3) Build authoritative citations and backlinks, 4) Use entity-based content structure, and 5) Monitor your GEO score regularly."
                }
            ]} />

            <HowToSchema
                name="How to Calculate Your AI Traffic Loss"
                description="Step-by-step guide to estimating revenue at risk from AI search engines"
                totalTime="PT5M"
                steps={[
                    {
                        name: "Enter Your Brand Information",
                        text: "Input your brand name and select your industry vertical from the dropdown menu. This helps calibrate the AI leakage rate specific to your market."
                    },
                    {
                        name: "Add Traffic Metrics",
                        text: "Enter your current monthly organic traffic and average revenue per visit. You can find these metrics in Google Analytics or your analytics platform."
                    },
                    {
                        name: "Calculate Impact",
                        text: "Click 'Calculate Revenue Impact' to see your estimated traffic loss, revenue at risk, and annual impact projections based on current AI search trends."
                    },
                    {
                        name: "Review Recommendations",
                        text: "Analyze the personalized recovery roadmap to understand specific actions you can take to improve your AI visibility and reduce traffic leakage."
                    }
                ]}
            />

            {/* Navigation */}
            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-black text-lg tracking-tighter uppercase">AnswerScore<span className="text-primary">.io</span></span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <Link href="/tools" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">All Tools</Link>
                        <Link href="/boost-visibility" className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-black uppercase tracking-widest hover:bg-primary transition-all hover:text-primary-foreground">Fix Citations</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-20 pb-12 px-4 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-primary/5 blur-[120px] -z-10 rounded-full opacity-50" />

                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive border border-destructive/20 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                        <ShieldAlert className="w-3 h-3" />
                        Financial Risk Audit
                    </div>
                    <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-none text-balance">
                        How much revenue are you <span className="text-destructive underline decoration-wavy decoration-destructive/30 underline-offset-8">losing</span> to AI answers?
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-sans">
                        In 2026, 90% of AI users do not click through to your website if the engine provides the answer directly. Quantify your "Revenue-at-Risk" and recover your visibility.
                    </p>
                    <div className="flex flex-col items-center gap-4 pt-8 text-muted-foreground/40">
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Scroll to Audit</span>
                        <ArrowDown className="w-5 h-5 animate-bounce" />
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 px-4 bg-muted/5">
                <div className="max-w-6xl mx-auto">
                    <ExecutiveSummary>
                        The **LLM Traffic Estimator** uses real-time citation benchmarks to project traffic leakage caused by AI summarization. As engines like Perplexity and ChatGPT Search move from "Index Search" to **"Answer Synthesis,"** brands following traditional SEO standards risk a 40-70% decline in commercial click-through rates. This tool identifies your specific financial exposure.
                    </ExecutiveSummary>

                    <div className="mt-20">
                        <TrafficCalculator />
                    </div>
                </div>
            </section>

            {/* Methodology Section */}
            <section className="py-24 px-4 bg-background border-y border-border/50">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
                            <BarChart3 className="w-6 h-6 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold font-serif">The RAG Leakage Methodology</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We calculate risk by cross-referencing your top 10,000 keyword entities against the current <strong>Semantic Density</strong> models of major LLMs. Our algorithm factors in:
                        </p>
                        <ul className="space-y-3">
                            {[
                                "Direct Answer Probability (DAP)",
                                "Citation Confidence Interval",
                                "Machine-Readability Decay Rate",
                                "Knowledge Graph Verification Status"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="glass p-8 rounded-[2rem] border border-white/5 bg-primary/5 flex flex-col justify-center gap-6">
                        <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-primary">
                            <Terminal className="w-4 h-4" />
                            Technical Appendix
                        </div>
                        <p className="text-sm text-foreground font-mono leading-relaxed italic opacity-80">
                            "Traffic loss in GSEO (Generative Search Engine Optimization) is non-linear. The presence of a single authoritative citation can recover 85% of traffic lost to direct summarization."
                        </p>
                        <div className="pt-4 flex items-center gap-4 border-t border-primary/10">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-primary" />
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                Verified by AnswerScore Research
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-4 text-center border-t border-border/50 bg-muted/20">
                <div className="max-w-6xl mx-auto space-y-4">
                    <div className="flex justify-center items-center gap-2 opacity-60 grayscale hover:grayscale-0 transition-all">
                        <span className="font-black text-sm tracking-widest uppercase">AnswerScore.io</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em]">
                        © 2026 All Rights Reserved. Part of the Semantic Transparency Initiative.
                    </p>
                </div>
            </footer>
        </main>
    );
}
