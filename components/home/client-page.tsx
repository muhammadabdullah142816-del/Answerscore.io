"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import dynamic from "next/dynamic";
import {
    HeroSection,
    TrustBar,
    ScanningAnimation,
    ResultsDashboard,
    ToolsShowcase,
    UseCasesShowcase,
    ScrollProgress,
    Footer,
    AdSlot,
    CursorFollower,
    SCAN_LOGS,
    mockAuditResult
} from "@/components/home/ui-sections";
import { Badge } from "@/components/ui/badge";
import { Zap, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

// Hero section components are now purely UI-driven


export function ClientPage({ latestPost }: { latestPost: any }) {
    const [auditState, setAuditState] = useState<"idle" | "scanning" | "complete">("idle");
    const [brandName, setBrandName] = useState("");
    const [activeLogs, setActiveLogs] = useState<string[]>([]);
    const { data: session } = useSession();

    // Handle LocalStorage Persistence
    useEffect(() => {
        const saved = localStorage.getItem("last_audit");
        if (saved) {
            const { brand, state, result } = JSON.parse(saved);
            if (state === "complete") {
                setBrandName(brand);
                setRealAuditResult(result);
                setAuditState("complete");
            }
        }
    }, []);

    const [realAuditResult, setRealAuditResult] = useState<any>(null);

    const handleAudit = async (query: string) => {
        setBrandName(query);
        setAuditState("scanning");
        setActiveLogs([]);

        // Real-time log simulation for UX
        const interval = setInterval(() => {
            if (activeLogs.length < SCAN_LOGS.length) {
                setActiveLogs((prev) => [...prev, SCAN_LOGS[prev.length]]);
            }
        }, 800);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
            const response = await fetch(`${apiUrl}/api/v1/audit`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content_markdown: query })
            });

            if (!response.ok) throw new Error("Audit failed");
            const data = await response.json();

            // Map Backend -> Frontend UI
            const uiResult = {
                geoScore: data.score.final_score,
                citations: [
                    { engine: "ChatGPT", cited: data.investigation.direct_mention, mentions: data.investigation.direct_mention ? 12 : 0 },
                    { engine: "Gemini", cited: data.investigation.direct_mention, mentions: data.investigation.direct_mention ? 8 : 0 },
                    { engine: "Perplexity", cited: data.investigation.link_citation, mentions: 0 },
                    { engine: "Claude", cited: data.investigation.direct_mention, mentions: data.investigation.direct_mention ? 5 : 0 },
                ],
                recommendations: [
                    data.score.next_step,
                    ...data.technical.action_list
                ],
            };

            setRealAuditResult(uiResult);
            clearInterval(interval);
            setAuditState("complete");
            localStorage.setItem("last_audit", JSON.stringify({ brand: query, state: "complete", result: uiResult }));
        } catch (error) {
            console.error("Backend error:", error);
            setAuditState("idle");
            clearInterval(interval);
        }
    };

    return (
        <>
            <ScrollProgress />
            <CursorFollower />
            <HeroSection
                onAudit={handleAudit}
                isScanning={auditState === "scanning"}
                latestPost={latestPost}
            />

            <TrustBar />

            <ToolsShowcase />

            {auditState === "scanning" && (
                <section className="py-16 px-4">
                    <div className="max-w-4xl mx-auto">
                        <ScanningAnimation logs={activeLogs} />
                    </div>
                </section>
            )}

            {auditState === "complete" && (
                <>
                    <ResultsDashboard result={realAuditResult || mockAuditResult} brandName={brandName} />
                    <div className="max-w-6xl mx-auto px-4 py-12">
                        <AdSlot type="leaderboard" className="opacity-40" />
                    </div>
                </>
            )}

            <UseCasesShowcase />

            <div className="py-16 px-4 bg-muted/30">
                <div className="max-w-4xl mx-auto">
                    <AdSlot type="in-feed" className="opacity-30" />
                </div>
            </div>

            <div className="py-8 px-4">
                <AdSlot type="leaderboard" className="flex justify-center" />
            </div>

            <section className="py-24 px-4 border-t border-border/20">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Strategic Intelligence</Badge>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 italic">Competitor Capture</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            See how you stack up against the competition in AI vector space and latent brand indexing.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <Link href="/compare/profound" className="group p-8 rounded-[3rem] bg-muted/30 border border-border/50 hover:border-primary/50 transition-all relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Zap className="h-32 w-32" /></div>
                            <h3 className="text-3xl font-black mb-4 italic uppercase">vs Profound.ai</h3>
                            <p className="text-muted-foreground mb-8">Technical audit of citation density and RAG retrieval reliability compared to legacy enterprise GEO solutions.</p>
                            <div className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
                                Run Comparison <ArrowRight className="h-4 w-4" />
                            </div>
                        </Link>
                        <Link href="/compare/otterly" className="group p-8 rounded-[3rem] bg-muted/30 border border-border/50 hover:border-primary/50 transition-all relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Sparkles className="h-32 w-32" /></div>
                            <h3 className="text-3xl font-black mb-4 italic uppercase">vs Otterly AI</h3>
                            <p className="text-muted-foreground mb-8">Benchmark your site's machine-readability and entity clarity against standard automated GEO services.</p>
                            <div className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
                                Run Comparison <ArrowRight className="h-4 w-4" />
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
