import { Metadata } from "next";
import AIReadinessAnalyzerClient from "./analyzer-client";

export const metadata: Metadata = {
    title: "AI Readiness Analyzer - GEO survival Score | AnswerScore.io",
    description: "Measure your brand's AI survival score and identify visibility gaps in generative search results.",
    alternates: {
        canonical: "/analyzer",
    },
};

export default function Page() {
    return <AIReadinessAnalyzerClient />;
}
