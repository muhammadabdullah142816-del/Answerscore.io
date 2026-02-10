import { Sparkles, Target, Users, TrendingUp, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";

import { SchemaBlock } from "@/components/blog/geo-components";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/advanced-schemas";

export const metadata: Metadata = {
    title: "About AnswerScore.io - AI Search Transparency",
    description: "Learn about the mission, values, and team behind AnswerScore.io, the first platform dedicated to tracking brand visibility in AI-generated answers.",
    openGraph: {
        title: "About AnswerScore.io - AI Search Transparency",
        description: "Learn about the mission, values, and team behind AnswerScore.io, the first platform dedicated to tracking brand visibility in AI-generated answers.",
        type: "website",
    },
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background">
            <SchemaBlock
                type="Organization"
                data={{
                    "name": "AnswerScore.io",
                    "url": "https://answerscore.io",
                    "logo": "https://answerscore.io/icon-dark-512x512.png",
                    "description": "The world's first AI Search Transparency and GEO Audit platform.",
                    "knowsAbout": [
                        "Generative Engine Optimization (GEO)",
                        "Answer Engine Optimization (AEO)",
                        "Retrieval-Augmented Generation (RAG)",
                        "Linguistic Specificity",
                        "AI Citation Authority"
                    ],
                    "sameAs": [
                        "https://twitter.com/AnswerScore",
                        "https://linkedin.com/company/answerscore"
                    ]
                }}
            />

            <BreadcrumbSchema items={[
                { name: "Home", url: "https://answerscore.io" },
                { name: "About", url: "https://answerscore.io/about" }
            ]} />

            <FAQSchema faqs={[
                {
                    question: "What is a GEO Score?",
                    answer: "A GEO (Generative Engine Optimization) Score measures your brand's visibility and citation rate across AI engines like ChatGPT, Gemini, and Claude. It's the primary KPI for the AI search era."
                },
                {
                    question: "Why are we invisible to AI?",
                    answer: "Invisibility to AI occurs when your content lacks semantic clarity, structured data, or authoritative mentions in training datasets and real-time retrieval sources (RAG)."
                },
                {
                    question: "How can I improve my AI visibility?",
                    answer: "Improving AI visibility involves optimizing for 'Machine Readability' through JSON-LD, building topical authority, and ensuring your brand's entities are verified across the knowledge graph."
                }
            ]} />
            {/* Navigation */}
            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-semibold text-lg">AnswerScore.io</span>
                    </Link>
                    <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        About <span className="text-primary">AnswerScore.io</span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        We're on a mission to bring transparency to AI Search and help brands understand their visibility in the new era of AI-powered answers.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <article className="py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="glass rounded-2xl p-8 md:p-12 border border-border/50">
                        <header>
                            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                        </header>
                        <div className="space-y-4 text-muted-foreground leading-relaxed">
                            <p>
                                In 2024, we witnessed a fundamental shift in how people search for information. AI engines like ChatGPT, Gemini, Perplexity, and Claude began answering questions directly, curating information from across the web without traditional search result pages.
                            </p>
                            <p>
                                This created a critical question for businesses: <strong className="text-foreground">"Are we visible to AI?"</strong>
                            </p>
                            <p>
                                Traditional SEO metrics became incomplete. A website could rank #1 on Google but be completely invisible when someone asks ChatGPT the same question. We realized brands needed a new way to measure their AI visibility.
                            </p>
                            <p>
                                That's why we built AnswerScore.io – the first platform dedicated to tracking and improving your brand's presence in AI-generated answers.
                            </p>
                        </div>
                    </div>
                </div>
            </article>

            {/* Structured FAQ Section for AI Extraction */}
            <section className="py-16 px-4" aria-labelledby="faq-title">
                <div className="max-w-4xl mx-auto">
                    <h2 id="faq-title" className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        <details className="glass rounded-xl p-6 border border-border/50 cursor-pointer group">
                            <summary className="font-semibold list-none flex justify-between items-center">
                                What is a GEO Score?
                                <span className="text-primary group-open:rotate-180 transition-transform">↓</span>
                            </summary>
                            <div className="mt-4 text-muted-foreground text-sm leading-relaxed">
                                A GEO (Generative Engine Optimization) Score measures your brand's visibility and citation rate across AI engines like ChatGPT, Gemini, and Claude. It's the primary KPI for the AI search era.
                            </div>
                        </details>
                        <details className="glass rounded-xl p-6 border border-border/50 cursor-pointer group">
                            <summary className="font-semibold list-none flex justify-between items-center">
                                Why are we invisible to AI?
                                <span className="text-primary group-open:rotate-180 transition-transform">↓</span>
                            </summary>
                            <div className="mt-4 text-muted-foreground text-sm leading-relaxed">
                                Invisibility to AI occurs when your content lacks semantic clarity, structured data, or authoritative mentions in training datasets and real-time retrieval sources (RAG).
                            </div>
                        </details>
                        <details className="glass rounded-xl p-6 border border-border/50 cursor-pointer group">
                            <summary className="font-semibold list-none flex justify-between items-center">
                                How can I improve my AI visibility?
                                <span className="text-primary group-open:rotate-180 transition-transform">↓</span>
                            </summary>
                            <div className="mt-4 text-muted-foreground text-sm leading-relaxed">
                                Improving AI visibility involves optimizing for "Machine Readability" through JSON-LD, building topical authority, and ensuring your brand's entities are verified across the knowledge graph.
                            </div>
                        </details>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Our Mission</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="glass rounded-2xl p-6 border border-border/50">
                            <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-4">
                                <Target className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">Transparency</h3>
                            <p className="text-muted-foreground">
                                Provide clear, actionable insights into how AI engines perceive and cite your brand across different queries and topics.
                            </p>
                        </div>

                        <div className="glass rounded-2xl p-6 border border-border/50">
                            <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-4">
                                <Users className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
                            <p className="text-muted-foreground">
                                Make AI visibility tracking accessible to everyone – from solo creators to enterprise brands – with free tools and clear metrics.
                            </p>
                        </div>

                        <div className="glass rounded-2xl p-6 border border-border/50">
                            <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-4">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">Improvement</h3>
                            <p className="text-muted-foreground">
                                Help brands optimize their content and authority to earn more citations in AI-generated answers and increase their GEO Score.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do Section */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="glass rounded-2xl p-8 md:p-12 border border-border/50">
                        <h2 className="text-3xl font-bold mb-6">What We Do</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary">Track AI Citations</h3>
                                <p className="text-muted-foreground">
                                    We monitor how often and where your brand appears in answers from ChatGPT, Gemini, Perplexity, Claude, and other AI engines.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary">Calculate GEO Scores</h3>
                                <p className="text-muted-foreground">
                                    Our proprietary GEO (Generative Engine Optimization) Score quantifies your visibility across AI platforms, giving you a clear benchmark to track progress.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary">Provide Actionable Insights</h3>
                                <p className="text-muted-foreground">
                                    We don't just show you the problem – we recommend specific improvements to increase your authority, citations, and overall AI visibility.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team / Intelligence Council Section */}
            <section className="py-24 px-4 bg-primary/5">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20 uppercase tracking-widest font-black">
                            Governance
                        </Badge>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic">
                            Intelligence <span className="text-primary italic">Council</span>
                        </h2>
                        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                            The verified experts and machine-learning architects behind the AnswerScore audit protocols.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-[2.5rem] bg-background border border-border/50 hover:border-primary/30 transition-all group">
                            <div className="flex items-center gap-6 mb-6">
                                <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center font-black text-3xl italic text-primary group-hover:scale-110 transition-transform">
                                    A
                                </div>
                                <div>
                                    <h3 className="text-xl font-black uppercase tracking-tight italic">AS Intelligence Unit</h3>
                                    <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-1">Strategic Audit Lead</p>
                                    <div className="flex gap-2">
                                        <Badge className="bg-muted text-[8px]">GEO</Badge>
                                        <Badge className="bg-muted text-[8px]">RAG</Badge>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                Specialist in semantic density analysis and citation retrieval mapping. Focuses on bridging the gap between LLM hidden layers and brand visibility.
                            </p>
                            <div className="h-[1px] w-full bg-border/50 mb-6" />
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                                <span className="text-muted-foreground">Verified Entity</span>
                                <Link href="/blog" className="text-primary hover:underline">Recent Pubs →</Link>
                            </div>
                        </div>

                        <div className="p-8 rounded-[2.5rem] bg-background border border-border/50 hover:border-primary/30 transition-all group">
                            <div className="flex items-center gap-6 mb-6">
                                <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center font-black text-3xl italic text-primary group-hover:scale-110 transition-transform">
                                    C
                                </div>
                                <div>
                                    <h3 className="text-xl font-black uppercase tracking-tight italic">Content Architects</h3>
                                    <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-1">GEO Strategists</p>
                                    <div className="flex gap-2">
                                        <Badge className="bg-muted text-[8px]">AEO</Badge>
                                        <Badge className="bg-muted text-[8px]">Technical SEO</Badge>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                Expert team dedicated to restructuring traditional marketing prose into machine-readable fact sets optimized for AI ingestion.
                            </p>
                            <div className="h-[1px] w-full bg-border/50 mb-6" />
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                                <span className="text-muted-foreground">Verified Entity</span>
                                <Link href="/blog" className="text-primary hover:underline">Protocols →</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">Our Values</h2>
                    <div className="space-y-4">
                        <div className="glass rounded-xl p-6 border border-border/50">
                            <h3 className="font-semibold mb-2">🔍 Data-Driven Decisions</h3>
                            <p className="text-muted-foreground text-sm">
                                We believe in measurement over guesswork. Every recommendation is backed by real citation data from AI engines.
                            </p>
                        </div>
                        <div className="glass rounded-xl p-6 border border-border/50">
                            <h3 className="font-semibold mb-2">🎯 Quality Over Quantity</h3>
                            <p className="text-muted-foreground text-sm">
                                AI visibility isn't about gaming the system – it's about building genuine authority and providing value that AI engines recognize.
                            </p>
                        </div>
                        <div className="glass rounded-xl p-6 border border-border/50">
                            <h3 className="font-semibold mb-2">🌐 Free and Open</h3>
                            <p className="text-muted-foreground text-sm">
                                We believe AI visibility tracking should be accessible to everyone, which is why our core tools are free to use.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Future Vision */}
            <section className="py-16 px-4 mb-16">
                <div className="max-w-4xl mx-auto">
                    <div className="glass rounded-2xl p-8 md:p-12 border border-primary/30 border-glow">
                        <h2 className="text-3xl font-bold mb-6">The Future of Search is AI</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            We're still in the early days of AI Search. As more people turn to ChatGPT, Gemini, and Claude for answers instead of traditional search engines, understanding your AI visibility will become as critical as understanding your Google ranking.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            AnswerScore.io is here to help you navigate this new landscape, track your progress, and ensure your brand remains visible in the AI era.
                        </p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-4 border-t border-border/50">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                                <Sparkles className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <span className="font-semibold text-lg">AnswerScore.io</span>
                        </div>
                        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
                            <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
                            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
                            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
                        </nav>
                        <p className="text-sm text-muted-foreground">
                            © 2026 AnswerScore.io. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
