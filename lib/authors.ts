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
    }
};

export function getAuthorProfile(name: string): AuthorProfile {
    return AUTHORS[name] || AUTHORS["AnswerScore Team"];
}
