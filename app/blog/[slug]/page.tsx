import { Metadata } from "next";
import Link from "next/link";
import { getPostData, getSortedPostsData } from "@/lib/blog-utils";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ExecutiveSummary, GEOTable, CitationList, EntityCloud, SchemaBlock } from "@/components/blog/geo-components";
import { Badge } from "@/components/ui/badge";
import { AdSlot } from "@/components/home/ui-sections";
import { Sparkles, Calendar, User, ArrowLeft } from "lucide-react";

const components = {
    ExecutiveSummary,
    GEOTable,
    CitationList,
    EntityCloud, // Added
    SchemaBlock, // Added
    Citations: CitationList, // Legacy support if needed
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const postData = getPostData(slug);

    return {
        title: `${postData.title} | AnswerScore.io`,
        description: postData.excerpt,
        openGraph: {
            title: postData.title,
            description: postData.excerpt,
            type: "article",
            publishedTime: postData.date,
            authors: [postData.author],
        },
        alternates: {
            canonical: `/blog/${slug}`,
        },
    };
}

export async function generateStaticParams() {
    const posts = getSortedPostsData();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const postData = getPostData(slug);
    const normalizedEntities = (postData.entities || []).map((e: any) =>
        typeof e === 'string' ? { name: e } : e
    );
    const entityStrings = normalizedEntities.map((e: any) => e.name);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": postData.title,
        "datePublished": postData.date,
        "author": {
            "@type": "Person",
            "name": postData.author,
            "jobTitle": "Senior AI Efficiency Specialist",
            "url": "https://answerscore.io/about"
        },
        "publisher": {
            "@type": "Organization",
            "name": "AnswerScore.io",
            "logo": {
                "@type": "ImageObject",
                "url": "https://answerscore.io/logo.png"
            }
        },
        "description": postData.excerpt,
        "dependencies": "AI Retrieval, Generative Search Vectors",
        "proficiencyLevel": "Advanced",
        "about": [
            {
                "@type": "Thing",
                "name": "Generative Engine Optimization",
                "sameAs": "https://en.wikipedia.org/wiki/Search_engine_optimization"
            }
        ],
        "mentions": normalizedEntities.map((entity: any) => ({
            "@type": "Thing",
            "name": entity.name,
            "sameAs": entity.sameAs
        })),
        "keywords": entityStrings.join(", "),
    };

    return (
        <main className="min-h-screen bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/blog" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="h-4 w-4 text-primary-foreground" />
                        </div>
                        <span className="font-semibold text-lg">AnswerScore.io</span>
                    </Link>
                    <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                        <ArrowLeft className="h-4 w-4" /> Back to Blog
                    </Link>
                </div>
            </nav>

            <article className="py-24 px-4 overflow-hidden">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                    {/* Sticky Sidebar Info - Swiss Detail */}
                    <aside className="lg:col-span-3 order-2 lg:order-1">
                        <div className="sticky top-32 space-y-12">
                            <div className="space-y-4">
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Publication Date</p>
                                <div className="text-3xl font-black tabular-nums tracking-tighter border-b-2 border-foreground pb-4 uppercase">
                                    {postData.date.split('-').reverse().join('.')}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Entity Authority</p>
                                <div className="text-xl font-bold italic border-b border-border pb-4">
                                    {postData.author || "AnswerScore Team"}
                                </div>
                            </div>
                            <div className="pt-8">
                                <Link
                                    href="/blog"
                                    className="group flex items-center gap-4 text-xs font-black uppercase tracking-widest hover:text-primary transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full border-2 border-foreground flex items-center justify-center group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                        <ArrowLeft className="h-4 w-4" />
                                    </div>
                                    Back to index
                                </Link>
                            </div>

                            {/* Sidebar Ad Placement */}
                            <div className="pt-12">
                                <AdSlot type="sidebar" className="opacity-40" />
                            </div>
                        </div>
                    </aside>

                    {/* Primary Content Column */}
                    <div className="lg:col-span-9 order-1 lg:order-2">
                        <header className="mb-20">
                            {postData.cover && (
                                <div className="mb-12 relative rounded-3xl overflow-hidden border border-border/50 aspect-video group">
                                    <img src={postData.cover} alt={`${postData.title} featured image`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                                    <div className="absolute bottom-8 left-8">
                                        <Badge className="bg-primary/20 text-primary border-primary/20 backdrop-blur-md">Featured Visual</Badge>
                                    </div>
                                </div>
                            )}
                            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-12">
                                {postData.title}
                            </h1>
                            <div className="h-2 w-24 bg-primary mb-12" />
                            <EntityCloud entities={entityStrings} />
                        </header>

                        <div className="prose prose-invert prose-primary max-w-none prose-headings:uppercase prose-headings:tracking-tighter prose-headings:font-black prose-p:text-lg prose-p:leading-relaxed prose-strong:text-primary prose-strong:underline underline-offset-4">
                            <MDXRemote
                                source={postData.content}
                                components={{
                                    ...components,
                                    Citations: () => <CitationList citations={postData.citations} />
                                }}
                            />
                        </div>

                        {/* Author Bio Section - E-E-A-T Signal */}
                        <div className="mt-24 p-8 border-t border-border/50 bg-muted/20 rounded-3xl">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-2xl">
                                    {(postData.author || "A")[0]}
                                </div>
                                <div>
                                    <div className="text-sm font-black uppercase tracking-widest text-primary mb-1">Written By</div>
                                    <div className="text-2xl font-bold">{postData.author || "AnswerScore Team"}</div>
                                    <p className="text-muted-foreground mt-2 max-w-xl">
                                        Specializing in Generative Engine Optimization (GEO) and AI Discoverability.
                                        Dedicated to helping brands maintain authority in the age of machine-retrieved answers.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            <div className="max-w-4xl mx-auto px-4 mb-20">
                <AdSlot type="leaderboard" className="opacity-40" />
            </div>

            <footer className="py-12 px-4 border-t border-border/50 mt-20">
                <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
                    © 2026 AnswerScore.io. All rights reserved.
                </div>
            </footer>
        </main>
    );
}
