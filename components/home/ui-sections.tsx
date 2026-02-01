"use client";

import { motion, useInView, AnimatePresence, useSpring, useMotionValue, useScroll, useTransform } from "framer-motion";
import { Search, Check, X, Sparkles, Zap, Crown, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { UserMenu } from "@/components/auth/user-menu";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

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

    // Parallax logic
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const rotate = useTransform(scrollY, [0, 500], [0, 45]);

    return (
        <motion.section
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden"
        >
            {/* Parallax Background Elements */}
            <motion.div
                style={{ y: y1, rotate }}
                className="absolute top-20 right-[10%] w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"
            />
            <motion.div
                style={{ y: y2 }}
                className="absolute bottom-40 left-[5%] w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"
            />

            <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <motion.div
                    variants={fadeInUp}
                    className="md:col-span-8 glass p-8 md:p-12 rounded-[2.5rem] border border-white/20 backdrop-blur-[12px] shadow-2xl relative overflow-hidden group z-20"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-xs bg-primary/20 text-primary border-primary/20 backdrop-blur-md uppercase tracking-widest font-bold">
                        AI Visibility Intelligence 2.0
                    </Badge>
                    <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 italic leading-[0.9]">
                        AI Citation & <span className="text-primary">Visibility</span> Tracking
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-medium text-balance mb-12">
                        Audit your brand's semantic density and competitive citation gaps across ChatGPT, Gemini, and Claude. Get structured technical roadmaps for Generative Engine Optimization.
                    </p>
                    <div className="w-full relative">
                        <div className="relative flex flex-col md:flex-row items-center gap-3 p-3 rounded-2xl bg-white/10 border border-white/10 shadow-lg">
                            <div className="flex-1 flex items-center gap-3 pl-4 w-full">
                                <Search className="h-6 w-6 text-primary" />
                                <Input
                                    type="text"
                                    placeholder="Enter your brand or website..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className="border-0 bg-transparent text-xl h-14 placeholder:text-muted-foreground/40 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                                    onKeyDown={(e) => e.key === "Enter" && query && onAudit(query)}
                                />
                            </div>
                            <Button
                                size="lg"
                                className="w-full md:w-auto h-14 px-10 text-lg font-bold rounded-xl bg-primary text-white hover:bg-primary/90 shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all duration-300"
                                onClick={() => query && onAudit(query)}
                                disabled={isScanning || !query}
                            >
                                {isScanning ? "Scanning..." : "Audit Visibility"}
                            </Button>
                        </div>
                    </div>
                </motion.div>

                {/* Scroll Down Indicator */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40 hover:text-primary transition-colors group cursor-pointer"
                >
                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] group-hover:tracking-[0.4em] transition-all">Scroll</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 h-8 rounded-full bg-gradient-to-b from-primary/50 to-transparent group-hover:from-primary transition-all"
                    />
                </motion.button>

                <div className="md:col-span-4 flex flex-col gap-6 h-full">
                    <motion.div variants={fadeInUp} className="flex-1 glass p-6 rounded-[2rem] border border-white/10 backdrop-blur-[20px] flex flex-col justify-between group">
                        <div className="flex items-center justify-between mb-2">
                            <div className="p-2 rounded-lg bg-primary/20 text-primary"><Zap className="h-5 w-5" /></div>
                            <Badge className="bg-success/10 text-success border-success/20">LIVE</Badge>
                        </div>
                        <div>
                            <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-1">Daily Pulse</div>
                            <div className="text-2xl font-black">+15%</div>
                            <div className="text-xs text-muted-foreground">Reddit Citation Authority (24h)</div>
                        </div>
                    </motion.div>
                    <motion.div variants={fadeInUp} className="flex-1 glass p-6 rounded-[2rem] border border-primary/20 backdrop-blur-[20px] bg-primary/5 group">
                        <div className="p-2 w-fit rounded-lg bg-destructive/20 text-destructive mb-4"><AlertCircle className="h-5 w-5" /></div>
                        <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-1">Accuracy Alert</div>
                        <div className="text-xl font-bold">12.4%</div>
                        <div className="text-xs text-muted-foreground">Average Hallucination Rate in SaaS</div>
                    </motion.div>
                    <motion.div variants={fadeInUp} className="flex-1 glass p-6 rounded-[2rem] border border-white/10 backdrop-blur-[20px] hover:bg-primary/10 transition-colors group cursor-pointer relative overflow-hidden">
                        {latestPost ? (
                            <Link href={`/blog/${latestPost.slug}`} className="h-full flex flex-col justify-between relative z-10">
                                {latestPost.cover && (
                                    <div className="absolute inset-x-0 -top-6 h-24 z-0">
                                        <img src={latestPost.cover} alt={`${latestPost.title} cover`} className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                                    </div>
                                )}
                                <div className="relative z-10 space-y-2">
                                    <div className="p-2 w-fit rounded-lg bg-primary/20 text-primary">
                                        <Sparkles className="h-5 w-5" />
                                    </div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-primary">Daily Visibility Index</div>
                                    <h3 className="text-sm font-bold leading-tight line-clamp-2">{latestPost.title}</h3>
                                </div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-4 group-hover:text-primary flex items-center gap-1">
                                    Read Analysis <ArrowRight className="h-3 w-3" />
                                </div>
                            </Link>
                        ) : (
                            <Link href="/leaderboard" className="h-full flex flex-col justify-between">
                                <div className="p-2 w-fit rounded-lg bg-yellow-500/20 text-yellow-500"><Crown className="h-5 w-5" /></div>
                                <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground">TOP VISIBLE BRANDS <ArrowRight className="inline h-3 w-3" /></div>
                            </Link>
                        )}
                    </motion.div>
                </div>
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

export function AdSlot({ type, className = "" }: { type: 'leaderboard' | 'sidebar' | 'in-feed' | 'sticky'; className?: string }) {
    const heights = {
        leaderboard: "h-[90px] md:h-[120px]",
        sidebar: "h-[300px] md:h-[600px]",
        "in-feed": "h-[250px]",
        sticky: "h-[90px]"
    };

    return (
        <div className={`w-full ${heights[type]} bg-muted/20 border border-dashed border-border/50 rounded-2xl flex flex-col items-center justify-center text-[10px] uppercase font-bold text-muted-foreground/30 relative overflow-hidden group ${className}`}>
            <div className="absolute top-2 right-4 flex items-center gap-1 opacity-50">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                Managed by Google Ads
            </div>
            <div className="p-4 text-center">
                <div className="mb-1">AD SLOT</div>
                <div className="text-[8px] opacity-40">{type.toUpperCase()} PLACEMENT</div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-primary/5 to-transparent group-hover:via-primary/20 transition-all duration-700" />
        </div>
    );
}


export function ToolsShowcase() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const tools = [
        {
            title: "LLM Traffic Estimator",
            description: "Quantify traffic loss to AI search and estimate revenue at risk.",
            link: "/tools/traffic-estimator",
            icon: <Zap className="h-6 w-6" />,
            color: "bg-destructive/10 text-destructive",
            features: ["Revenue-at-risk modeling", "Query-level impact analysis", "Market share projection"]
        },
        {
            title: "AI Readiness Analyzer",
            description: "Deep audit of technical schema and content density for LLM ingestion.",
            link: "/analyzer",
            icon: <Sparkles className="h-6 w-6" />,
            color: "bg-primary/10 text-primary",
            features: ["Semantic density mapping", "Schema validity checks", "Entity authority scores"]
        },
        {
            title: "Asset Signature Generator",
            description: "Create AI-optimized professional assets with verified visibility badges.",
            link: "/tools",
            icon: <Crown className="h-6 w-6" />,
            color: "bg-yellow-500/10 text-yellow-500",
            features: ["Machine-readable signatures", "Verified AI Trust badges", "Entity-linked profiles"]
        }
    ];

    return (
        <section id="tools" ref={ref} className="py-24 px-4 bg-background relative overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={fadeInUp}
                    className="text-center mb-16"
                >
                    <Badge variant="outline" className="mb-4 border-primary/30 text-primary uppercase tracking-widest">Technical Toolkit</Badge>
                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 italic">Precision <span className="text-primary">GEO Tools</span></h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        State-of-the-art instruments designed to measure, analyze, and optimize your brand's presence in the era of generative search.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {tools.map((tool, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="group p-8 rounded-[2.5rem] border border-border/50 glass hover:border-primary/50 transition-all flex flex-col h-full bg-muted/5 translate-y-0 hover:-translate-y-2"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${tool.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                {tool.icon}
                            </div>
                            <h3 className="text-2xl font-black mb-3 italic uppercase tracking-tight">{tool.title}</h3>
                            <p className="text-muted-foreground text-sm mb-6 flex-grow">{tool.description}</p>

                            <ul className="space-y-2 mb-8">
                                {tool.features.map((feat, j) => (
                                    <li key={j} className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60 flex items-center gap-2">
                                        <div className="h-1 w-1 bg-primary rounded-full" />
                                        {feat}
                                    </li>
                                ))}
                            </ul>

                            <Button asChild variant="ghost" className="w-full justify-between group/btn hover:bg-primary/10">
                                <Link href={tool.link}>
                                    Run Tool <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                            </Button>
                        </motion.div>
                    ))}
                </motion.div>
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
        <footer className="py-12 px-4 border-t border-border/50">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2 font-black text-xl italic uppercase tracking-tighter"><Sparkles className="text-primary" /> AnswerScore.io</div>
                <div className="flex gap-8 text-sm opacity-50">
                    <Link href="/about">About</Link>
                    <Link href="/blog">Blog</Link>
                    <Link href="/tools">Tools</Link>
                </div>
                <div className="text-xs opacity-30">© 2026 AnswerScore.io</div>
            </div>
        </footer>
    );
}
