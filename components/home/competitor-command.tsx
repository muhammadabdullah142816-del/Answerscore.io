"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Zap, ShieldAlert, BarChart3, Search, Plus, X, ArrowRight, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function CompetitorCommand() {
    const [competitors, setCompetitors] = useState<string[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isScanning, setIsScanning] = useState(false);
    const [results, setResults] = useState<any>(null);

    const addCompetitor = () => {
        if (inputValue && competitors.length < 3 && !competitors.includes(inputValue)) {
            setCompetitors([...competitors, inputValue]);
            setInputValue("");
        }
    };

    const removeCompetitor = (name: string) => {
        setCompetitors(competitors.filter(c => c !== name));
    };

    const runAnalysis = () => {
        if (competitors.length === 0) return;
        setIsScanning(true);
        // Simulate advanced data processing
        setTimeout(() => {
            setResults({
                score: 72,
                gapPercent: 42,
                competitors: competitors.map(c => ({
                    name: c,
                    visibility: Math.floor(Math.random() * 40) + 50,
                    citations: Math.floor(Math.random() * 1000) + 500
                }))
            });
            setIsScanning(false);
        }, 3000);
    };

    return (
        <section className="py-24 px-4 bg-background relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-1/2 -z-10" />

            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Control Panel */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="space-y-4">
                            <Badge variant="outline" className="px-4 py-1 text-[10px] font-black uppercase tracking-widest border-primary/30 text-primary bg-primary/5">
                                MODULE_0x88 // COMPETITOR_TARGETING
                            </Badge>
                            <h2 className="text-5xl font-black uppercase tracking-tighter italic leading-none">
                                Competitor<br />
                                <span className="text-primary">Command</span>
                            </h2>
                            <p className="text-muted-foreground font-bold text-lg leading-tight italic">
                                Lock onto industry rivals. Monitor citation gaps. Secure your <span className="text-foreground">Linguistic Territory</span>.
                            </p>
                        </div>

                        <div className="p-8 border-2 border-foreground/10 bg-muted/5 relative">
                            <div className="absolute top-0 left-0 w-1 h-8 bg-primary" />
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="text-[10px] font-black uppercase tracking-widest opacity-50">Target Acquisition</div>
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-50" />
                                            <Input
                                                value={inputValue}
                                                onChange={(e) => setInputValue(e.target.value)}
                                                onKeyDown={(e) => e.key === "Enter" && addCompetitor()}
                                                placeholder="Enter Rival Domain..."
                                                className="pl-10 h-12 bg-background border-2 border-foreground/10 rounded-none focus:border-primary transition-all font-bold"
                                            />
                                        </div>
                                        <Button
                                            onClick={addCompetitor}
                                            disabled={competitors.length >= 3 || !inputValue}
                                            className="h-12 w-12 bg-foreground text-background hover:bg-primary rounded-none"
                                        >
                                            <Plus className="h-5 w-5" />
                                        </Button>
                                    </div>
                                    <div className="text-[9px] font-bold text-muted-foreground italic">MAX 3 TARGETS ALLOWED PER SESSION</div>
                                </div>

                                <div className="space-y-3">
                                    <AnimatePresence>
                                        {competitors.map((c) => (
                                            <motion.div
                                                key={c}
                                                initial={{ x: -20, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                exit={{ x: 20, opacity: 0 }}
                                                className="flex items-center justify-between p-4 bg-background border-2 border-primary/20 group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <Target className="h-4 w-4 text-primary animate-pulse" />
                                                    <span className="font-black uppercase tracking-widest text-xs italic">{c}</span>
                                                </div>
                                                <button onClick={() => removeCompetitor(c)} className="opacity-30 hover:opacity-100 transition-opacity">
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>

                                    {competitors.length === 0 && (
                                        <div className="h-16 flex items-center justify-center border-2 border-dashed border-foreground/10 text-[10px] font-black uppercase tracking-widest opacity-30 italic">
                                            No Targets Locked
                                        </div>
                                    )}
                                </div>

                                <Button
                                    onClick={runAnalysis}
                                    disabled={competitors.length === 0 || isScanning}
                                    className="w-full h-14 bg-primary hover:bg-foreground text-background font-black uppercase tracking-[0.2em] rounded-none group"
                                >
                                    {isScanning ? (
                                        <div className="flex items-center gap-2">
                                            <Activity className="h-5 w-5 animate-spin" />
                                            SCANNING_RADAR...
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            INITIATE_LOCKON
                                            <Zap className="h-4 w-4 group-hover:scale-125 transition-transform" />
                                        </div>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Visualization Area */}
                    <div className="lg:col-span-8 h-full min-h-[500px] border-2 border-foreground/10 bg-muted/5 relative overflow-hidden group">
                        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none grayscale"
                            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--foreground) 1px, transparent 0)', backgroundSize: '24px 24px' }} />

                        <div className="absolute top-0 left-0 p-8 flex items-center gap-4 z-10">
                            <div className="h-3 w-3 bg-primary animate-ping" />
                            <div className="text-[10px] font-black uppercase tracking-widest italic opacity-50">Visual Feed: Live_Citation_Radar</div>
                        </div>

                        {!results && !isScanning && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 text-center px-12">
                                <ShieldAlert className="h-16 w-16 text-primary/20" />
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black uppercase italic tracking-tighter opacity-20">System Awaiting Input</h3>
                                    <p className="text-muted-foreground font-medium max-w-sm mx-auto opacity-40">
                                        Identify competitors to generate a tactical overlap report and citation density map.
                                    </p>
                                </div>
                            </div>
                        )}

                        {isScanning && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
                                <div className="relative w-64 h-64 flex items-center justify-center">
                                    {/* Radar Animation */}
                                    <div className="absolute inset-0 border-2 border-primary/20 rounded-full" />
                                    <div className="absolute inset-4 border-2 border-primary/20 rounded-full" />
                                    <div className="absolute inset-12 border-2 border-primary/20 rounded-full" />
                                    <motion.div
                                        className="absolute top-1/2 left-1/2 w-[1px] h-[128px] bg-primary origin-top -translate-x-1/2"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    />
                                    <motion.div
                                        className="absolute w-2 h-2 bg-primary rounded-full blur-[2px]"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0, 1, 0] }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                        style={{ top: '30%', left: '60%' }}
                                    />
                                    <motion.div
                                        className="absolute w-2 h-2 bg-primary/50 rounded-full blur-[2px]"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0, 0.5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                                        style={{ bottom: '40%', left: '25%' }}
                                    />
                                </div>
                                <div className="mt-12 text-center space-y-4">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-primary animate-pulse">Processing Vector Similarity Gaps...</div>
                                    <div className="w-64 h-1 bg-foreground/5 overflow-hidden">
                                        <motion.div
                                            className="h-full bg-primary"
                                            animate={{ x: ["-100%", "100%"] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {results && !isScanning && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 p-12 flex flex-col justify-between"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {results.competitors.map((c: any, i: number) => (
                                        <div key={i} className="p-8 border-2 border-foreground/10 bg-background/50 backdrop-blur-sm group/card hover:border-primary/50 transition-all">
                                            <div className="flex items-center justify-between mb-8">
                                                <Target className="h-5 w-5 text-primary" />
                                                <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black uppercase">Tier_{i + 1}</Badge>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Entity_Record</div>
                                                <h4 className="text-xl font-black italic tracking-tighter uppercase">{c.name}</h4>
                                            </div>
                                            <div className="mt-12 space-y-6">
                                                <div className="space-y-2">
                                                    <div className="flex justify-between text-[10px] font-black uppercase">
                                                        <span>Citation Density</span>
                                                        <span className="text-primary">{c.visibility}%</span>
                                                    </div>
                                                    <div className="h-1 w-full bg-foreground/5">
                                                        <motion.div
                                                            className="h-full bg-primary"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${c.visibility}%` }}
                                                            transition={{ duration: 1, delay: i * 0.2 }}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-end pt-4 border-t border-foreground/5">
                                                    <div className="text-[9px] font-black opacity-30 uppercase italic">Monthly Mentions</div>
                                                    <div className="text-2xl font-black italic text-primary">{c.citations.toLocaleString()}</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 p-8 border-2 border-primary/10 bg-primary/5 flex flex-col md:flex-row items-center justify-between gap-8">
                                    <div className="space-y-2">
                                        <h4 className="text-lg font-black uppercase italic tracking-tighter">Strategic Gap Detected</h4>
                                        <p className="text-xs font-bold text-muted-foreground max-w-lg leading-relaxed">
                                            Your brand currently holds a <span className="text-primary">{results.gapPercent}%</span> vector similarity gap compared to market leaders.
                                            Recommended Action: <span className="text-foreground">Increase entity-linking in semantic sub-folders.</span>
                                        </p>
                                    </div>
                                    <Button className="h-12 bg-foreground text-background font-black uppercase tracking-widest px-8 rounded-none shrink-0 group">
                                        Full Tactical Report
                                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
