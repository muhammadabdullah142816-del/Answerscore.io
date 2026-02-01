import { Metadata } from "next";
import BoostVisibilityClient from "./boost-visibility-client";

export const metadata: Metadata = {
    title: "Boost AI Visibility - Citation Gap Engine | AnswerScore.io",
    description: "Identify and close your citation gaps across LLM search results with AI-generated growth sequences.",
    alternates: {
        canonical: "/boost-visibility",
    },
};

export default function Page() {
    return <BoostVisibilityClient />;
}
