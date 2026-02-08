"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, Wand2, Copy, CheckCircle2, TrendingUp, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface RewriteSuggestion {
    original: string;
    rewritten: string;
    reason: string;
    confidence: number;
    fact_density_improvement: number;
}

interface RewriteResult {
    original_text: string;
    rewritten_text: string;
    suggestions: RewriteSuggestion[];
    fact_density_before: number;
    fact_density_after: number;
    citation_worthiness_score: number;
}

export function LinguisticRewriter() {
    const [originalText, setOriginalText] = useState("");
    const [targetTone, setTargetTone] = useState("technical");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<RewriteResult | null>(null);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    const handleRewrite = async () => {
        setError("");
        setLoading(true);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
            const response = await fetch(`${apiUrl}/api/v1/rewrite`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    original_text: originalText,
                    target_tone: targetTone,
                    preserve_length: false
                })
            });

            if (!response.ok) {
                throw new Error("Rewrite failed");
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError("Failed to rewrite content. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        if (result) {
            navigator.clipboard.writeText(result.rewritten_text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="space-y-8">
            {/* Input Form */}
            <Card className="p-8 rounded-[3rem] border-2 border-border/50 bg-card/50 backdrop-blur-sm">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Content Rewriter</h3>
                        <p className="text-sm text-muted-foreground">Paste your marketing copy to transform it into citation-worthy content</p>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="original">Original Text</Label>
                            <Textarea
                                id="original"
                                placeholder="e.g., Our innovative platform helps businesses grow and succeed in the digital age..."
                                value={originalText}
                                onChange={(e) => setOriginalText(e.target.value)}
                                className="min-h-[200px] resize-none"
                            />
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{originalText.length} characters</span>
                                <span>{originalText.split(/\s+/).filter(Boolean).length} words</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="tone">Target Tone</Label>
                            <Select value={targetTone} onValueChange={setTargetTone}>
                                <SelectTrigger id="tone" className="h-12">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="technical">Technical & Specific</SelectItem>
                                    <SelectItem value="authoritative">Authoritative & Expert</SelectItem>
                                    <SelectItem value="data-driven">Data-Driven & Quantitative</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 p-4 rounded-2xl bg-destructive/10 text-destructive border border-destructive/20">
                            <AlertCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">{error}</span>
                        </div>
                    )}

                    <Button
                        onClick={handleRewrite}
                        disabled={loading || originalText.length < 10}
                        className="w-full h-14 rounded-full text-base font-black uppercase tracking-widest"
                        size="lg"
                    >
                        {loading ? "Rewriting..." : "Transform to Hard Facts"}
                        <Wand2 className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </Card>

            {/* Results */}
            {result && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="p-6 rounded-[2rem] border-2 border-border/50">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                                    <FileText className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Before</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-muted-foreground">{result.fact_density_before.toFixed(1)}</div>
                                <div className="text-sm text-muted-foreground">fact density</div>
                            </div>
                        </Card>

                        <Card className="p-6 rounded-[2rem] border-2 border-primary/20 bg-primary/5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                    <TrendingUp className="w-5 h-5 text-primary" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">After</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-primary">{result.fact_density_after.toFixed(1)}</div>
                                <div className="text-sm text-muted-foreground">fact density</div>
                            </div>
                        </Card>

                        <Card className="p-6 rounded-[2rem] border-2 border-primary/20 bg-primary/5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Citation Score</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-primary">{result.citation_worthiness_score}</div>
                                <div className="text-sm text-muted-foreground">/100</div>
                            </div>
                        </Card>
                    </div>

                    {/* Rewritten Text */}
                    <Card className="p-8 rounded-[3rem] border-2 border-primary/20 bg-primary/5">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-lg font-black uppercase tracking-tight">Rewritten Text</h4>
                            <Button
                                onClick={handleCopy}
                                variant="outline"
                                size="sm"
                                className="rounded-full"
                            >
                                {copied ? (
                                    <>
                                        <CheckCircle2 className="w-4 h-4 mr-2" />
                                        Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-4 h-4 mr-2" />
                                        Copy
                                    </>
                                )}
                            </Button>
                        </div>
                        <div className="p-6 rounded-2xl bg-background/50 border border-border/50">
                            <p className="text-foreground leading-relaxed">{result.rewritten_text}</p>
                        </div>
                    </Card>

                    {/* Suggestions */}
                    {result.suggestions.length > 0 && (
                        <Card className="p-8 rounded-[3rem] border-2 border-border/50">
                            <h4 className="text-xl font-black uppercase tracking-tight mb-6">Transformation Details</h4>
                            <div className="space-y-4">
                                {result.suggestions.map((suggestion, index) => (
                                    <div key={index} className="p-6 rounded-2xl bg-muted/30 border border-border/50 space-y-4">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1 space-y-3">
                                                <div>
                                                    <div className="text-xs font-bold uppercase tracking-wider text-destructive mb-1">Original</div>
                                                    <p className="text-sm text-muted-foreground line-through">{suggestion.original}</p>
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Rewritten</div>
                                                    <p className="text-sm font-medium">{suggestion.rewritten}</p>
                                                </div>
                                            </div>
                                            <Badge variant="outline" className="flex-shrink-0">
                                                {(suggestion.confidence * 100).toFixed(0)}% confidence
                                            </Badge>
                                        </div>
                                        <div className="pt-3 border-t border-border/50">
                                            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Why This Works</div>
                                            <p className="text-sm text-muted-foreground">{suggestion.reason}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}

                    {/* Original Text Reference */}
                    <Card className="p-6 rounded-[2rem] border-2 border-border/50 bg-muted/20">
                        <h4 className="text-sm font-black uppercase tracking-tight mb-3 text-muted-foreground">Original Text (Reference)</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed opacity-60">{result.original_text}</p>
                    </Card>
                </div>
            )}
        </div>
    );
}
