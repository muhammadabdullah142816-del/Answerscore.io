"use client";

import React from "react";

import { motion, useInView, AnimatePresence, useSpring, useMotionValue, useScroll, useTransform } from "framer-motion";
import { Search, Check, X, Sparkles, Zap, Crown, AlertCircle, ArrowRight, FileText, Download, BarChart3, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { UserMenu } from "@/components/auth/user-menu";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState, useRef, useEffect, useMemo } from "react";

// DAILY ASSET ROTATION DATA
const DAILY_ASSETS = [
    "/images/blog/agentic-search.svg",
    "/images/blog/hallucination-defense.svg",
    "/images/blog/entity-authority.svg",
    "/images/blog/indexing-thumb.svg",
    "/images/blog/vectors-thumb.svg"
];

const DAILY_TAGLINES = [
    "FORCE MACHINE AUTHORITY",
    "ACKNOWLEDGE VERIFY DOMINATE",
    "RETRIEVAL IS EVERYTHING",
    "THE FUTURE IS VECTORS",
    "ENTITY_ID: ANSWERSCORE_ACTIVE"
];

function useDailyVisuals() {
    const [assetIndex, setAssetIndex] = useState(0);
    const [taglineIndex, setTaglineIndex] = useState(0);

    useEffect(() => {
        const day = new Date().getDate();
        setAssetIndex(day % DAILY_ASSETS.length);
        setTaglineIndex(day % DAILY_TAGLINES.length);
    }, []);

    return {
        dailyAssetBase: DAILY_ASSETS[assetIndex],
        dailyTagline: DAILY_TAGLINES[taglineIndex]
    };
}

export function CursorFollower() {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 150 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };
        window.addEventListener("mousemove", moveCursor);
        return () => {
            window.removeEventListener("mousemove", moveCursor);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/30 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
            style={{
                translateX: cursorXSpring,
                translateY: cursorYSpring,
                x: "-50%",
                y: "-50%",
            }}
        >
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-sm" />
        </motion.div>
    );
}

export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-primary z-[9999] origin-left"
            style={{ scaleX }}
        />
    );
}

// Animation variants
export const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.33, 1, 0.68, 1] as const
        }
    },
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

export const mockAuditResult = {
    geoScore: 73,
    citations: [
        { engine: "ChatGPT", cited: true, mentions: 12 },
        { engine: "Gemini", cited: true, mentions: 8 },
        { engine: "Perplexity", cited: false, mentions: 0 },
        { engine: "Claude", cited: true, mentions: 5 },
    ],
    recommendations: [
        "Inject JSON-LD TechArticle schema to primary content nodes",
        "Target citation gaps in Reddit/X social indexing vectors",
        "Optimize Latent Brand Indexing through semantic density audits",
        "Deploy llms.txt and robots.txt machine-readability headers",
        "Map entity relationships in GPT-4 and Claude Knowledge Graphs",
    ],
};

export const SCAN_LOGS = [
    "Initializing AI Engine crawlers...",
    "Searching ChatGPT citation database...",
    "Analyzing Gemini Knowledge Graph connections...",
    "Scanning Perplexity search citations...",
    "Checking Claude technical documentation links...",
    "Calculating semantic brand density...",
    "Aggregating GEO visibility score...",
    "Finalizing AI Improvement Plan...",
];

