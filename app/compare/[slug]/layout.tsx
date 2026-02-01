import { Metadata } from "next";
import comparisons from "@/data/comparisons.json";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const comparison = (comparisons as any)[slug];

    if (!comparison) {
        return {
            title: "Comparison Not Found | AnswerScore.io",
        };
    }

    return {
        title: `AnswerScore vs ${comparison.name} - AI Citation Comparison`,
        description: `${comparison.narrative}. Learn why AnswerScore is the superior choice for AI visibility and citation tracking.`,
        openGraph: {
            title: `AnswerScore vs ${comparison.name} - AI Citation Comparison`,
            description: `${comparison.narrative}. Learn why AnswerScore is the superior choice for AI visibility and citation tracking.`,
            type: "website",
        },
        alternates: {
            canonical: `/compare/${slug}`,
        },
    };
}

export default function ComparisonLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
