"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Network, Globe, Database, Share2, ShieldCheck, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function CitationWeb() {
    const [nodes, setNodes] = useState<any[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const generatedNodes = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10,
            size: Math.random() * 4 + 2,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
            // Pre-calculate random values for lines connected from this node
            lineData: Array.from({ length: 3 }).map(() => ({
                duration: Math.random() * 5 + 5,
                delay: Math.random() * 5
            })),
            type: i === 0 ? "BRAND" : i < 5 ? "ENTITY" : "SOURCE"
        }));
        setNodes(generatedNodes);
    }, []);

    return (
        <section className="py-32 px-4 bg-background relative overflow-hidden">
            {/* Background Grid Accent */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                    {/* Left: Text Content */}
                    <div className="lg:col-span-5 space-y-12">
                        <div className="space-y-6">
                            <Badge variant="outline" className="px-6 py-2 text-[10px] bg-primary/5 text-primary border-primary/30 uppercase tracking-[0.4em] font-black rounded-none">
                                MODULE_0xEF // CITATION_WEB_DENSITY
                            </Badge>
                            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] italic">
                                Tactical<br />
                                <span className="text-primary">Entity Graph</span>
                            </h2>
                            <p className="text-xl md:text-2xl text-muted-foreground font-bold tracking-tight italic border-l-4 border-primary pl-8 max-w-lg">
                                Mapping your brand's <span className="text-foreground">Linguistic Gravity</span> across the training sets of GPT-4, Gemini, and Claude.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: "Graph Density", val: "0.84", icon: <Network className="h-4 w-4" /> },
                                { label: "Edge Integrity", val: "High", icon: <ShieldCheck className="h-4 w-4" /> },
                                { label: "Entity Reach", val: "1.2M", icon: <Globe className="h-4 w-4" /> },
                                { label: "Source Trust", val: "S-Tier", icon: <Database className="h-4 w-4" /> }
                            ].map((stat, i) => (
                                <div key={i} className="p-6 border-2 border-foreground/10 bg-muted/5 group hover:border-primary/50 transition-all">
                                    <div className="flex items-center gap-3 text-[10px] font-black uppercase text-muted-foreground mb-4">
                                        {stat.icon}
                                        {stat.label}
                                    </div>
                                    <div className="text-3xl font-black italic tracking-tighter uppercase text-primary">
                                        {stat.val}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8">
                            <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-muted-foreground italic">
                                <Zap className="h-4 w-4 text-primary animate-pulse" />
                                Monitoring active retrieval connections...
                            </div>
                        </div>
                    </div>

                    {/* Right: Visualization */}
                    <div className="lg:col-span-7 h-[600px] border-2 border-foreground/10 bg-muted/5 relative group perspective-1000">
                        <div className="absolute inset-0 flex items-center justify-center p-12 overflow-hidden">

                            {/* SVG Web */}
                            <svg className="w-full h-full opacity-40">
                                {nodes.map((node, i) => (
                                    nodes.slice(i + 1, i + 4).map((target, j) => (
                                        <motion.line
                                            key={`${node.id}-${target.id}`}
                                            x1={`${node.x}%`}
                                            y1={`${node.y}%`}
                                            x2={`${target.x}%`}
                                            y2={`${target.y}%`}
                                            stroke="var(--primary)"
                                            strokeWidth="0.5"
                                            initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.2, 0] }}
                                            transition={{
                                                duration: node.lineData[j]?.duration || 5,
                                                repeat: Infinity,
                                                ease: "linear",
                                                delay: node.lineData[j]?.delay || 0
                                            }}
                                        />
                                    ))
                                ))}
                            </svg>

                            {/* Nodes */}
                            {nodes.map((node) => (
                                <motion.div
                                    key={node.id}
                                    className={`absolute rounded-full flex items-center justify-center ${node.type === "BRAND" ? "bg-primary w-12 h-12 z-20 shadow-[0_0_20px_rgba(var(--primary),0.5)]" :
                                        node.type === "ENTITY" ? "bg-foreground w-4 h-4 z-10" :
                                            "bg-muted-foreground/30 w-2 h-2 z-0"
                                        }`}
                                    style={{
                                        left: `${node.x}%`,
                                        top: `${node.y}%`
                                    }}
                                    animate={{
                                        scale: node.type === "BRAND" ? [1, 1.1, 1] : [1, 1.2, 1],
                                        opacity: node.type === "SOURCE" ? [0.3, 0.6, 0.3] : 1
                                    }}
                                    transition={{
                                        duration: node.duration,
                                        delay: node.delay,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    {node.type === "BRAND" && <Share2 className="h-6 w-6 text-background" />}
                                    {node.type === "ENTITY" && <div className="absolute top-6 whitespace-nowrap text-[8px] font-black uppercase tracking-widest opacity-30 select-none">Entity_ID</div>}
                                </motion.div>
                            ))}

                            {/* Radar Ping Overlay */}
                            <motion.div
                                className="absolute top-1/2 left-1/2 w-full h-full border-2 border-primary/10 rounded-full -translate-x-1/2 -translate-y-1/2"
                                animate={{ scale: [0, 2], opacity: [0.5, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
                            />
                        </div>

                        {/* Visual Indicators */}
                        <div className="absolute bottom-0 left-0 p-8 flex items-center gap-8">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Discovery_Node</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-foreground" />
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Citation_Bridge</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
