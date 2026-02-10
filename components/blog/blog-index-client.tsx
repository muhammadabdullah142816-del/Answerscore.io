"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles, AlertTriangle, Zap, BookOpen, Search, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { AdSlot } from "@/components/home/ui-sections";
import { motion } from "framer-motion";

export function BlogIndexClient({ allPosts }: { allPosts: any[] }) {
    // Filter posts by category
    const heroPost = allPosts.find(p => p.category === "newsroom") || allPosts[0];
    const hallucinations = allPosts.filter(p => p.category === "hallucinations");
    const latestPosts = allPosts.filter(p => p.slug !== heroPost?.slug).slice(0, 8);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <main className="min-h-screen bg-background selection:bg-primary/30 selection:text-foreground">
            {/* Background Decoration */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-success/10 blur-[100px] rounded-full" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] dark:opacity-[0.07]" />
            </div>

            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 hover:scale-105 transition-transform">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/20">
                            <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-black text-xl tracking-tighter uppercase italic">AnswerScore<span className="text-primary italic">.io</span></span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <ThemeSettings />
                        <Link href="/" className="text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" /> Home
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="relative pt-24 pb-32 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.header
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-24 text-center space-y-8"
                    >
                        <div className="inline-flex items-center gap-3 p-1 pr-4 bg-muted/30 border border-white/5 rounded-full glass backdrop-blur-xl">
                            <div className="px-3 py-1 bg-primary rounded-full text-[10px] font-black uppercase tracking-widest text-white">Live</div>
                            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Intelligence Feed Active</span>
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                                        <div className={`w-full h-full bg-gradient-to-br from-primary/40 to-muted`} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.8] italic group">
                            Blockbuster<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-success animate-gradient-x">Intelligence</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance font-medium">
                            Daily dominance reports, citation mapping, and <span className="text-foreground font-bold">Linguistic GEO Playbooks</span> for the machine-first era.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 pt-4">
                            {["Newsroom", "Hallucinations", "GEO Playbook", "Visibility Index"].map((cat) => (
                                <Button key={cat} variant="outline" className="rounded-full border-primary/20 hover:bg-primary/10 hover:border-primary transition-all font-black uppercase tracking-widest text-[10px]">
                                    {cat}
                                </Button>
                            ))}
                        </div>
                    </motion.header>

                    {/* Bento Grid v2 */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 auto-rows-[240px]"
                    >
                        {/* Main Spotlight Post */}
                        {heroPost && (
                            <motion.div variants={itemVariants} className="md:col-span-4 lg:col-span-8 row-span-2 group relative overflow-hidden rounded-[2.5rem] border border-white/10 glass shadow-2xl hover:border-primary/40 transition-all duration-700">
                                <Link href={`/blog/${heroPost.slug}`} className="absolute inset-0 z-20" />
                                <div className="absolute inset-0 z-0">
                                    <img src={heroPost.cover || "/images/blog/agentic-search.svg"} alt={heroPost.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                                </div>
                                <div className="absolute inset-x-0 bottom-0 p-10 z-10 space-y-6">
                                    <div className="flex items-center gap-4">
                                        <Badge className="bg-primary hover:bg-primary py-1 px-4 text-[10px] font-black uppercase tracking-widest text-white rounded-full">Spotlight</Badge>
                                        <span className="text-xs font-mono font-bold text-muted-foreground uppercase opacity-60">Posted {heroPost.date}</span>
                                    </div>
                                    <h2 className="text-4xl md:text-6xl font-black leading-[0.9] tracking-tighter group-hover:text-primary transition-colors text-balance">
                                        {heroPost.title}
                                    </h2>
                                    <p className="text-lg text-muted-foreground line-clamp-2 max-w-2xl font-medium">
                                        {heroPost.excerpt}
                                    </p>
                                    <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-primary pt-4 group-hover:gap-6 transition-all">
                                        Open Report <ChevronRight className="h-4 w-4" />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Real-time Status Card */}
                        <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-4 row-span-1 rounded-[2.5rem] border border-white/10 glass p-8 flex flex-col justify-between group hover:bg-primary/5 transition-colors">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Badge variant="outline" className="border-primary/20 text-primary uppercase text-[8px] font-black">Live Pulse</Badge>
                                    <Zap className="h-5 w-5 text-primary animate-pulse" />
                                </div>
                                <div className="text-4xl font-black tracking-tighter italic">98.4<span className="text-muted-foreground text-lg not-italic">%</span></div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Global Citation Reliability</p>
                            </div>
                            <div className="h-8 w-full bg-muted/30 rounded-full overflow-hidden flex items-end gap-[2px] p-1">
                                {[40, 70, 45, 90, 65, 80, 50, 85, 95, 60].map((h, i) => (
                                    <div key={i} className="flex-1 bg-primary/40 rounded-sm group-hover:bg-primary transition-all" style={{ height: `${h}%` }} />
                                ))}
                            </div>
                        </motion.div>

                        {/* Hallucination Alert Card */}
                        {hallucinations[0] && (
                            <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-4 row-span-1 rounded-[2.5rem] border border-destructive/20 bg-destructive/5 glass p-8 group hover:bg-destructive/10 transition-all">
                                <Link href={`/blog/${hallucinations[0].slug}`} className="flex flex-col h-full justify-between">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2 text-destructive font-black uppercase tracking-widest text-[8px]">
                                            <AlertTriangle className="h-4 w-4" />
                                            Critical Alert
                                        </div>
                                        <h3 className="text-xl font-black leading-tight tracking-tight group-hover:underline underline-offset-4 decoration-2">
                                            {hallucinations[0].title}
                                        </h3>
                                    </div>
                                    <div className="flex items-center justify-between pt-4 border-t border-destructive/10">
                                        <span className="text-[9px] font-bold uppercase text-muted-foreground">Detection Verified</span>
                                        <Badge className="bg-destructive text-white text-[8px] font-black">Fix Now</Badge>
                                    </div>
                                </Link>
                            </motion.div>
                        )}

                        {/* Secondary Interactive Feed */}
                        {latestPosts.map((post, i) => (
                            <motion.div
                                key={post.slug}
                                variants={itemVariants}
                                className={`md:col-span-2 lg:col-span-3 row-span-1 group rounded-[2rem] border border-white/10 glass p-8 flex flex-col justify-between hover:border-primary/30 transition-all relative overflow-hidden`}
                            >
                                <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-20" />
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 group-hover:scale-110 transition-all">
                                    {post.category === "geo-playbook" ? <BookOpen className="h-12 w-12" /> : <Search className="h-12 w-12" />}
                                </div>

                                <div className="space-y-4 relative z-10">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                                            {post.category?.replace("-", " ") || "Intelligence"}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-3 italic tracking-tight">
                                        {post.title}
                                    </h3>
                                </div>

                                <div className="flex items-center justify-between pt-6 relative z-10">
                                    <span className="text-[10px] font-mono text-muted-foreground font-bold">{post.date}</span>
                                    <div className="w-6 h-6 rounded-full border border-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all bg-primary/10">
                                        <ChevronRight className="h-3 w-3 text-primary" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {/* Newsletter Mini Card */}
                        <motion.div variants={itemVariants} className="md:col-span-4 lg:col-span-6 row-span-1 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border border-primary/20 p-8 flex flex-col justify-center items-center text-center space-y-6">
                            <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none">
                                Join the 1% of<br />AI Masters
                            </h3>
                            <p className="text-sm text-muted-foreground font-medium max-w-xs">
                                Get our weekly data-leakage reports directly in your inbox.
                            </p>
                            <div className="flex w-full max-w-sm gap-2">
                                <input className="flex-1 bg-background/50 border border-white/10 rounded-full px-6 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="name@company.com" />
                                <Button className="rounded-full bg-primary hover:bg-primary/80 font-black uppercase tracking-widest text-[10px] px-6">Join</Button>
                            </div>
                        </motion.div>

                        {/* Data Visualization Placeholder */}
                        <motion.div variants={itemVariants} className="md:col-span-4 lg:col-span-6 row-span-1 rounded-[2.5rem] border border-white/10 glass p-8 flex items-center gap-8 overflow-hidden relative">
                            <div className="flex-1 space-y-4">
                                <div className="text-[10px] font-black uppercase tracking-widest text-primary">Industry Benchmark</div>
                                <div className="text-2xl font-bold tracking-tight">SaaS Sector Dominance</div>
                                <div className="text-xs text-muted-foreground font-medium">Comparing 4.2M AI citations across 12 sector leaders.</div>
                            </div>
                            <div className="relative w-32 h-32 flex-shrink-0">
                                <div className="absolute inset-0 border-[12px] border-primary/10 rounded-full" />
                                <div className="absolute inset-0 border-[12px] border-primary border-t-transparent rounded-full animate-spin duration-[3000ms]" />
                                <div className="absolute inset-0 flex items-center justify-center text-xl font-black">72%</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Infinite Ad Space Treatment */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mt-24 pt-12 border-t border-white/5"
                    >
                        <div className="flex items-center gap-4 mb-8 opacity-40 justify-center">
                            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-muted" />
                            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground">Strategic Placement</span>
                            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-muted" />
                        </div>
                        <AdSlot type="leaderboard" className="opacity-60 grayscale hover:grayscale-0 transition-all duration-700" />
                    </motion.div>
                </div>
            </section>

            {/* Global Footer Overlay */}
            <footer className="py-24 border-t border-white/5 relative z-10 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-black uppercase tracking-tighter italic mb-4">Master your AI<br /><span className="text-primary">Citation destiny.</span></h2>
                        <p className="text-muted-foreground max-w-sm font-medium">Stop being a footnote. Start being the answer. Real-time GEO data for elite brands.</p>
                    </div>
                    <div className="flex flex-wrap gap-12 text-[10px] font-black uppercase tracking-[0.2em] justify-end">
                        <Link href="/tools/traffic-estimator" className="hover:text-primary transition-colors">Traffic Estimator</Link>
                        <Link href="/tools/rewriter" className="hover:text-primary transition-colors">Linguistic Rewriter</Link>
                        <Link href="/dashboard" className="hover:text-primary transition-colors">Intelligence Dashboard</Link>
                        <Link href="/audit" className="hover:text-primary transition-colors">Full Brand Audit</Link>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-24 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-[9px] font-bold uppercase tracking-widest">
                    <span>© 2026 AnswerScore.io Intelligence Unit</span>
                    <span>Knowledge Source: Hybrid Retrieval v4.22</span>
                </div>
            </footer>
        </main>
    );
}
