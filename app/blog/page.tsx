import { Metadata } from "next";
import { getSortedPostsData } from "@/lib/blog-utils";
import { BlogIndexClient } from "@/components/blog/blog-index-client";
import { FAQSchema } from "@/components/seo/advanced-schemas";

export const metadata: Metadata = {
    title: "Intelligence Center | AnswerScore.io",
    description: "Daily dominance reports, citation mapping, and Linguistic GEO Playbooks for the machine-first era.",
};

export default function BlogIndex() {
    const allPosts = getSortedPostsData();

    return (
        <>
            <FAQSchema faqs={[
                {
                    question: "What is the AnswerScore Intelligence Center?",
                    answer: "A dedicated hub for tracking AI citation trends, brand visibility gaps, and machine-learning ingestion patterns across ChatGPT, Gemini, and Claude."
                },
                {
                    question: "How often are the reports updated?",
                    answer: "Intelligence reports and visibility scores are updated daily to reflect the rapid changes in AI model training sets and real-time retrieval (RAG) buffers."
                },
                {
                    question: "What is a GEO Playbook?",
                    answer: "A technical guide focused on Generative Engine Optimization, providing tactical steps to reorganize content for higher precision and citation rates in AI answers."
                }
            ]} />
            <BlogIndexClient allPosts={allPosts} />
        </>
    );
}
