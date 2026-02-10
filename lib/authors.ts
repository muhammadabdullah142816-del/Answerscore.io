export interface AuthorProfile {
    id: string;
    name: string;
    role: string;
    bio: string;
    avatar: string;
    expertise: string[];
    socials: {
        twitter?: string;
        linkedin?: string;
        github?: string;
    };
    sameAs: string[];
}

export const AUTHORS: Record<string, AuthorProfile> = {
    "AnswerScore Intelligence": {
        id: "answerscore-intel",
        name: "AnswerScore Intelligence Unit",
        role: "Strategic Audit Agent",
        bio: "The central intelligence unit of AnswerScore.io, responsible for analyzing semantic density across 12.4M machine-mediated nodes.",
        avatar: "/images/authors/as-intel.png",
        expertise: ["GEO", "RAG Architecture", "AEO Audit", "Linguistic Fact Density"],
        socials: {
            twitter: "https://twitter.com/AnswerScore",
            linkedin: "https://linkedin.com/company/answerscore"
        },
        sameAs: [
            "https://twitter.com/AnswerScore",
            "https://linkedin.com/company/answerscore"
        ]
    },
    "AnswerScore Team": {
        id: "answerscore-team",
        name: "AnswerScore Content Strategists",
        role: "GEO Content Architects",
        bio: "A collaborative group of SEO and AI veterans focused on bridging the visibility gap between traditional search and generative answers.",
        avatar: "/images/authors/as-team.png",
        expertise: ["Content Strategy", "Advanced Schema", "Entity Resolution", "Machine Discoverability"],
        socials: {
            twitter: "https://twitter.com/AnswerScore"
        },
        sameAs: [
            "https://twitter.com/AnswerScore"
        ]
    },
    "AnswerScore GEO Content Architect": {
        id: "as-geo-architect",
        name: "Marcus Vane",
        role: "Lead GEO Architect",
        bio: "Specializing in the intersection of semantic HTML and Retrieval-Augmented Generation (RAG) buffers.",
        avatar: "/images/authors/marcus-vane.png",
        expertise: ["Semantic HTML", "Schema.org", "RAG Systems"],
        socials: {
            linkedin: "https://linkedin.com/in/marcusvane"
        },
        sameAs: ["https://linkedin.com/in/marcusvane"]
    },
    "AnswerScore Data Agent": {
        id: "as-data-agent",
        name: "Nexus-7 Data Unit",
        role: "Automated Data Analyst",
        bio: "An autonomous agent designed to scrape and synthesize brand citation data across 50+ LLM endpoints.",
        avatar: "/images/authors/v0-bot.png",
        expertise: ["Data Synthesis", "LLM Scrapers", "Benchmark Tracking"],
        socials: {},
        sameAs: []
    },
    "AnswerScore Bot": {
        id: "as-bot",
        name: "AnswerScore Alpha-Bot",
        role: "Real-time Intelligence Monitor",
        bio: "Our primary ingestion agent for monitoring live AI search result fluctuations.",
        avatar: "/images/authors/v0-bot.png",
        expertise: ["Inflow Monitoring", "Real-time Ingestion"],
        socials: {},
        sameAs: []
    }
};

export function getAuthorProfile(name: string): AuthorProfile {
    return AUTHORS[name] || AUTHORS["AnswerScore Team"];
}
