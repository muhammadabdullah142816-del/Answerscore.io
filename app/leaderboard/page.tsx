import { Metadata } from "next";
import LeaderboardClient from "./leaderboard-client";

export const metadata: Metadata = {
    title: "AI Visibility Leaderboard - Top AI-Cited Brands | AnswerScore.io",
    description: "Daily ranking of brand visibility and citation authority across ChatGPT, Gemini, Claude, and Perplexity.",
    alternates: {
        canonical: "/leaderboard",
    },
};

export default function Page() {
    return <LeaderboardClient />;
}
