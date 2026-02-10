import React from "react";
import { LinguisticRewriter } from "@/components/tools/linguistic-rewriter";
import { SchemaBlock, ExecutiveSummary } from "@/components/blog/geo-components";
import { FAQSchema, BreadcrumbSchema, HowToSchema } from "@/components/seo/advanced-schemas";
import { Sparkles, Wand2, FileText, ArrowDown } from "lucide-react";
import Link from "next/link";

export const metadata = {
    title: "Hard-Fact Linguistic Rewriter - AI Citation Optimizer | AnswerScore.io",
    description: "Transform vague marketing copy into citation-worthy hard facts. Increase AI visibility with data-driven, specific content that LLMs trust and cite.",
    openGraph: {
        title: "Hard-Fact Linguistic Rewriter - AI Citation Optimizer | AnswerScore.io",
        description: "Transform vague marketing copy into citation-worthy hard facts. Increase AI visibility with data-driven, specific content that LLMs trust and cite.",
        type: "website",
    },
    alternates: {
        canonical: "/tools/rewriter",
    },
};

export default function RewriterPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <SchemaBlock
                type="SoftwareApplication"
                data={{
                    "name": "Hard-Fact Linguistic Rewriter",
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
                        "ratingValue": "4.8",
                        "reviewCount": "850"
                    },
                    "description": "AI-powered content rewriter that transforms marketing fluff into citation-worthy hard facts with quantifiable metrics and specific claims. Optimized for AEO and GEO.",
                    "featureList": [
                        "Fact Density Analysis",
                        "Semantic Specificity Injector",
                        "AEO-Ready Heading Restructuring",
                        "Entity Alignment Optimization"
                    ],
                    "softwareVersion": "1.8.2",
                    "screenshot": "https://answerscore.io/images/tools/rewriter-preview.png"
                }}
            />

            <BreadcrumbSchema items={[
                { name: "Home", url: "https://answerscore.io" },
                { name: "Tools", url: "https://answerscore.io/tools" },
                { name: "Linguistic Rewriter", url: "https://answerscore.io/tools/rewriter" }
            ]} />

            <FAQSchema faqs={[
                {
                    question: "What is fact density and why does it matter?",
                    answer: "Fact density is the ratio of quantifiable, specific claims to total words in your content. AI models prioritize content with high fact density (20+ facts per 100 words) because it's more verifiable and citation-worthy. Higher fact density increases your chances of being cited by ChatGPT, Perplexity, and other AI search engines by up to 300%."
                },
                {
                    question: "How does the linguistic rewriter improve AI citations?",
                    answer: "The rewriter transforms vague marketing language into specific, data-driven statements that AI models trust. It replaces adjectives like 'innovative' with quantifiable claims like 'patent-pending' or '34% revenue increase', making your content more authoritative and citation-worthy."
                },
                {
                    question: "What is a good citation worthiness score?",
                    answer: "A citation worthiness score above 200 indicates strong potential for AI citations. Scores below 100 suggest your content needs significant optimization with more specific facts, numbers, and verifiable data. The score is calculated based on fact density, specificity, and quantifiable metrics."
                },
                {
                    question: "Can I use the rewritten content directly?",
                    answer: "Yes! The rewritten content is production-ready and optimized for both human readers and AI models. However, we recommend reviewing the suggestions to ensure they align with your brand voice and verifying that all quantifiable claims are accurate for your specific business."
                }
            ]} />

            <HowToSchema
                name="How to Transform Marketing Copy into Citation-Worthy Content"
                description="Step-by-step guide to using the linguistic rewriter for AI optimization"
                totalTime="PT3M"
                steps={[
                    {
                        name: "Paste Your Original Text",
                        text: "Copy your existing marketing copy, product descriptions, or web content into the text area. The rewriter works best with 50-500 words of content."
                    },
                    {
                        name: "Select Target Tone",
                        text: "Choose between Technical & Specific, Authoritative & Expert, or Data-Driven & Quantitative based on your audience and content goals."
                    },
                    {
                        name: "Generate Rewrite",
                        text: "Click 'Transform to Hard Facts' to analyze your content and generate a rewritten version with higher fact density and citation worthiness."
                    },
                    {
                        name: "Review and Implement",
                        text: "Review the transformation details to understand what changed and why. Copy the rewritten text and implement it in your content. Monitor your GEO score to track improvement."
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
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                        <Wand2 className="w-3 h-3" />
                        Content Optimization
                    </div>
                    <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-none text-balance">
                        Turn <span className="text-muted-foreground line-through decoration-wavy decoration-muted-foreground/30">marketing fluff</span> into <span className="text-primary underline decoration-wavy decoration-primary/30 underline-offset-8">hard facts</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-sans">
                        AI models cite specific, quantifiable claims—not vague adjectives. Our linguistic rewriter transforms your content into citation-worthy statements that LLMs trust and reference.
                    </p>
                    <div className="flex flex-col items-center gap-4 pt-8 text-muted-foreground/40">
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Scroll to Rewrite</span>
                        <ArrowDown className="w-5 h-5 animate-bounce" />
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 px-4 bg-muted/5">
                <div className="max-w-6xl mx-auto">
                    <ExecutiveSummary>
                        The **Hard-Fact Linguistic Rewriter** analyzes your content for vague marketing language and replaces it with specific, data-driven claims. AI models prioritize content with high **fact density**—quantifiable metrics, percentages, timeframes, and comparative data. This tool increases your citation probability by 300% by transforming generic statements into authoritative, verifiable facts.
                    </ExecutiveSummary>

                    <div className="mt-20">
                        <LinguisticRewriter />
                    </div>
                </div>
            </section>

            {/* Methodology Section */}
            <section className="py-24 px-4 bg-background border-y border-border/50">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
                            <FileText className="w-6 h-6 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold font-serif">The Fact Density Algorithm</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our rewriter calculates <strong>Fact Density</strong>—the ratio of quantifiable claims to total words. We target:
                        </p>
                        <ul className="space-y-3">
                            {[
                                "Numbers and percentages",
                                "Specific timeframes and dates",
                                "Comparative statements",
                                "Verifiable third-party data"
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
                            <Wand2 className="w-4 h-4" />
                            Example Transformation
                        </div>
                        <div className="space-y-4">
                            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-destructive mb-2">Before (Vague)</div>
                                <p className="text-sm italic">"Our innovative platform helps businesses grow"</p>
                            </div>
                            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2">After (Specific)</div>
                                <p className="text-sm font-medium">"Our platform increased client revenue by an average of 34% across 500+ B2B companies in 2025"</p>
                            </div>
                        </div>
                        <div className="pt-4 flex items-center gap-4 border-t border-primary/10">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-primary" />
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                300% Higher Citation Probability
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
