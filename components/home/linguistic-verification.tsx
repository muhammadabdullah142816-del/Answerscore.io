"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Brain, FileText, CheckCircle2, AlertTriangle, Sparkles, RefreshCcw, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function LinguisticVerification() {
    const [input, setInput] = useState("");
    const [isAssessing, setIsAssessing] = useState(false);
    const [report, setReport] = useState<any>(null);

    const runVerification = () => {
        if (!input) return;
        setIsAssessing(true);

        setTimeout(() => {
            setReport({
                confidence: 94,
                entityScore: 88,
                vectorMatch: 91,
                suggestions: [
                    "Replace 'good service' with 'high-reliability delivery framework' for entity clarity.",
                    "Link 'AI model' explicitly to 'LLM Neural Architecture' schema.",
                    "Inject hard-fact citation for 'market dominance' claim."
                ]
            });
            setIsAssessing(false);
        }, 2000);
    };

    return (
        <section className="py-24 px-4 bg-muted/5 border-y-2 border-foreground/5 relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto space-y-16">

                <div className="text-center space-y-6 max-w-3xl mx-auto">
                    <Badge variant="outline" className="px-6 py-2 text-[10px] bg-primary/5 text-primary border-primary/30 uppercase tracking-[0.4em] font-black rounded-none">
                        MODULE_0xAC // LINGUISTIC_VERIFIER
                    </Badge>
                    <h2 className="text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">
                        Machine-First<br />
                        <span className="text-primary italic">Verification</span>
                    </h2>
                    <p className="text-xl text-muted-foreground font-bold tracking-tight italic">
                        Real-time audit for "Machine Confidence." Optimize your content for <span className="text-foreground">Retrieval Ingestion</span>.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-foreground/10 bg-background shadow-[20px_20px_0px_rgba(var(--primary),0.05)]">

                    {/* Input Area */}
                    <div className="p-10 border-r-2 border-foreground/10 flex flex-col space-y-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-primary" />
                                <span className="text-xs font-black uppercase tracking-widest italic opacity-50">Content Source Feed</span>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setInput("")}
                                className="text-[10px] font-black uppercase tracking-widest opacity-30 hover:opacity-100"
                            >
                                Clear_Stream
                            </Button>
                        </div>

                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Paste your brand copy, blog post, or technical documentation here..."
                            className="flex-1 min-h-[400px] bg-transparent border-2 border-foreground/5 p-8 focus:border-primary outline-none resize-none font-bold text-lg leading-relaxed italic placeholder:opacity-20"
                        />

                        <Button
                            onClick={runVerification}
                            disabled={!input || isAssessing}
                            className="h-16 bg-primary hover:bg-foreground text-background font-black uppercase tracking-[0.2em] rounded-none group"
                        >
                            {isAssessing ? (
                                <RefreshCcw className="h-5 w-5 animate-spin" />
                            ) : (
                                <div className="flex items-center gap-3">
                                    ASSESS_INGESTIBILITY
                                    <Cpu className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                                </div>
                            )}
                        </Button>
                    </div>

                    {/* Output / Audit Area */}
                    <div className="p-10 bg-muted/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 text-[12rem] font-black italic opacity-[0.02] select-none pointer-events-none">
                            AUDIT
                        </div>

                        <div className="relative z-10 h-full flex flex-col space-y-12">
                            <div className="flex items-center gap-3">
                                <ArrowRightLeft className="h-5 w-5 text-primary" />
                                <span className="text-xs font-black uppercase tracking-widest italic opacity-50">Machine_Confidence_Report</span>
                            </div>

                            <AnimatePresence mode="wait">
                                {!report && !isAssessing ? (
                                    <motion.div
                                        key="idle"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex-1 flex flex-col items-center justify-center text-center space-y-6 opacity-20"
                                    >
                                        <Brain className="h-20 w-20" />
                                        <div className="text-sm font-black uppercase tracking-widest">Awaiting Neural Assessment</div>
                                    </motion.div>
                                ) : isAssessing ? (
                                    <motion.div
                                        key="scanning"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex-1 flex flex-col items-center justify-center space-y-8"
                                    >
                                        <div className="relative">
                                            <div className="h-24 w-24 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                            <div className="absolute inset-0 flex items-center justify-center border-2 border-primary/20 rounded-full" />
                                        </div>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-primary animate-pulse">Running Entity Resolution...</div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="results"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex-1 space-y-12"
                                    >
                                        {/* Scores Grid */}
                                        <div className="grid grid-cols-3 gap-4">
                                            {[
                                                { label: "Confidence", val: report.confidence, icon: <CheckCircle2 className="h-3 w-3" /> },
                                                { label: "Entity Density", val: report.entityScore, icon: <Sparkles className="h-3 w-3" /> },
                                                { label: "Vector Match", val: report.vectorMatch, icon: <TargetIcon className="h-3 w-3" /> }
                                            ].map((s, i) => (
                                                <div key={i} className="p-4 border-2 border-foreground/10 bg-background flex flex-col gap-2">
                                                    <div className="flex items-center gap-2 text-[8px] font-black text-muted-foreground uppercase">
                                                        {s.icon} {s.label}
                                                    </div>
                                                    <div className="text-2xl font-black italic text-primary">{s.val}%</div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Optimization Suggestions */}
                                        <div className="space-y-6">
                                            <div className="text-xs font-black uppercase tracking-widest italic opacity-50">Linguistic_Optimization_Protocol</div>
                                            <div className="space-y-4">
                                                {report.suggestions.map((s: string, i: number) => (
                                                    <div key={i} className="p-6 border-l-4 border-primary bg-background shadow-sm hover:translate-x-1 transition-transform cursor-pointer group">
                                                        <div className="flex items-start gap-4">
                                                            <div className="text-xs font-black text-primary italic opacity-30 mt-1">0{i + 1}</div>
                                                            <p className="font-bold italic text-lg leading-tight text-foreground/80 group-hover:text-foreground">
                                                                {s}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-8 border-t border-foreground/10 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <Badge className="bg-success/10 text-success border-none text-[8px] font-black uppercase tracking-widest px-3 py-1">
                                                    PASSED_VERIFICATION
                                                </Badge>
                                                <span className="text-[10px] font-black opacity-30 uppercase">Timestamp: 0x8872</span>
                                            </div>
                                            <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-primary transition-all">
                                                EXPORT_SCHEMA_MARKUP
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

function TargetIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
        </svg>
    )
}
