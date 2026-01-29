"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, ExternalLink, RefreshCw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

export type CitationGap = {
    id: string;
    competitor: string;
    source: string;
    sourceUrl: string;
    gapDescription: string;
    recommendedResponse: string;
    difficulty: "Easy" | "Medium" | "Hard";
};

export function CitationGapCard({ gap }: { gap: CitationGap }) {
    const [isCopied, setIsCopied] = useState(false);
    const [status, setStatus] = useState<"idle" | "verifying" | "verified" | "failed">("idle");

    const handleCopy = () => {
        navigator.clipboard.writeText(gap.recommendedResponse);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const handleVerify = () => {
        setStatus("verifying");
        // Mock simulation of an AI check
        setTimeout(() => {
            // Random success/fail for demo purposes, mostly success
            const success = Math.random() > 0.2;
            setStatus(success ? "verified" : "failed");
        }, 2500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
        >
            <Card className="h-full flex flex-col border-border/50 glass hover:border-primary/30 transition-all">
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className="font-mono text-xs uppercase tracking-wider">
                            Target: {gap.competitor}
                        </Badge>
                        <Badge
                            className={`
                ${gap.difficulty === "Easy" ? "bg-success/10 text-success hover:bg-success/20" : ""}
                ${gap.difficulty === "Medium" ? "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20" : ""}
                ${gap.difficulty === "Hard" ? "bg-destructive/10 text-destructive hover:bg-destructive/20" : ""}
              `}
                        >
                            {gap.difficulty} Win
                        </Badge>
                    </div>
                    <CardTitle className="text-lg font-bold leading-tight">
                        Winning in {gap.source}
                    </CardTitle>
                    <a
                        href={gap.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 mt-1"
                    >
                        {gap.sourceUrl} <ExternalLink className="h-3 w-3" />
                    </a>
                </CardHeader>

                <CardContent className="flex-grow space-y-4">
                    <div className="p-3 rounded-lg bg-muted/30 border border-border/50 text-sm text-muted-foreground">
                        <span className="font-semibold text-primary block mb-1">Gap Analysis:</span>
                        {gap.gapDescription}
                    </div>

                    <div className="space-y-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Recommended 90/10 Response
                        </div>
                        <div className="relative p-4 rounded-xl bg-card border border-border/50 text-sm font-medium italic">
                            "{gap.recommendedResponse}"
                            <Button
                                size="icon"
                                variant="ghost"
                                className="absolute top-2 right-2 h-8 w-8 hover:bg-background/80"
                                onClick={handleCopy}
                            >
                                {isCopied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="pt-2">
                    {status === "idle" && (
                        <Button className="w-full" variant="outline" onClick={handleVerify}>
                            <RefreshCw className="mr-2 h-4 w-4" /> Verify Citation
                        </Button>
                    )}

                    {status === "verifying" && (
                        <Button className="w-full" disabled>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Scanning LLMs...
                        </Button>
                    )}

                    {status === "verified" && (
                        <Button className="w-full bg-success/10 text-success hover:bg-success/20 border-success/20">
                            <Check className="mr-2 h-4 w-4" /> Citation Verified
                        </Button>
                    )}

                    {status === "failed" && (
                        <Button className="w-full bg-destructive/10 text-destructive hover:bg-destructive/20 border-destructive/20" onClick={handleVerify}>
                            <AlertCircle className="mr-2 h-4 w-4" /> Not Found - Retry?
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </motion.div>
    );
}