export function HeroSection({ onAudit, isScanning, latestPost }: { onAudit: (query: string) => void; isScanning: boolean; latestPost?: any }) {
    const [query, setQuery] = useState("");
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const { dailyAssetBase, dailyTagline } = useDailyVisuals();

    // Parallax Logic
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <motion.section
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 pt-32 pb-20 overflow-hidden bg-background"
        >
            {/* Background Structural Grid */}
            <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <motion.div
                style={{ y: y1 }}
                className="absolute top-20 right-[5%] w-[40vw] h-[40vw] bg-primary/10 blur-[150px] -z-10 animate-pulse"
            />

            <div className="relative z-10 max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-0 border-2 border-foreground/10 bg-background shadow-[20px_20px_0px_rgba(var(--primary),0.1)]">
                {/* Left Column: Massive Title & Intent */}
                <motion.div
                    variants={fadeInUp}
                    className="md:col-span-8 p-12 md:p-20 border-r-2 border-foreground/10 flex flex-col justify-between relative overflow-hidden group"
                >
                    <div className="absolute top-0 left-0 w-2 h-2 bg-primary" />
                    <div className="absolute top-0 right-0 w-2 h-2 bg-primary" />

                    <div className="space-y-12 relative z-10">
                        <Badge variant="outline" className="px-6 py-2 text-[10px] bg-primary/5 text-primary border-primary/30 uppercase tracking-[0.4em] font-black rounded-none">
                            System v4.2 // {dailyTagline}
                        </Badge>

                        <h1 className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] italic group-hover:skew-x-1 transition-transform duration-700">
                            Retrieval<br />
                            <span className="text-primary">Dominance</span>
                        </h1>

                        <p className="text-2xl md:text-3xl text-muted-foreground max-w-2xl font-bold tracking-tight italic border-l-4 border-primary pl-8">
                            Audit your brand's AI visibility. Map citation gaps. <span className="text-foreground">Force machine authority.</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-12">
                            <div className="relative flex-1 group/input">
                                <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-primary">
                                    <Search className="h-5 w-5" />
                                </div>
                                <Input
                                    type="text"
                                    placeholder="ENTER BRAND OR DOMAIN_ENTITY..."
                                    className="h-20 pl-16 pr-6 bg-muted/20 border-2 border-foreground/20 rounded-none text-xl font-black uppercase tracking-widest focus:ring-primary focus:border-primary transition-all placeholder:text-muted-foreground/30"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && query && onAudit(query)}
                                />
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
                                <Button
                                    size="lg"
                                    className="h-20 px-12 bg-primary hover:bg-foreground text-background font-black uppercase tracking-[0.2em] rounded-none text-lg transition-all active:scale-95 flex items-center gap-3 group/btn"
                                    onClick={() => query && onAudit(query)}
                                    disabled={isScanning || !query}
                                >
                                    {isScanning ? "PROCESSING..." : "RUN AUDIT"}
                                    <Zap className="h-5 w-5 group-hover/btn:animate-bounce" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="h-20 px-10 border-2 border-foreground/20 bg-transparent hover:bg-primary/10 text-foreground font-black uppercase tracking-[0.2em] rounded-none text-sm transition-all"
                                    asChild
                                >
                                    <Link href="#tools" className="flex items-center gap-3 group/tool-btn">
                                        ACCESS_TOOLKIT
                                        <ArrowRight className="h-4 w-4 group-hover/tool-btn:translate-x-1" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 pt-12 border-t border-foreground/10 flex flex-wrap gap-12 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-success animate-pulse" />
                            LLM Citation Engine: ONLINE
                        </div>
                        <div className="flex items-center gap-3">
                            Entity Graph: v4.22
                        </div>
                        <div className="flex items-center gap-3">
                            Status: <span className="text-primary italic">High Integrity</span>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column: Dynamic Intel / Latest Post */}
                <motion.div
                    variants={fadeInUp}
                    className="md:col-span-4 p-8 md:p-12 flex flex-col justify-between bg-muted/5 group relative overflow-hidden"
                >
                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-primary" />

                    {latestPost ? (
                        <div className="space-y-8 relative z-10 h-full flex flex-col">
                            <div className="flex items-center justify-between">
                                <div className="text-[10px] font-black uppercase tracking-widest text-primary italic">Latest Intelligence</div>
                                <Sparkles className="h-4 w-4 text-primary opacity-50" />
                            </div>

                            <Link href={`/blog/${latestPost.slug}`} className="flex-1 flex flex-col justify-center group/link space-y-6">
                                <div className="aspect-square w-full relative overflow-hidden border-2 border-foreground/10 bg-muted/10">
                                    <img
                                        src={latestPost.cover || dailyAssetBase}
                                        className="w-full h-full object-cover grayscale brightness-90 group-hover/link:grayscale-0 group-hover/link:scale-105 transition-all duration-700"
                                        alt=""
                                    />
                                    <div className="absolute inset-0 bg-primary/10 group-hover/link:opacity-0 transition-opacity" />
                                </div>
                                <h3 className="text-2xl font-black uppercase leading-tight tracking-tighter italic group-hover/link:text-primary transition-colors">
                                    {latestPost.title}
                                </h3>
                                <p className="text-sm text-muted-foreground font-bold leading-relaxed line-clamp-2">
                                    {latestPost.excerpt}
                                </p>
                                <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary border-b-2 border-primary/20 pb-1 group-hover/link:border-primary transition-all self-start">
                                    Read Report <ArrowRight className="h-3 w-3" />
                                </div>
                            </Link>

                            <div className="mt-8 pt-8 border-t border-foreground/5 hidden lg:block">
                                <div className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-[0.3em] mb-4 text-center">Sponsored Data Access</div>
                                <div className="h-24 border-2 border-foreground/5 bg-foreground/5 flex items-center justify-center italic text-xs font-black text-muted-foreground/20">
                                    COMMERCIAL_SLOT_01
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex items-center justify-center opacity-20">
                            <Zap className="h-32 w-32" />
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Kinetic Text Stream - Hero Version */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden opacity-[0.03] select-none pointer-events-none">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="flex gap-12 whitespace-nowrap text-[12rem] font-black uppercase italic leading-none"
                >
                    {Array(5).fill("Acknowledge Verify Dominate Retrieval Dominance Agency Authority ").map((t, i) => (
                        <span key={i + "hero-stream"}>{t}</span>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    );
}

export function TrustBar() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    return (
        <motion.section ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeInUp} className="py-12 px-4 border-y border-border/50">
            <div className="max-w-5xl mx-auto text-center">
                <p className="text-muted-foreground/60 text-sm uppercase tracking-wider mb-8">Tracking Citations Across</p>
                <div className="flex flex-wrap items-center justify-center gap-12">
                    {["ChatGPT", "Gemini", "Claude", "Perplexity"].map(name => (
                        <span key={name} className="text-xl font-bold opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all">{name}</span>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}

function ScanningPulse3D() {
    return (
        <div className="relative w-64 h-64 mx-auto mb-12">
            {/* Outer Ring */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-primary/20 rounded-full"
            />
            {/* Middle Glow */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-4 bg-primary/5 rounded-full blur-3xl"
            />
            {/* Inner Scanning Line */}
            <motion.div
                animate={{ y: ["-100%", "100%"], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-px bg-primary z-10 shadow-[0_0_15px_rgba(34,197,94,0.8)]"
            />
            {/* Perspective Grid Nodes */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-4 gap-4 p-8">
                    {[...Array(16)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                scale: [0, 1, 0],
                                opacity: [0, 0.8, 0],
                                transition: { delay: Math.random() * 2, duration: 2, repeat: Infinity }
                            }}
                            className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                        />
                    ))}
                </div>
            </div>
            {/* Central Signal */}
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                    animate={{ scale: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-32 h-32 border-4 border-primary/40 border-t-primary rounded-full animate-spin"
                />
            </div>
        </div>
    );
}

export function ScanningAnimation({ logs }: { logs: string[] }) {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
            <ScanningPulse3D />
            <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Analyzing Brand Density</h3>
            <p className="text-muted-foreground text-sm mb-8">Synchronizing with AI citation databases...</p>
            <div className="mt-8 p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl font-mono text-xs w-full max-w-md shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                <div className="space-y-1 h-32 overflow-y-auto scrollbar-hide">
                    {logs.map((log, i) => (
                        <div key={i} className="flex gap-2">
                            <span className="text-primary font-bold opacity-30">[{i + 1}]</span>
                            <span className="text-primary/90">{log}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Progress</div>
                    <div className="text-[10px] text-primary font-bold">{Math.min(100, (logs.length / 8) * 100).toFixed(0)}%</div>
                </div>
            </div>
        </motion.div>
    );
}

export function ResultsDashboard({ result, brandName }: { result: typeof mockAuditResult; brandName: string }) {
    return (
        <section className="py-24 px-4 bg-muted/50">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-black mb-12">Results for <span className="text-primary">{brandName}</span></h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="glass p-12 rounded-3xl flex flex-col items-center justify-center">
                        <div className="text-7xl font-black text-primary mb-2">{result.geoScore}</div>
                        <div className="text-sm uppercase font-bold tracking-widest opacity-50">GEO Score</div>
                    </div>
                    <div className="md:col-span-2 glass p-8 rounded-3xl text-left">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Zap className="h-5 w-5 text-primary" />
                            Optimization Roadmap
                        </h3>
                        <motion.ul
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{
                                visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
                                hidden: { opacity: 0 }
                            }}
                            className="space-y-4"
                        >
                            {result.recommendations.map((r, i) => (
                                <motion.li
                                    key={i}
                                    variants={{
                                        visible: { opacity: 1, x: 0 },
                                        hidden: { opacity: 0, x: -20 }
                                    }}
                                    className="flex gap-3 text-sm md:text-base"
                                >
                                    <Check className="text-success h-5 w-5 shrink-0" />
                                    {r}
                                </motion.li>
                            ))}
                        </motion.ul>

                        <div className="mt-12 flex flex-col sm:flex-row gap-4">
                            <Button
                                className="h-14 bg-primary hover:bg-foreground text-background font-black uppercase tracking-[0.2em] rounded-none px-8 flex items-center gap-3 group"
                                onClick={() => {
                                    const content = `
ANSWERSCORE.IO TACTICAL PLAYBOOK
--------------------------------
Entity: ${brandName.toUpperCase()}
GEO Score: ${result.geoScore}/100
Status: ${result.geoScore > 80 ? 'OPTIMAL' : result.geoScore > 60 ? 'HIGH_INTEGRITY' : 'AT_RISK'}

AI CITATION SIGNALS:
${result.citations.map(c => `- ${c.engine}: ${c.cited ? 'CITED' : 'MISSING'} (${c.mentions} mentions)`).join('\n')}

OPTIMIZATION ROADMAP:
${result.recommendations.map((r, i) => `${i + 1}. ${r}`).join('\n')}

--------------------------------
Generated by AnswerScore Intelligence Unit v4.22
`;
                                    const blob = new Blob([content], { type: 'text/plain' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = `${brandName.toLowerCase()}-geo-playbook.txt`;
                                    a.click();
                                }}
                            >
                                <FileText className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                DOWNLOAD_TACTICAL_PLAYBOOK
                            </Button>
                            <Button
                                variant="outline"
                                className="h-14 border-2 border-foreground/10 bg-transparent hover:bg-muted/10 text-foreground font-black uppercase tracking-[0.2em] rounded-none px-8 flex items-center gap-3"
                                onClick={() => {
                                    const schema = {
                                        "@context": "https://schema.org",
                                        "@type": "Organization",
                                        "name": brandName,
                                        "url": `https://${brandName.toLowerCase().replace(/\s+/g, '')}.com`,
                                        "description": `Official entity profile for ${brandName}, audited by AnswerScore.io.`,
                                        "knowsAbout": result.recommendations,
                                        "potentialAction": {
                                            "@type": "SearchAction",
                                            "target": `https://answerscore.io/analyzer?q=${encodeURIComponent(brandName)}`,
                                            "query-input": "required name=search_term_string"
                                        }
                                    };
                                    const blob = new Blob([JSON.stringify(schema, null, 2)], { type: 'application/json' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = `${brandName.toLowerCase()}-schema.json`;
                                    a.click();
                                }}
                            >
                                <Download className="h-5 w-5" />
                                EXPORT_JSON_SCHEMA
                            </Button>
                        </div>
                    </div>
                </div>

                {/* AI Citation Breakdown - NEW Section */}
                <div className="space-y-8">
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-left flex items-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        AI Citation signals
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {result.citations.map((citation) => (
                            <div key={citation.engine} className={`glass p-6 rounded-2xl border transition-all duration-500 ${citation.cited ? 'border-primary/30 bg-primary/5' : 'border-destructive/20 opacity-60'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="font-bold text-lg">{citation.engine}</div>
                                    {citation.cited ? (
                                        <Badge className="bg-success/20 text-success border-success/20">CITED</Badge>
                                    ) : (
                                        <Badge variant="outline" className="text-muted-foreground">MISSING</Badge>
                                    )}
                                </div>
                                <div className="text-left">
                                    <div className="text-2xl font-black">{citation.mentions}</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest opacity-50">Monthly Citations</div>
                                </div>
                                {citation.cited && (
                                    <div className="mt-4 pt-4 border-t border-primary/10 flex items-center gap-2 text-[10px] font-bold text-primary uppercase">
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                        Active Retrieval
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

import { AdManager } from "@/components/ads/ad-manager";

export function AdSlot({ type, className = "" }: { type: 'leaderboard' | 'sidebar' | 'in-feed' | 'sticky'; className?: string }) {
    const heights = {
        leaderboard: "h-[90px] md:h-[120px]",
        sidebar: "h-[300px] md:h-[600px]",
        "in-feed": "h-[250px]",
        sticky: "h-[90px]"
    };

    return (
        <div className={`w-full ${heights[type]} ${className}`}>
            <AdManager slotId={`as-slot-${type}`} type={type} />
        </div>
    );
}



export function ToolsShowcase() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const tools = [
        {
            title: "LLM Traffic Estimator",
            description: "Quantify traffic loss to AI search and estimate revenue at risk via vector similarity gap analysis.",
            link: "/tools/traffic-estimator",
            icon: <Zap className="h-8 w-8" />,
            color: "text-primary",
            status: "S-Tier",
            id: "TOOL_0x01"
        },
        {
            title: "AI Readiness Analyzer",
            description: "Full-stack audit of technical schema, semantic density, and entity authority scores across GPT-4/Gemini.",
            link: "/analyzer",
            icon: <Sparkles className="h-8 w-8" />,
            color: "text-primary",
            status: "High Integrity",
            id: "TOOL_0x02"
        },
        {
            title: "Linguistic Rewriter",
            description: "Machine-first content optimization to maximize citation probability and entity clarity for LLM retrieval.",
            link: "/tools/rewriter",
            icon: <Crown className="h-8 w-8" />,
            color: "text-primary",
            status: "PRO_FEATURE",
            id: "TOOL_0x03"
        },
        {
            title: "Strategic PDF Playbooks",
            description: "Automated generation of tactical GEO recovery plans and high-authority stakeholder reports.",
            link: "#",
            icon: <FileText className="h-8 w-8" />,
            color: "text-primary",
            status: "RESERVED",
            id: "TOOL_0x04"
        }
    ];

    return (
        <section id="tools" ref={ref} className="py-32 px-4 bg-background border-y-2 border-foreground/5 relative overflow-hidden font-sans">
            <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={fadeInUp}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-24"
                >
                    <div className="lg:col-span-8 space-y-8">
                        <div className="inline-flex items-center gap-4 text-primary font-black uppercase tracking-[0.4em] text-xs">
                            <div className="h-[2px] w-12 bg-primary" />
                            GEO_COMMAND_CENTER
                        </div>
                        <h2 className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-[0.8] italic group">
                            Technical<br />
                            <span className="text-primary italic">Toolkit</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-4 pb-4">
                        <p className="text-xl md:text-2xl text-muted-foreground font-bold tracking-tight italic border-l-4 border-primary pl-8">
                            High-precision instruments for the <span className="text-foreground">Retrieval Era</span>. Measure what matters to machines.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-foreground/10 bg-muted/5 shadow-[20px_20px_0px_rgba(var(--primary),0.05)]"
                >
                    {tools.map((tool, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className={`group p-12 flex flex-col justify-between hover:bg-background transition-all duration-500 relative overflow-hidden ${i % 2 === 0 ? 'md:border-r-2 md:border-foreground/10' : ''} ${i < 2 ? 'border-b-2 border-foreground/10' : ''}`}
                        >
                            <div className="absolute top-0 right-0 p-8 text-[8rem] font-black italic opacity-[0.03] select-none pointer-events-none group-hover:opacity-[0.05] transition-opacity">
                                0{i + 1}
                            </div>

                            <div className="space-y-12 relative z-10">
                                <div className="flex items-center justify-between">
                                    <div className={`${tool.color} group-hover:scale-110 transition-transform duration-500`}>
                                        {tool.icon}
                                    </div>
                                    <Badge variant="outline" className="px-3 py-1 text-[8px] font-black uppercase tracking-widest border-primary/20 text-primary">
                                        {tool.status}
                                    </Badge>
                                </div>

                                <div className="space-y-4">
                                    <div className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em]">
                                        {tool.id} // SECURE_ACCESS
                                    </div>
                                    <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none group-hover:text-primary transition-colors">
                                        {tool.title}
                                    </h3>
                                    <p className="text-muted-foreground font-bold text-lg leading-tight line-clamp-3">
                                        {tool.description}
                                    </p>
                                </div>
                            </div>

                            <div className="pt-20">
                                <Button asChild className="w-full h-16 bg-foreground hover:bg-primary text-background font-black uppercase tracking-[0.2em] rounded-none group/link">
                                    <Link href={tool.link} className="flex items-center justify-between w-full px-6">
                                        EXECUTE_TOOL
                                        <ArrowRight className="h-5 w-5 group-hover/link:translate-x-2 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Visual Anchor Bar */}
                <div className="mt-12 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground/30 px-4">
                    <span>SYSTEM_STATUS: OPTIMAL</span>
                    <div className="h-[2px] flex-1 mx-12 bg-foreground/5" />
                    <span>TOOLKIT_V1.4.2</span>
                </div>
            </div>
        </section>
    );
}

export function UseCasesShowcase() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const useCases = [
        {
            tag: "Optimization",
            title: "Semantic Density Lift",
            desc: "Improve how AI models categorize your brand by optimizing entity proximity and semantic authority in your core technical content.",
            stat: "+42%",
            statLabel: "Avg. Citation Increase"
        },
        {
            tag: "Security",
            title: "Hallucination Defense",
            desc: "Monitor for incorrect AI claims about your brand and deploy technical signals to anchor LLM responses to verified data sources.",
            stat: "-85%",
            statLabel: "Claim Errors Reduced"
        },
        {
            tag: "Insight",
            title: "Competitive Gap Analysis",
            desc: "Identify exactly where competitors are winning citations and which technical nodes they are targeting to suppress your visibility.",
            stat: "Instant",
            statLabel: "Vector Conflict Detection"
        }
    ];

    return (
        <section ref={ref} className="py-24 px-4 bg-muted/20 border-y border-border/50 relative">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <motion.div
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        variants={fadeInUp}
                        className="lg:col-span-4"
                    >
                        <Badge className="bg-primary/20 text-primary border-primary/20 mb-6 font-bold uppercase tracking-widest">Use Cases</Badge>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 italic leading-none">Why use <span className="text-primary truncate">AnswerScore?</span></h2>
                        <p className="text-muted-foreground mb-8 text-lg">
                            Move beyond traditional SEO. AnswerScore provides the strategic data layer required for brands to survive and thrive in a search landscape dominated by Large Language Models.
                        </p>
                        <Button size="lg" className="rounded-full px-8 h-12 bg-primary hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all">
                            View Case Studies
                        </Button>
                    </motion.div>

                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {useCases.map((uc, i) => (
                            <motion.div
                                key={i}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                variants={fadeInUp}
                                transition={{ delay: i * 0.1 }}
                                className={`p-8 rounded-[2rem] glass-strong border border-border/50 flex flex-col justify-between hover:border-primary/30 transition-colors ${i === 0 ? 'md:row-span-2' : ''}`}
                            >
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4">{uc.tag}</div>
                                    <h3 className="text-2xl font-black mb-4 uppercase italic leading-tight">{uc.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-12">{uc.desc}</p>
                                </div>
                                <div className="mt-auto border-t border-border/20 pt-6">
                                    <div className="text-3xl font-black text-primary italic">{uc.stat}</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">{uc.statLabel}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="py-24 px-4 border-t border-border/50 bg-background relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2 space-y-6">
                        <div className="flex items-center gap-3 font-black text-2xl italic uppercase tracking-tighter">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                                <Sparkles className="w-4 h-4 text-background" />
                            </div>
                            AnswerScore<span className="text-primary italic">.io</span>
                        </div>
                        <p className="text-muted-foreground text-sm font-bold leading-relaxed max-w-sm">
                            The definitive platform for tracking, auditing, and optimizing brand visibility in the machine-first search era. Force machine authority.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Intelligence Hub</div>
                        <nav className="flex flex-col gap-3 text-sm font-bold text-muted-foreground">
                            <Link href="/blog" className="hover:text-primary transition-colors">Daily Reports</Link>
                            <Link href="/leaderboard" className="hover:text-primary transition-colors">Visibility Index</Link>
                            <Link href="/glossary" className="hover:text-primary transition-colors">GEO Glossary</Link>
                            <Link href="/hallucinations" className="hover:text-primary transition-colors">Hallucination Track</Link>
                        </nav>
                    </div>
                    <div className="space-y-4">
                        <div className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Capabilities</div>
                        <nav className="flex flex-col gap-3 text-sm font-bold text-muted-foreground">
                            <Link href="/tools/traffic-estimator" className="hover:text-primary transition-colors">Traffic Estimator</Link>
                            <Link href="/tools/rewriter" className="hover:text-primary transition-colors">Linguistic Rewriter</Link>
                            <Link href="/analyzer" className="hover:text-primary transition-colors">Readiness Audit</Link>
                            <Link href="/about" className="hover:text-primary transition-colors">Our Protocol</Link>
                        </nav>
                    </div>
                </div>
                <div className="pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">
                        © 2026 AnswerScore Intelligence Unit. All vectors reserved.
                    </div>
                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        <Link href="/privacy" className="hover:text-primary transition-colors">Privacy_Manifesto</Link>
                        <Link href="/terms" className="hover:text-primary transition-colors">Terms_of_Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export function Signature({ name = "AB" }: { name?: string }) {
    return (
        <div className="relative inline-block group">
            <svg viewBox="0 0 200 80" className="w-48 h-20 opacity-90 drop-shadow-[0_0_10px_rgba(var(--primary),0.3)]">
                <text
                    x="10"
                    y="55"
                    className="font-serif italic text-6xl fill-primary select-none group-hover:fill-foreground transition-colors duration-500"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    {name}
                </text>
                <path
                    d="M10 65 Q 100 75 190 55"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/40 group-hover:text-primary transition-all duration-700"
                    strokeDasharray="200"
                    strokeDashoffset="200"
                >
                    <animate attributeName="stroke-dashoffset" from="200" to="0" dur="1.5s" fill="freeze" />
                </path>
            </svg>
            <div className="mt-2 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity">
                Founder & Lead Intelligence Architect
            </div>
        </div>
    );
}

export function BrandManifesto() {
    const containerRef = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="relative py-32 px-6 overflow-hidden bg-background border-y-2 border-primary/10">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

            <motion.div style={{ opacity }} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                {/* Visual Distortion / Background Text */}
                <div className="absolute -top-20 -left-20 text-[20vw] font-black uppercase tracking-tighter opacity-[0.02] select-none pointer-events-none italic leading-none whitespace-nowrap">
                    Intelligence Is Authority
                </div>

                <div className="lg:col-span-12 space-y-12 mb-24">
                    <div className="inline-flex items-center gap-4 text-primary">
                        <div className="h-[2px] w-12 bg-primary" />
                        <span className="text-xs font-black uppercase tracking-[0.5em]">The Brand Manifesto</span>
                    </div>

                    <h2 className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] italic text-balance">
                        Why We Created <span className="text-transparent" style={{ WebkitTextStroke: '2px currentColor' }}>AnswerScore</span>
                    </h2>
                </div>

                <div className="lg:col-span-7 space-y-12">
                    <p className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] text-balance">
                        The era of classical SEO is dead. We are now in the <span className="text-primary italic">retrieval wars</span>.
                    </p>

                    <div className="space-y-8 text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
                        <p>
                            We built AnswerScore because the interface between humans and knowledge has fundamentally shifted. LLMs don't just "rank" websites; they <span className="text-foreground font-black">extract entities</span> and <span className="text-foreground font-black">synthesize authority</span>.
                        </p>
                        <p>
                            Our mission is to give brands the technical optics to see what machines see. To bridge the gap between human-readable content and machine-retrievable authority.
                        </p>
                    </div>

                    <div className="pt-12">
                        <Signature name="AB" />
                    </div>
                </div>

                <div className="lg:col-span-5 relative h-full flex flex-col justify-center">
                    <div className="grid grid-cols-1 gap-4">
                        {[
                            { label: "01 / MISSION", text: "To eliminate brand hallucination in the collective LLM consciousness." },
                            { label: "02 / VISION", text: "A world where entity authority is the only currency that matters." },
                            { label: "03 / PROTOCOL", text: "Linguistic precision coupled with deep semantic architectural auditing." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="p-8 border-2 border-primary/20 bg-muted/5 hover:bg-primary/5 hover:border-primary transition-all duration-500 group"
                            >
                                <div className="text-[10px] font-black text-primary tracking-widest mb-4">{item.label}</div>
                                <div className="text-lg font-bold group-hover:text-foreground transition-colors">{item.text}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Kinetic Type Stream */}
            <div className="absolute -bottom-10 left-0 w-full overflow-hidden opacity-5 pointer-events-none select-none">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="flex gap-12 whitespace-nowrap text-8xl font-black uppercase italic"
                >
                    {Array(10).fill("Acknowledge . Verify . Dominate .").map((t, i) => (
                        <span key={i + "stream"}>{t}</span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
