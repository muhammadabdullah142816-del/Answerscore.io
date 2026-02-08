"use client";

import React, { useEffect, useState } from 'react';
import { trackAdImpression, trackAdClick } from '@/lib/analytics/ad-tracker';

interface AdManagerProps {
    slotId: string;
    type: 'leaderboard' | 'sidebar' | 'in-feed' | 'sticky';
    format?: 'auto' | 'fluid' | 'rectangle';
}

export function AdManager({ slotId, type, format = 'auto' }: AdManagerProps) {
    const [adLoaded, setAdLoaded] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        // Log impression when component mounts and ad is potentially visible
        trackAdImpression(slotId, type);

        // Here we would normally initialize Google AdSense or another ad provider
        // For now, we simulate an ad loading
        const timer = setTimeout(() => {
            setAdLoaded(true);
        }, 1000);

        return () => clearTimeout(timer);
    }, [slotId, type]);

    const handleAdClick = () => {
        trackAdClick(slotId, type);
    };

    if (error) return null;

    return (
        <div
            className={`ad-container ad-${type} relative bg-muted/10 rounded-xl overflow-hidden border border-dashed border-border/50`}
            onClick={handleAdClick}
        >
            {!adLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted/20 animate-pulse">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground/30">Loading advertisement...</span>
                </div>
            )}

            {/* 
                This is where the actual ad script would be injected.
                For demonstration, we use a placeholder that matches the site's aesthetic.
            */}
            <div className={`flex flex-col items-center justify-center p-4 transition-opacity duration-500 ${adLoaded ? 'opacity-100' : 'opacity-0'}`}>
                <div className="text-[10px] uppercase font-bold text-muted-foreground/20 absolute top-2 right-4">Sponsored</div>
                <div className="text-center group cursor-pointer">
                    <div className="text-xs font-black uppercase tracking-tight mb-1 text-primary/60 group-hover:text-primary transition-colors">Improve Your AI Visibility</div>
                    <div className="text-[9px] text-muted-foreground/40 italic">Upgrade to AnswerScore Pro for advanced GEO insights</div>
                </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        </div>
    );
}
