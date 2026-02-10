import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getPostData, getSortedPostsData } from "@/lib/blog-utils";
import { getAuthorProfile } from "@/lib/authors";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ExecutiveSummary, GEOTable, CitationList, EntityCloud, SchemaBlock } from "@/components/blog/geo-components";
import { Badge } from "@/components/ui/badge";
import { AdSlot } from "@/components/home/ui-sections";
import { Sparkles, ArrowLeft, Share2, Bookmark, BarChart, ChevronRight, Hash, Clock, ShieldCheck } from "lucide-react";
import { ReadingProgressBar, FadeIn } from "@/components/blog/blog-client-utils";
import { FAQSchema } from "@/components/seo/advanced-schemas";

const components = {
    ExecutiveSummary,
    GEOTable,
    CitationList,
    EntityCloud,
    SchemaBlock,
    Citations: CitationList,
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const postData = getPostData(slug);

    return {
        title: `${postData.title} | AnswerScore.io Intelligence`,
        description: postData.excerpt,
        openGraph: {
            title: postData.title,
            description: postData.excerpt,
            type: "article",
            publishedTime: postData.date,
            authors: [postData.author],
        },
    };
}

export async function generateStaticParams() {
    const posts = getSortedPostsData();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPostPage({ params }: { params: any }) {
    const { slug } = await params;
    const postData = getPostData(slug);

    const normalizedEntities = (postData.entities || []).map((e: any) =>
        typeof e === 'string' ? { name: e } : e
    );
    const entityStrings = normalizedEntities.map((e: any) => e.name);

    const authorProfile = getAuthorProfile(postData.author);

    return (
        <main className="min-h-screen bg-background selection:bg-primary/30">
            <ReadingProgressBar />

            <SchemaBlock
                type="Person"
                data={{
                    "name": authorProfile.name,
                    "jobTitle": authorProfile.role,
                    "description": authorProfile.bio,
                    "image": authorProfile.avatar,
                    "sameAs": authorProfile.sameAs,
                    "knowsAbout": authorProfile.expertise
                }}
            />

            {postData.faqs && <FAQSchema faqs={postData.faqs} />}

            <nav className="sticky top-0 z-50 glass-strong border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/blog" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/20">
                            <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-black text-lg tracking-tighter uppercase italic">AnswerScore<span className="text-primary italic">.io</span></span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                            <span>Intelligence Unit / {postData.category}</span>
                        </div>
                        <Link href="/blog" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                            <ArrowLeft className="h-4 w-4" /> Index
                        </Link>
                    </div>
                </div>
            </nav>

            <article className="relative">
                <header className="relative py-32 px-6 overflow-hidden border-b border-white/5 bg-muted/10">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-primary/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
                    </div>

                    <div className="max-w-5xl mx-auto relative z-10 space-y-12">
                        <FadeIn delay={0} x={-20} y={0}>
                            <div className="flex items-center gap-4">
                                <Badge className="bg-primary/20 text-primary border-primary/20 backdrop-blur-xl px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {postData.category || "General Intelligence"}
                                </Badge>
                                <span className="h-[1px] w-12 bg-primary/30" />
                                <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest">System Record v4.2 / {postData.date}</span>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.1}>
                            <h1 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] italic text-balance">
                                {postData.title}
                            </h1>
                        </FadeIn>

                        <FadeIn delay={0.3} y={0}>
                            <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-white/10">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-muted border border-white/10 flex items-center justify-center font-black text-primary italic">
                                        {authorProfile.name[0]}
                                    </div>
                                    <div>
                                        <div className="text-[9px] font-black uppercase tracking-widest text-primary flex items-center gap-1">
                                            <ShieldCheck className="h-3 w-3" />
                                            Verified Expert
                                        </div>
                                        <div className="text-sm font-bold">{authorProfile.name}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8 text-muted-foreground">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Rank</span>
                                        <span className="text-[10px] font-bold text-foreground">{authorProfile.role}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Specialization</span>
                                        <span className="text-[10px] font-bold text-foreground">{authorProfile.expertise[0]}</span>
                                    </div>
                                    <div className="h-6 w-[1px] bg-white/10" />
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em]">
                                        <Clock className="h-4 w-4" /> 6 Min Read
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </header>

                <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 py-24">
                    <aside className="lg:col-span-3 order-2 lg:order-1">
                        <div className="sticky top-32 space-y-16">
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 text-primary">
                                    <BarChart className="h-5 w-5" />
                                    <h4 className="text-xs font-black uppercase tracking-[0.2em]">Entity Map</h4>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {entityStrings.map((e: string) => (
                                        <Badge key={e} variant="secondary" className="bg-muted hover:bg-primary/10 hover:text-primary transition-colors cursor-crosshair text-[9px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-md border border-white/5">
                                            {e}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Author Profile */}
                            <div className="p-8 rounded-[2rem] bg-muted/30 border border-white/5 space-y-6">
                                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                                    <ShieldCheck className="h-3 w-3" />
                                    Source Authority
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center font-black text-xl italic text-primary">
                                            {authorProfile.name[0]}
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold">{authorProfile.name}</div>
                                            <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">{authorProfile.role}</div>
                                        </div>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed italic">
                                        "{authorProfile.bio}"
                                    </p>
                                    <div className="pt-4 flex items-center gap-3">
                                        {authorProfile.socials.twitter && (
                                            <a href={authorProfile.socials.twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                                <Share2 className="h-3 w-3" />
                                            </a>
                                        )}
                                        <Link href="/about" className="text-[9px] font-black uppercase tracking-[0.2em] text-primary hover:underline transition-all">
                                            Full Credentials →
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Hash className="h-5 w-5" />
                                    <h4 className="text-xs font-black uppercase tracking-[0.2em]">Section Map</h4>
                                </div>
                                <nav className="space-y-3">
                                    {["Executive Summary", "The Shift", "The Three Pillars", "Implementation", "Future Scope"].map((section) => (
                                        <button key={section} className="block text-[11px] font-bold text-muted-foreground hover:text-primary transition-colors text-left group flex items-center gap-2">
                                            <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {section}
                                        </button>
                                    ))}
                                </nav>
                            </div>

                            <div className="pt-12">
                                <AdSlot type="sidebar" className="opacity-40 grayscale hover:grayscale-0 transition-all rounded-[2rem] overflow-hidden border border-white/5" />
                            </div>
                        </div>
                    </aside>

                    <div className="lg:col-span-9 order-1 lg:order-2">
                        <div className="prose prose-invert prose-primary max-w-none 
                            prose-headings:uppercase prose-headings:tracking-tighter prose-headings:font-black prose-headings:italic
                            prose-h2:text-4xl prose-h2:mt-24 prose-h2:mb-12 prose-h2:border-b-2 prose-h2:border-white/5 prose-h2:pb-4
                            prose-p:text-xl prose-p:leading-[1.8] prose-p:text-muted-foreground prose-p:font-medium
                            prose-strong:text-primary prose-strong:font-black
                            prose-ul:space-y-4 prose-li:text-lg
                            ">
                            <MDXRemote
                                source={postData.content}
                                components={{
                                    ...components,
                                    Citations: () => <CitationList citations={postData.citations} />
                                }}
                            />
                        </div>

                        <div className="mt-32 p-12 rounded-[3rem] border border-white/5 glass relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all group-hover:scale-110">
                                <Sparkles className="h-32 w-32" />
                            </div>
                            <div className="relative z-10 max-w-2xl">
                                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-6">Expert Sign-off</h4>
                                <p className="text-2xl font-bold tracking-tight mb-8">
                                    "Visibility in the machine-first era is not about being seen; it's about being retrieved as the uncontested truth."
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center font-bold italic">A</div>
                                    <div>
                                        <div className="text-sm font-black uppercase tracking-widest">{postData.author || "AnswerScore Team"}</div>
                                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Senior Intelligence Strategist</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            <div className="max-w-7xl mx-auto px-6 mb-32">
                <div className="flex items-center gap-4 mb-8 opacity-40 justify-center">
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-muted" />
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground">Global Display Network</span>
                    <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-muted" />
                </div>
                <AdSlot type="leaderboard" className="rounded-[2.5rem] overflow-hidden border border-white/5 opacity-60" />
            </div>

            <footer className="py-24 border-t border-white/5 relative z-10 bg-muted/5">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-2">AnswerScore<span className="text-primary italic">.io</span></h2>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Master of AI Citation Authority</p>
                    </div>
                    <div className="flex gap-12 text-[9px] font-black uppercase tracking-[0.2em]">
                        <Link href="/blog" className="hover:text-primary transition-colors">Intelligence Center</Link>
                        <Link href="/" className="hover:text-primary transition-colors">Mission Control</Link>
                        <Link href="/dashboard" className="hover:text-primary transition-colors">Data Stream</Link>
                    </div>
                </div>
            </footer>
        </main>
    );
}
