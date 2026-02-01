import { SignatureGenerator } from "@/components/tools/signature-generator";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { AdSlot } from "@/components/home/ui-sections";
import { Sparkles, ArrowLeft, TrendingDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "AI Readiness Tools - AnswerScore.io",
    description: "Technical entity generators and AI visibility tools to optimize your brand for machine-readable discovery.",
    alternates: {
        canonical: "/tools",
    },
};

export default function ToolsPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "AnswerScore AI Tools",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "description": "Suite of AI visibility tools including Traffic Estimator, Asset Generator, and Readiness Analyzer.",
        "url": "https://answerscore.io/tools"
    };

    return (
        <main className="min-h-screen bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
                    <div className="flex items-center gap-6 text-sm">
                        <Link href="/tools/traffic-estimator" className="text-muted-foreground hover:text-foreground transition-colors">Estimator</Link>
                        <Link href="/compare/profound" className="text-muted-foreground hover:text-foreground transition-colors">Compare</Link>
                        <ThemeSettings />
                        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <ArrowLeft className="h-4 w-4" /> Home
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-20 px-4 text-center">
                <div className="max-w-3xl mx-auto mb-12">
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 uppercase">Machine-Readable <span className="text-primary">Asset Generators</span></h1>
                    <p className="text-xl text-muted-foreground text-balance">
                        Automated tools to generate technical entity signals and professional assets optimized for AI visibility and machine ingestion.
                    </p>
                </div>

                {/* Tool Container */}
                <div className="max-w-4xl mx-auto mb-20">
                    <SignatureGenerator />
                </div>

                {/* Additional Tools Grid */}
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 mb-12 text-left">
                    <Link href="/tools/traffic-estimator" className="group p-8 rounded-4xl border border-border/50 glass hover:border-primary/50 transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <TrendingDown className="h-6 w-6" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">LLM Traffic Estimator</h3>
                        <p className="text-muted-foreground text-sm mb-6">
                            Quantify how much traffic you are losing to zero-click AI search results and estimate revenue at risk.
                        </p>
                        <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                            Run Calculation <ArrowRight className="h-4 w-4" />
                        </div>
                    </Link>

                    <Link href="/analyzer" className="group p-8 rounded-4xl border border-border/50 glass hover:border-primary/50 transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Sparkles className="h-6 w-6" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">AI Readiness Analyzer</h3>
                        <p className="text-muted-foreground text-sm mb-6">
                            Deep-dive audit of your technical schema and content density to ensure ingestibility by LLMs.
                        </p>
                        <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                            Start Audit <ArrowRight className="h-4 w-4" />
                        </div>
                    </Link>
                </div>

                {/* Ad Placement */}
                <div className="max-w-4xl mx-auto py-12 border-t border-border/20">
                    <AdSlot type="in-feed" className="opacity-40" />
                </div>
            </section>
        </main>
    );
}
