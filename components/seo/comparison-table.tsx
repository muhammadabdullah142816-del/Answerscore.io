"use client";

import { Check, X, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ComparisonFeature {
    name: string;
    us: boolean | string;
    them: boolean | string;
}

interface ComparisonProps {
    competitorName: string;
    features: ComparisonFeature[];
    usPricing: string;
    themPricing: string;
}

export function ComparisonTable({ competitorName, features, usPricing, themPricing }: ComparisonProps) {
    return (
        <div className="w-full overflow-hidden rounded-[2.5rem] border border-border/50 glass-strong shadow-2xl">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-border/50 bg-muted/30">
                        <th className="p-8 text-sm font-bold uppercase tracking-widest text-muted-foreground">Capabilities</th>
                        <th className="p-8 text-center bg-primary/5">
                            <div className="flex flex-col items-center gap-2">
                                <div className="flex items-center gap-2 font-black text-xl italic uppercase tracking-tighter">
                                    <Sparkles className="h-5 w-5 text-primary" /> AnswerScore
                                </div>
                                <Badge className="bg-primary/20 text-primary border-primary/20">The Winner</Badge>
                            </div>
                        </th>
                        <th className="p-8 text-center">
                            <div className="text-xl font-bold opacity-50">{competitorName}</div>
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                    {features.map((feature, i) => (
                        <tr key={i} className="group hover:bg-white/5 transition-colors">
                            <td className="p-6 pl-8 font-bold text-lg">{feature.name}</td>
                            <td className="p-6 text-center bg-primary/5">
                                {typeof feature.us === 'boolean' ? (
                                    feature.us ? <Check className="h-6 w-6 text-primary mx-auto" /> : <X className="h-6 w-6 text-destructive/30 mx-auto" />
                                ) : (
                                    <span className="font-bold text-primary">{feature.us}</span>
                                )}
                            </td>
                            <td className="p-6 text-center">
                                {typeof feature.them === 'boolean' ? (
                                    feature.them ? <Check className="h-6 w-6 text-muted-foreground/50 mx-auto" /> : <X className="h-6 w-6 text-destructive/30 mx-auto" />
                                ) : (
                                    <span className="font-bold text-muted-foreground/60">{feature.them}</span>
                                )}
                            </td>
                        </tr>
                    ))}
                    <tr className="bg-muted/10 border-t-2 border-primary/20">
                        <td className="p-8 pl-8 text-sm font-bold uppercase tracking-widest text-muted-foreground">Starting Price (Est. 2026)</td>
                        <td className="p-8 text-center bg-primary/5">
                            <div className="text-2xl font-black text-primary">{usPricing}</div>
                        </td>
                        <td className="p-8 text-center">
                            <div className="text-2xl font-bold opacity-50">{themPricing}</div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export function CompetitionSchema({ competitorName, features }: { competitorName: string; features: ComparisonFeature[] }) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Table",
        "about": `Comparison between AnswerScore.io and ${competitorName}`,
        "mainEntity": {
            "@type": "ItemList",
            "name": "Feature Comparison",
            "itemListElement": features.map((f, i) => ({
                "@type": "ListItem",
                "position": i + 1,
                "name": f.name,
                "description": `Comparison of ${f.name} capability.`
            }))
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
