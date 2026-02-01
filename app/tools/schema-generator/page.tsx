import { Metadata } from "next";
import AISchemaGenerator from "./schema-generator-client";

export const metadata: Metadata = {
    title: "AI Schema Generator - JSON-LD for GEO | AnswerScore.io",
    description: "Generate machine-readable JSON-LD optimized for LLM extraction and Generative Engine Optimization.",
    alternates: {
        canonical: "/tools/schema-generator",
    },
};

export default function Page() {
    return <AISchemaGenerator />;
}
