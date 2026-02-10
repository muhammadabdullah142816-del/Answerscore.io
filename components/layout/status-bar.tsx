"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wifi, Cpu, Activity, ShieldCheck, Database } from "lucide-react";

export function StatusBar() {
    const [confidence, setConfidence] = useState(94.2);
    const [rate, setRate] = useState(124);

    useEffect(() => {
        const interval = setInterval(() => {
            setConfidence(prev => +(prev + (Math.random() * 0.4 - 0.2)).toFixed(1));
            setRate(prev => Math.floor(prev + (Math.random() * 10 - 5)));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[100] h-8 bg-foreground text-background border-t-2 border-primary/30 flex items-center justify-between px-6 font-mono text-[9px] font-black uppercase tracking-widest overflow-hidden">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <Activity className="h-3 w-3 text-primary animate-pulse" />
                    <span>SYSTEM_STATUS: <span className="text-primary italic">OPERATIONAL</span></span>
                </div>
                <div className="hidden md:flex items-center gap-2 border-l border-background/20 pl-6">
                    <Cpu className="h-3 w-3 opacity-50" />
                    <span>INGESTION_RATE: <span className="text-primary">{rate} ENT/SEC</span></span>
                </div>
                <div className="hidden lg:flex items-center gap-2 border-l border-background/20 pl-6 text-muted-foreground">
                    <Database className="h-3 w-3 opacity-50" />
                    <span className="animate-pulse">Index_Sync: 0x882A...771B</span>
                </div>
            </div>

            <div className="flex items-center gap-8">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Wifi className="h-3 w-3 text-success" />
                        <span>GEO_NETWORK: <span className="text-success">CONNECTED</span></span>
                    </div>
                    <div className="flex items-center gap-2 border-l border-background/20 pl-6">
                        <ShieldCheck className="h-3 w-3 text-primary" />
                        <span>MACHINE_CONFIDENCE: <span className="text-primary">{confidence}%</span></span>
                    </div>
                </div>

                <div className="w-[100px] h-1 bg-background/20 relative overflow-hidden hidden sm:block">
                    <motion.div
                        className="h-full bg-primary"
                        animate={{ width: ["20%", "80%", "40%", "90%", "30%"] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    />
                </div>
            </div>
        </div>
    );
}
