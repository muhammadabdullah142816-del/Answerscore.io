"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Zap, Cpu, Terminal, ShieldCheck, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const UPDATES = [
    { id: 1, model: "GPT-4o", type: "INDEX_SYNC", status: "SUCCESS", message: "New semantic cluster detected in SaaS/B2B category.", sid: "0xA3F2" },
    { id: 2, model: "Gemini 1.5", type: "RAG_UPDATE", status: "ACTIVE", message: "Updating entity graph for 12.4M nodes.", sid: "0xBC91" },
    { id: 3, model: "Claude 3.5", type: "BEYOND_WEB", status: "MONITORING", message: "New ingestion pattern for technical MDX detected.", sid: "0x7D22" },
    { id: 4, model: "Perplexity", type: "CITATION_MAP", status: "SUCCESS", message: "Refining citation authority for generative search results.", sid: "0xE105" },
    { id: 5, model: "AnswerScore", type: "GEO_VERSION", status: "v4.22", message: "Deploying new Vector Similarity calculating engine.", sid: "0x44B1" }
];

export function ModelPulse() {
    const [events, setEvents] = useState(UPDATES);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const rawTemplate = UPDATES[Math.floor(Math.random() * UPDATES.length)];
            const newEvent = {
                ...rawTemplate,
                id: Date.now(),
                sid: `0x${Math.floor(Math.random() * 0xFFFF).toString(16).toUpperCase()}`,
                timestamp: new Date().toLocaleTimeString()
            };
            setEvents(prev => [newEvent, ...prev.slice(0, 10)]);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-24 px-4 bg-background relative overflow-hidden font-mono">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
                    <div className="space-y-4">
                        <Badge variant="outline" className="px-6 py-2 text-[10px] bg-primary/5 text-primary border-primary/30 uppercase tracking-[0.4em] font-black rounded-none">
                            MODULE_0xLP // MODEL_PULSE_STREAM
                        </Badge>
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">
                            Intelligence<br />
                            <span className="text-primary italic">Pulse Feed</span>
                        </h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="p-6 border-2 border-foreground/10 bg-muted/5 flex items-center gap-4">
                            <div className="h-4 w-4 bg-success animate-pulse rounded-full" />
                            <div className="text-sm font-black uppercase italic">Node_Sync: Active</div>
                        </div>
                        <div className="p-6 border-2 border-foreground/10 bg-muted/5 flex items-center gap-4">
                            <Zap className="h-4 w-4 text-primary" />
                            <div className="text-sm font-black uppercase italic">Latency: 12ms</div>
                        </div>
                    </div>
                </div>

                <div className="border-2 border-foreground/10 bg-muted/5 p-4 md:p-12 relative">
                    <div className="absolute top-0 right-0 p-8 text-[12rem] font-black opacity-[0.02] pointer-events-none select-none uppercase italic">
                        Live_Logs
                    </div>

                    <div className="relative z-10 space-y-4 max-h-[500px] overflow-y-auto pr-4 scrollbar-hide" ref={scrollRef}>
                        <AnimatePresence mode="popLayout">
                            {events.map((event) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, x: -20, height: 0 }}
                                    animate={{ opacity: 1, x: 0, height: "auto" }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="p-6 bg-background border-2 border-foreground/5 hover:border-primary/30 transition-all group flex flex-col md:flex-row md:items-center gap-6"
                                >
                                    <div className="flex items-center gap-6 shrink-0">
                                        <div className="w-12 h-12 flex items-center justify-center border-2 border-primary/20 bg-primary/5 text-primary">
                                            <Terminal className="h-5 w-5" />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="text-[10px] font-black text-primary uppercase">{event.model}</div>
                                            <div className="text-[9px] font-bold text-muted-foreground uppercase opacity-50">{event.type}</div>
                                        </div>
                                    </div>

                                    <div className="flex-1 font-bold text-sm tracking-tight text-foreground/80 group-hover:text-foreground transition-colors overflow-hidden truncate italic">
                                        {event.message}
                                    </div>

                                    <div className="flex items-center gap-4 shrink-0">
                                        <div className="flex items-center gap-2">
                                            <div className={`h-1.5 w-1.5 rounded-full ${event.status === 'SUCCESS' ? 'bg-success' : 'bg-primary'} animate-pulse`} />
                                            <span className="text-[8px] font-black uppercase tracking-widest">{event.status}</span>
                                        </div>
                                        <div className="text-[8px] font-black text-muted-foreground opacity-30">
                                            [SID: {event.sid}]
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] opacity-30 italic">
                    <div className="flex items-center gap-2">
                        <Activity className="h-3 w-3" />
                        Crawling LLM Indexes...
                    </div>
                    <div className="flex items-center gap-2">
                        <Cpu className="h-3 w-3" />
                        Entity Resolution in progress...
                    </div>
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-3 w-3" />
                        Integrity Verified by v4.22
                    </div>
                </div>
            </div>
        </section>
    );
}
