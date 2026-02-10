import { Metadata } from "next";
import AISchemaGenerator from "./schema-generator-client";

import { SchemaBlock } from "@/components/blog/geo-components";
import { FAQSchema, BreadcrumbSchema, HowToSchema } from "@/components/seo/advanced-schemas";

export const metadata: Metadata = {
    title: "AI Schema Generator - JSON-LD for GEO | AnswerScore.io",
    description: "Generate machine-readable JSON-LD optimized for LLM extraction and Generative Engine Optimization.",
    alternates: {
        canonical: "/tools/schema-generator",
    },
};

export default function Page() {
    return (
        <>
            <SchemaBlock
                type="SoftwareApplication"
                data={{
                    "name": "AI Schema Generator",
                    "applicationCategory": "BusinessApplication",
                    "operatingSystem": "Web",
                    "author": {
                        "@type": "Organization",
                        "name": "AnswerScore.io"
                    },
                    "description": "Automated JSON-LD generator specifically tuned for AI citation triggers and entity-based search retrieval.",
                    "featureList": [
                        "LLM-Native JSON-LD Output",
                        "FAQ Schema Embedding",
                        "Organization Entity Binding",
                        "Direct Ingestion Validation"
                    ],
                    "offers": {
                        "@type": "Offer",
                        "price": "0",
                        "priceCurrency": "USD"
                    }
                }}
            />

            <BreadcrumbSchema items={[
                { name: "Home", url: "https://answerscore.io" },
                { name: "Tools", url: "https://answerscore.io/tools" },
                { name: "Schema Generator", url: "https://answerscore.io/tools/schema-generator" }
            ]} />

            <FAQSchema faqs={[
                {
                    question: "Why does AI need schema markup?",
                    answer: "AI models use schema markup to verify entities and understand relationships. Proper JSON-LD acts as a structured foundation for RAG processes, increasing your citation rate."
                },
                {
                    question: "Is this different from regular SEO schema?",
                    answer: "Yes. Our AI Schema Generator focuses on 'Entity Binding' and 'Fact Nesting' which are specifically optimized for LLM ingestion patterns used by GPT-4 and Claude."
                }
            ]} />

            <HowToSchema
                name="How to Generate AI-Ready Schema"
                description="The optimal workflow for creating machine-readable metadata."
                steps={[
                    { name: "Input Brand Data", text: "Enter your official brand name and technical URL." },
                    { name: "Define Core Entity", text: "Describe your service with high information density." },
                    { name: "Embed FAQs", text: "Add top user questions to trigger rich AI snippets." },
                    { name: "Deploy JSON-LD", text: "Copy the generated code and place it in your site's HEAD tag." }
                ]}
            />

            <AISchemaGenerator />
        </>
    );
}
