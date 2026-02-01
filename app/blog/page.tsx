import Link from "next/link";
import { getSortedPostsData } from "@/lib/blog-utils";
import { ArrowLeft, Sparkles, AlertTriangle, TrendingUp, BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { AdSlot } from "@/components/home/ui-sections";

export const metadata = {
    title: "AnswerScore Newsroom - AI Visibility Intelligence",
    description: "Daily automated reports on AI search visibility, hallucination alerts, and GEO strategies.",
    openGraph: {
        title: "AnswerScore Newsroom - AI Visibility Intelligence",
        description: "Daily automated reports on AI search visibility, hallucination alerts, and GEO strategies.",
        type: "website",
    },
};

export default function BlogIndex() {
    const allPosts = getSortedPostsData();

    // Filter posts by category (using rudimentary folder check or just displaying all in grid)
    const heroPost = allPosts.find(p => p.category === "newsroom") || allPosts[0];
    const hallucinations = allPosts.filter(p => p.category === "hallucinations");
    const strategies = allPosts.filter(p => p.category === "geo-playbook");
    const rankings = allPosts.filter(p => p.category === "visibility-index");

    // Fallback if no specific categories yet
    const latestPosts = allPosts.filter(p => p.slug !== heroPost?.slug).slice(0, 6);

    // JSON-LD Schema
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": "https://answerscore.io/blog/#webpage",
                "url": "https://answerscore.io/blog",
                "name": "AnswerScore Newsroom - AI Visibility Intelligence",
                "isPartOf": { "@id": "https://answerscore.io/#website" },
                "description": "Daily automated reports on AI search visibility, hallucination alerts, and GEO strategies.",
                "breadcrumb": { "@id": "https://answerscore.io/blog/#breadcrumb" },
                "mainEntity": {
                    "@type": "ItemList",
                    "itemListElement": allPosts.slice(0, 5).map((post, index) => ({
                        "@type": "ListItem",
                        "position": index + 1,
                        "url": `https://answerscore.io/blog/${post.slug}`,
                        "name": post.title
                    }))
                }
            },
            {
                "@type": "BreadcrumbList",
                "@id": "https://answerscore.io/blog/#breadcrumb",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://answerscore.io"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Newsroom"
                    }
                ]
            }
        ]
    };

    return (
        <main className="min-h-screen bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="h-4 w-4 text-primary-foreground" />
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
                <div className="max-w-7xl mx-auto">
                    <header className="mb-16 text-center">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                                Mission Control: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </Badge>
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-success">Live Updates</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
                            Blockbuster <span className="text-primary">News</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                            Daily dominance reports, hallucination alerts, and GEO playbooks updated every 24 hours.
                        </p>
                    </header>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">

                        {/* Hero Card - Spans 2 cols, 2 rows */}
                        {heroPost && (
                            <Link href={`/blog/${heroPost.slug}`} className="group md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-500">
                                {heroPost.cover && (
                                    <div className="absolute inset-0 z-0">
                                        <img src={heroPost.cover} alt={`${heroPost.title} cover`} className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-700 scale-105 group-hover:scale-100" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="p-8 h-full flex flex-col justify-between relative z-10">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <Badge className="bg-primary text-primary-foreground">Daily Pulse</Badge>
                                            <span className="text-xs font-mono text-muted-foreground">{heroPost.date}</span>
                                        </div>
                                        <h2 className="text-3xl md:text-4xl font-bold leading-tight group-hover:text-primary transition-colors">
                                            {heroPost.title}
                                        </h2>
                                        <p className="text-lg text-muted-foreground line-clamp-3">
                                            {heroPost.excerpt}
                                        </p>
                                    </div>
                                    <div className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary">
                                        Read Report <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </div>
                                </div>
                            </Link>
                        )}

                        {/* Stat/Data Card Placeholder */}
                        <div className="md:col-span-1 md:row-span-1 rounded-3xl border border-border/50 bg-muted/20 p-6 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                                    <TrendingUp className="h-4 w-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Visibility Index</span>
                                </div>
                                <div className="text-3xl font-black">Top 100</div>
                                <div className="text-sm text-muted-foreground">Brands Tracking</div>
                            </div>
                            <Button variant="outline" className="w-full mt-4" asChild>
                                <Link href="/leaderboard">View Leaderboard</Link>
                            </Button>
                        </div>

                        {/* Latest Hallucination Card */}
                        {hallucinations[0] && (
                            <Link href={`/blog/${hallucinations[0].slug}`} className="group md:col-span-1 md:row-span-1 rounded-3xl border border-destructive/20 bg-destructive/5 hover:bg-destructive/10 transition-colors p-6 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-3 text-destructive">
                                        <AlertTriangle className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase tracking-wider">Hallucination Alert</span>
                                    </div>
                                    <h3 className="text-lg font-bold leading-tight mb-2 line-clamp-2">
                                        {hallucinations[0].title}
                                    </h3>
                                </div>
                                <div className="text-xs text-muted-foreground font-mono mt-4">
                                    Detected: {hallucinations[0].date}
                                </div>
                            </Link>
                        )}

                        {/* Standard Feed */}
                        {latestPosts.map((post) => (
                            <Link key={post.slug} href={`/blog/${post.slug}`} className="group rounded-3xl border border-border/50 bg-card hover:border-primary/50 transition-all p-6 flex flex-col justify-between min-h-[220px] relative overflow-hidden">
                                {post.cover && (
                                    <div className="absolute inset-0 z-0">
                                        <img src={post.cover} alt={`${post.title} cover`} className="w-full h-full object-cover opacity-10 group-hover:opacity-30 transition-all duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                                    </div>
                                )}
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-3">
                                        {post.category === "geo-playbook" ? <BookOpen className="h-4 w-4 text-blue-400" /> : <Clock className="h-4 w-4 text-muted-foreground" />}
                                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            {post.category?.replace("-", " ") || "Article"}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Bottom Ad Slot */}
                    <div className="mt-12">
                        <AdSlot type="leaderboard" className="opacity-40" />
                    </div>
                </div>
            </section>
        </main>
    );
}
