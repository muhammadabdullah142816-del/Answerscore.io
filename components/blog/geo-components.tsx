import React from "react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink, Quote, Sparkles, Database, Link2 } from "lucide-react";

export function ExecutiveSummary({ children }: { children: React.ReactNode }) {
    return (
        <aside
            className="my-12 p-8 border-l-4 border-primary bg-muted/30 relative overflow-hidden"
            aria-label="AI-Optimized Executive Summary"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Database className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-6 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Executive Summary (Extractable)
            </h2>
            <div className="text-xl leading-[1.6] text-foreground/90 font-medium font-sans">
                {children}
            </div>
        </aside>
    );
}

export function GEOTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
    return (
        <section className="my-12" aria-label="Structured Data Comparison">
            <div className="rounded-none border-y-2 border-foreground bg-background overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="border-b-2 border-foreground hover:bg-transparent">
                            {headers.map((header, i) => (
                                <TableHead key={i} className="font-black text-foreground uppercase tracking-wider h-14 bg-muted/20">
                                    {header}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rows.map((row, i) => (
                            <TableRow key={i} className="border-b border-border hover:bg-primary/5 transition-colors">
                                {row.map((cell, j) => (
                                    <TableCell key={j} className="py-4 text-muted-foreground font-medium">
                                        {cell}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </section>
    );
}

export function CitationList({ citations }: { citations?: { name: string; url: string }[] }) {
    if (!citations || citations.length === 0) return null;

    return (
        <section className="mt-20 pt-12 border-t-2 border-foreground" aria-label="Authoritative Citations">
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-8 flex items-center gap-3">
                <Link2 className="h-6 w-6 text-primary" />
                Evidence & Citations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {citations.map((cite, i) => (
                    <a
                        key={i}
                        href={cite.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col p-6 border border-border bg-card hover:border-primary transition-all duration-300"
                        itemProp="citation"
                    >
                        <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 opacity-60 group-hover:opacity-100">
                            Source Reference
                        </span>
                        <span className="text-lg font-bold group-hover:underline underline-offset-4">
                            {cite.name}
                        </span>
                        <ExternalLink className="mt-4 h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    </a>
                ))}
            </div>
        </section>
    );
}

export function EntityCloud({ entities }: { entities: string[] }) {
    return (
        <div className="flex flex-wrap gap-3 py-8" aria-label="Core Semantic Entities">
            {entities.map((entity, i) => (
                <Badge
                    key={i}
                    variant="secondary"
                    className="px-4 py-1.5 rounded-none font-bold uppercase tracking-wider border-2 border-transparent hover:border-primary hover:bg-background transition-all cursor-crosshair"
                >
                    {entity}
                </Badge>
            ))}
        </div>
    );
}

export function SchemaBlock({ type, data, children }: { type: string; data?: any; children?: React.ReactNode }) {
    const schema = {
        "@context": "https://schema.org",
        "@type": type,
        ...data
    };

    return (
        <div className="contents">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
            {children}
        </div>
    );
}
