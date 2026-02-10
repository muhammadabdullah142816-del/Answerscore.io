import { ClientPage } from "@/components/home/client-page";
import { Nav } from "@/components/layout/nav";
import { Sparkles, Zap, Search } from "lucide-react";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { UserMenu } from "@/components/auth/user-menu";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { auth } from "@/auth";
import { getSortedPostsData } from "@/lib/blog-utils";
import Link from "next/link";

export default async function Page() {
  const session = await auth();

  const allPosts = getSortedPostsData();
  const latestPost = allPosts.find(p => p.category === "newsroom") || allPosts[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://answerscore.io/#organization",
        "name": "AnswerScore.io",
        "url": "https://answerscore.io",
        "logo": {
          "@type": "ImageObject",
          "url": "https://answerscore.io/icon-dark-512x512.png"
        },
        "description": "Leading AI search intelligence and Generative Engine Optimization (GEO) platform.",
        "knowsAbout": [
          "Generative Engine Optimization",
          "AI Citation Tracking",
          "Search Generative Experience",
          "Retrieval-Augmented Generation",
          "Linguistic Fact Density"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "intelligence@answerscore.io"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://answerscore.io/#website",
        "url": "https://answerscore.io",
        "name": "AnswerScore.io",
        "publisher": { "@id": "https://answerscore.io/#organization" },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://answerscore.io/analyzer?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://answerscore.io/#traffic-estimator",
        "name": "LLM Traffic Estimator",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "author": { "@id": "https://answerscore.io/#organization" },
        "description": "Calculates revenue-at-risk from AI search summarization."
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://answerscore.io/#rewriter",
        "name": "Hard-Fact Linguistic Rewriter",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "author": { "@id": "https://answerscore.io/#organization" },
        "description": "Optimizes content for AI citation via fact density."
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav session={session} />

      {/* Main Content - Client Side for State, but Sections are Pre-rendered where possible */}
      <ClientPage latestPost={latestPost} />

      {/* Invisible content for Bot retrieval (Alternative to the dynamic sections) */}
      <div className="sr-only">
        <p className="font-bold">AnswerScore.io - AI Citation & Visibility Tracking</p>
        <p>Audit your brand's semantic density and competitive citation gaps in generative search results across ChatGPT, Gemini, and Claude.</p>
        <p className="font-bold">Generative Engine Optimization (GEO) Solutions</p>
        <ul>
          <li>Real-time AI visibility audits and citation monitoring</li>
          <li>Competitive citation gap analysis across major LLMs</li>
          <li>Semantic brand density and entity authority tracking</li>
          <li>Programmatic Hallucination monitoring and brand safety</li>
        </ul>
      </div>
    </main>
  );
}
