"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Check, X, Sparkles, Zap, Crown, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { UserMenu } from "@/components/auth/user-menu";
import { useSession } from "next-auth/react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// Mock data for the audit result
const mockAuditResult = {
  geoScore: 73,
  citations: [
    { engine: "ChatGPT", cited: true, mentions: 12 },
    { engine: "Gemini", cited: true, mentions: 8 },
    { engine: "Perplexity", cited: false, mentions: 0 },
    { engine: "Claude", cited: true, mentions: 5 },
  ],
  recommendations: [
    "Optimize your FAQ schema markup for AI crawlers",
    "Increase brand mentions in authoritative sources",
    "Add structured data to your product pages",
    "Create comprehensive comparison content",
    "Build topical authority in your niche",
  ],
};

// Hero Section Component
function HeroSection({ onAudit, isScanning }: { onAudit: (query: string) => void; isScanning: boolean }) {
  const [query, setQuery] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 py-20 text-center"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <motion.div variants={fadeInUp} className="mb-4">
        <Badge variant="secondary" className="px-4 py-1.5 text-sm bg-primary/10 text-primary border-primary/20">
          AI Visibility Intelligence
        </Badge>
      </motion.div>

      <motion.h1
        variants={fadeInUp}
        className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance max-w-4xl"
      >
        Are You{" "}
        <span className="text-primary">Invisible</span>{" "}
        to AI?
      </motion.h1>

      <motion.p
        variants={fadeInUp}
        className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 text-balance"
      >
        Discover if AI engines like ChatGPT, Gemini, and Claude are citing your brand.
        Get your GEO Score and actionable insights to dominate AI search.
      </motion.p>

      <motion.div
        variants={fadeInUp}
        className="w-full max-w-xl relative"
      >
        <div className="relative flex items-center gap-2 p-2 rounded-2xl bg-card border border-border glass">
          <div className="flex-1 flex items-center gap-3 pl-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Enter your brand or website..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-0 bg-transparent text-lg placeholder:text-muted-foreground/60 focus-visible:ring-0 focus-visible:ring-offset-0"
              onKeyDown={(e) => e.key === "Enter" && query && onAudit(query)}
            />
          </div>
          <Button
            size="lg"
            className="px-6 py-6 text-base font-semibold rounded-xl pulse-glow bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => query && onAudit(query)}
            disabled={isScanning || !query}
          >
            {isScanning ? "Scanning..." : "Audit Visibility"}
          </Button>
        </div>
      </motion.div>
    </motion.section>
  );
}

// Trust Bar Component
function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const logos = [
    { name: "Gemini", icon: "G" },
    { name: "Perplexity", icon: "P" },
    { name: "ChatGPT", icon: "GPT" },
    { name: "Claude", icon: "C" },
  ];

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className="py-12 px-4 border-y border-border/50"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-muted-foreground/60 text-sm uppercase tracking-wider mb-8">
          Tracking Citations Across
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-muted/30 flex items-center justify-center font-mono text-sm">
                {logo.icon}
              </div>
              <span className="font-medium">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

// Scanning Animation Component
function ScanningAnimation() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center justify-center py-20"
    >
      <div className="relative w-32 h-32 mb-8">
        {/* Radar circles */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
        <div className="absolute inset-4 rounded-full border-2 border-primary/30" />
        <div className="absolute inset-8 rounded-full border-2 border-primary/40" />
        <div className="absolute inset-12 rounded-full bg-primary/20" />

        {/* Scanning line */}
        <div className="absolute inset-0 radar-scan">
          <div className="absolute top-1/2 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-primary to-transparent origin-left -translate-y-1/2" />
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-2">Scanning AI Engines...</h3>
      <p className="text-muted-foreground">Analyzing citations across ChatGPT, Gemini, Perplexity, and Claude</p>
    </motion.div>
  );
}

// GEO Score Gauge Component
function GeoScoreGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 border border-border/50 flex flex-col items-center"
    >
      <h3 className="text-sm font-medium text-muted-foreground mb-4">GEO Score</h3>
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted/30"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-3xl font-bold text-foreground"
          >
            {score}
          </motion.span>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        {score >= 70 ? "Good visibility" : score >= 40 ? "Moderate visibility" : "Low visibility"}
      </p>
    </motion.div>
  );
}

