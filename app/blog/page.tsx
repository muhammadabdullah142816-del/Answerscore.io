import { Metadata } from "next";
import { getSortedPostsData } from "@/lib/blog-utils";
import { BlogIndexClient } from "@/components/blog/blog-index-client";

export const metadata: Metadata = {
    title: "Intelligence Center | AnswerScore.io",
    description: "Daily dominance reports, citation mapping, and Linguistic GEO Playbooks for the machine-first era.",
};

export default function BlogIndex() {
    const allPosts = getSortedPostsData();

    return <BlogIndexClient allPosts={allPosts} />;
}
