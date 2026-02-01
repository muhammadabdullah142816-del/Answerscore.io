"use client";

import { useState } from "react";
import { Copy, Check, Sparkles, Terminal, FileJson, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import Link from "next/link";

export default function AISchemaGenerator() {
    const [formData, setFormData] = useState({
        name: "",
        url: "",
        description: "",
        faqQuestion: "",
        faqAnswer: "",
    });
    const [copied, setCopied] = useState(false);

    const generateSchema = () => {
        const schema = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": formData.name || "My Brand",
            "url": formData.url || "https://example.com",
            "description": formData.description || "Describe your software for AI crawlers...",
            "applicationCategory": "BusinessApplication",
            "mainEntity": {
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": formData.faqQuestion || "What does this software do?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": formData.faqAnswer || "It provides industry-leading solutions..."
                        }
                    }
                ]
            }
        };
        return JSON.stringify(schema, null, 2);
    };

    const schemaCode = generateSchema();

    const handleCopy = () => {
        navigator.clipboard.writeText(schemaCode);
        setCopied(true);
        toast.success("Schema copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-background py-20 px-4">
            {/* Added Nav back for consistency */}
            <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-semibold text-lg">AnswerScore.io</span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <Link href="/tools" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Tools</Link>
                        <Link href="/" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Home</Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto mt-12">
                <div className="text-center mb-12">
                    <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-xs font-mono bg-primary/10 text-primary border-primary/20 uppercase tracking-widest">
                        Frictionless Tool // v1.2
                    </Badge>
                    <h1 className="font-serif text-4xl md:text-5xl font-black mb-4 tracking-tighter">
                        AI <span className="text-primary">SCHEMA</span> GENERATOR
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Generate machine-readable JSON-LD optimized for LLM extraction.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Form Side */}
                    <div className="space-y-6">
                        <Card className="p-8 border-border/50 glass-strong">
                            <div className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Software/Brand Name</Label>
                                    <Input
                                        id="name"
                                        placeholder="AnswerScore.io"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="url">Website URL</Label>
                                    <Input
                                        id="url"
                                        placeholder="https://answerscore.io"
                                        value={formData.url}
                                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="description">AI-Optimized Description</Label>
                                    <Textarea
                                        id="description"
                                        placeholder="Summarize your core value proposition for AI crawlers..."
                                        className="min-h-[100px]"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                    <p className="text-[10px] text-muted-foreground italic flex items-center gap-1">
                                        <Info className="w-3 h-3" />
                                        Tip: Use high Information Density here.
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-border/50">
                                    <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-primary" />
                                        Embedded FAQ (High Citation Trigger)
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="q">Top User Question</Label>
                                            <Input
                                                id="q"
                                                placeholder="What is our GEO score?"
                                                value={formData.faqQuestion}
                                                onChange={(e) => setFormData({ ...formData, faqQuestion: e.target.value })}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="a">Direct Answer</Label>
                                            <Textarea
                                                id="a"
                                                placeholder="Our GEO score is a metric that..."
                                                value={formData.faqAnswer}
                                                onChange={(e) => setFormData({ ...formData, faqAnswer: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Code Side */}
                    <div className="space-y-6">
                        <Card className="p-6 h-full bg-[#0d1117] border-border/50 flex flex-col relative overflow-hidden">
                            <div className="flex items-center justify-between mb-4 border-b border-border/20 pb-4">
                                <div className="flex items-center gap-2">
                                    <FileJson className="w-4 h-4 text-primary" />
                                    <span className="text-xs font-mono font-bold text-muted-foreground/80">LLM-READY-SCHEMA.json</span>
                                </div>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-8 text-xs font-mono hover:bg-white/5 text-muted-foreground"
                                    onClick={handleCopy}
                                >
                                    {copied ? <Check className="w-3 h-3 mr-2 text-success" /> : <Copy className="w-3 h-3 mr-2" />}
                                    {copied ? "COPIED" : "COPY CODE"}
                                </Button>
                            </div>

                            <div className="flex-1 overflow-auto custom-scrollbar">
                                <pre className="text-xs font-mono text-primary-foreground/90 p-4 leading-relaxed">
                                    <code>{schemaCode}</code>
                                </pre>
                            </div>

                            <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20 text-[10px] text-primary/80 font-mono">
                                <div className="flex items-center gap-2 mb-2">
                                    <Terminal className="w-3 h-3" />
                                    <span>ANALYSIS // GENERATION_COMPLETE</span>
                                </div>
                                This schema uses the **SoftwareApplication** and **FAQPage** wrapper, which our research shows triggers a 3x higher citation frequency in ChatGPT and Perplexity.
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