// Citation Card Component
function CitationCard({ citations }: { citations: typeof mockAuditResult.citations }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass rounded-2xl p-6 border border-border/50"
    >
      <h3 className="text-sm font-medium text-muted-foreground mb-4">AI Engine Citations</h3>
      <div className="space-y-3">
        {citations.map((citation, index) => (
          <motion.div
            key={citation.engine}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="flex items-center justify-between py-2 border-b border-border/30 last:border-0"
          >
            <div className="flex items-center gap-3">
              {citation.cited ? (
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-success" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center">
                  <X className="w-4 h-4 text-destructive" />
                </div>
              )}
              <span className="font-medium">{citation.engine}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {citation.cited ? `${citation.mentions} mentions` : "Missing"}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// Typewriter Effect Hook
function useTypewriter(text: string, speed: number = 30, startDelay: number = 0) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText("");
    setIsComplete(false);

    const startTimeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          index++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(startTimeout);
  }, [text, speed, startDelay]);

  return { displayText, isComplete };
}

// AI Improvement Plan Component
function AIImprovementPlan({ recommendations }: { recommendations: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { displayText, isComplete } = useTypewriter(
    recommendations[currentIndex] || "",
    25,
    500
  );

  useEffect(() => {
    if (isComplete && currentIndex < recommendations.length - 1) {
      const timeout = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [isComplete, currentIndex, recommendations.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass rounded-2xl p-6 border border-border/50 col-span-full lg:col-span-2"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary" />
        <h3 className="text-sm font-medium text-muted-foreground">AI Improvement Plan</h3>
      </div>
      <div className="space-y-3 min-h-[200px]">
        {recommendations.slice(0, currentIndex + 1).map((rec, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-3 text-sm"
          >
            <span className="text-primary font-mono">{index + 1}.</span>
            <span className={index === currentIndex ? "text-foreground" : "text-muted-foreground"}>
              {index === currentIndex ? displayText : rec}
              {index === currentIndex && !isComplete && (
                <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
              )}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// Ad Slot Component
function AdSlot({ type, className = "" }: { type: "leaderboard" | "sidebar"; className?: string }) {
  const dimensions = type === "leaderboard" ? "h-[90px]" : "h-[250px] w-[300px]";

  return (
    <div className={`${className}`}>
      <div className={`${dimensions} bg-muted/20 rounded-xl border border-dashed border-border/50 flex items-center justify-center`}>
        <div className="text-center">
          <p className="text-xs text-muted-foreground/50 uppercase tracking-wider">Sponsored</p>
          <p className="text-sm text-muted-foreground/30 mt-1">
            {type === "leaderboard" ? "728 x 90" : "300 x 250"}
          </p>
        </div>
      </div>
    </div>
  );
}

// Results Dashboard Component
function ResultsDashboard({ result, brandName }: { result: typeof mockAuditResult; brandName: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className="py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Results for <span className="text-primary">{brandName}</span>
          </h2>
          <p className="text-muted-foreground">Here is your AI visibility analysis</p>
        </motion.div>

        {/* Ad Slot - Leaderboard */}
        <AdSlot type="leaderboard" className="mb-8 flex justify-center" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GeoScoreGauge score={result.geoScore} />
          <CitationCard citations={result.citations} />

          {/* Sidebar Ad in Results */}
          <div className="hidden lg:flex items-center justify-center">
            <AdSlot type="sidebar" />
          </div>

          <AIImprovementPlan recommendations={result.recommendations} />
        </div>

        {/* Mobile Sidebar Ad */}
        <div className="lg:hidden mt-6 flex justify-center">
          <AdSlot type="sidebar" />
        </div>
      </div>
    </motion.section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">AnswerScore.io</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">About</a>
            <a href="#" className="hover:text-foreground transition-colors">Blog</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </nav>
          <p className="text-sm text-muted-foreground">
            © 2026 AnswerScore.io. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function AnswerScorePage() {
  const [auditState, setAuditState] = useState<"idle" | "scanning" | "complete">("idle");
  const [brandName, setBrandName] = useState("");
  const { data: session } = useSession();

  const handleAudit = (query: string) => {
    setBrandName(query);
    setAuditState("scanning");

    // Simulate scanning delay
    setTimeout(() => {
      setAuditState("complete");
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">AnswerScore.io</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Blog</a>
          </div>
          {session ? <UserMenu /> : <SignInDialog />}
        </div>
      </nav>

      <HeroSection onAudit={handleAudit} isScanning={auditState === "scanning"} />

      <TrustBar />

      {auditState === "scanning" && (
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <ScanningAnimation />
          </div>
        </section>
      )}


      {auditState === "complete" && (
        <ResultsDashboard result={mockAuditResult} brandName={brandName} />
      )}

      {/* Bottom Ad Slot */}
      <div className="py-8 px-4">
        <AdSlot type="leaderboard" className="flex justify-center" />
      </div>

      <Footer />
    </main>
  );
}
