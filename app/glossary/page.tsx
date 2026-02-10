import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Terminal, Book, ChevronRight, Hash } from "lucide-react";
import { SchemaBlock } from "@/components/blog/geo-components";
import { BreadcrumbSchema } from "@/components/seo/advanced-schemas";

export const metadata: Metadata = {
    title: "AI & GEO Glossary - Strategic Definitions for the Retrieval Era | AnswerScore.io",
    description: "The definitive encyclopedia for Generative Engine Optimization (GEO), RAG, and AI Search Visibility terms. Master the language of machine-first discovery.",
    alternates: {
        canonical: "/glossary",
    },
};

const GLOSSARY_TERMS = [
    {
        term: "GEO (Generative Engine Optimization)",
        definition: "The strategic methodology of optimizing digital assets to ensure they are retrieved and cited by Large Language Models (LLMs) such as ChatGPT, Claude, and Gemini.",
        href: "/blog/what-is-geo"
    },
    {
        term: "RAG (Retrieval-Augmented Generation)",
        definition: "A technical framework that allows LLMs to retrieve live information from the web to ground their answers in factual data. GEO specifically targets RAG pipelines.",
        href: "/blog/agentic-search-optimization"
    },
    {
        term: "Semantic Density",
        definition: "A metric quantifying the volume of specific, extractable facts per 100 words of prose. High semantic density is the primary trigger for AI citations.",
        href: "/tools/rewriter"
    },
    {
        term: "AEO (Answer Engine Optimization)",
        definition: "A subset of SEO focused on structured data and direct answer triggers, designed to win 'position zero' and AI answer boxes.",
        href: "/blog/chatgpt-brand-ranking"
    },
    {
        term: "Entity Authority",
        definition: "The strength of a brand's representation in the global knowledge graph. Verified entities are cited with higher priority by generative models.",
        href: "/about"
    },
    {
        term: "Information Leakage",
        definition: "The loss of organic traffic when an AI engine provides a full brand answer without a click-through link, effectively bypassing the brand's website.",
        href: "/tools/traffic-estimator"
    },
    {
        term: "Citation Confidence Interval",
        definition: "The probability that an LLM will include a specific brand link when answering a domain-specific query.",
        href: "/analyzer"
    },
    {
        term: "Machine Readability",
        definition: "The ease with which AI crawlers (like GPTBot) can parse and index content into a structured semantic format.",
        href: "/tools/schema-generator"
    }
];

export default function GlossaryPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <BreadcrumbSchema items={[
                { name: "Home", url: "https://answerscore.io" },
                { name: "Glossary", url: "https://answerscore.io/glossary" }
            ]} />

            <SchemaBlock
                type="CollectionPage"
                data={{
                    "name": "GEO & AI Search Glossary",
                    "description": "Comprehensive resources for machine-mediated discovery and retrieval optimization.",
                    "mainEntity": GLOSSARY_TERMS.map((t, i) => ({
                        "@type": "DefinedTerm",
                        "name": t.term,
                        "description": t.definition,
                        "url": `https://answerscore.io/glossary#${t.term.toLowerCase().replace(/\s+/g, '-')}`
                    }))
                }}
            />

            {/* Navigation */}
            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-black text-lg tracking-tighter uppercase">AnswerScore<span className="text-primary">.io</span></span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <Link href="/blog" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Intelligence</Link>
                        <Link href="/tools" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Tools</Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="py-24 px-4 bg-muted/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-[12rem] font-black opacity-[0.02] pointer-events-none select-none italic uppercase">
                    Glossary
                </div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                        <Book className="w-3 h-3" />
                        Semantic Encyclopedia
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 italic">
                        The Language of <br />
                        <span className="text-primary italic">Machine Discovery</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        To optimize for AI, you must first understand its retrieval architecture. Master the core terminology of the Retrieval Era.
                    </p>
                </div>
            </section>

            {/* Terms Grid */}
            <section className="py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {GLOSSARY_TERMS.map((term, i) => (
                            <Link
                                key={i}
                                href={term.href}
                                id={term.term.toLowerCase().replace(/\s+/g, '-')}
                                className="group p-8 rounded-[2rem] border border-border/50 hover:border-primary/30 bg-muted/5 hover:bg-muted/10 transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <Hash className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                        <div className="w-8 h-8 rounded-lg bg-background border border-border/50 flex items-center justify-center">
                                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-primary transition-colors italic">
                                        {term.term}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                                        {term.definition}
                                    </p>
                                </div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-primary/40 group-hover:text-primary transition-colors flex items-center gap-2">
                                    <Terminal className="w-3 h-3" />
                                    Deep Dive Analysis
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-24 border-t border-border/50 bg-muted/5">
                <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-2">AnswerScore<span className="text-primary italic">.io</span></h2>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest italic">Authority Source for the machine-first era</p>
                    </div>
                    <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.2em]">
                        <Link href="/blog" className="hover:text-primary transition-colors">Intelligence</Link>
                        <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
                        <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                    </div>
                </div>
            </footer>
        </main>
    );
}
