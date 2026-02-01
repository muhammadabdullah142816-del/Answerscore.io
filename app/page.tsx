import { ClientPage } from "@/components/home/client-page";
import { Sparkles } from "lucide-react";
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
          "url": "https://answerscore.io/icon-dark-32x32.png"
        },
        "description": "AI Citation & Visibility Tracking Platform"
      },
      {
        "@type": "WebSite",
        "@id": "https://answerscore.io/#website",
        "url": "https://answerscore.io",
        "name": "AnswerScore.io",
        "publisher": { "@id": "https://answerscore.io/#organization" }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Navigation - Server Side */}
      <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">AnswerScore.io</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/tools/traffic-estimator" className="text-muted-foreground hover:text-foreground transition-colors">Estimator</Link>
            <Link href="/tools" className="text-muted-foreground hover:text-foreground transition-colors">Tools</Link>
            <Link href="/leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
            <Link href="/compare/profound" className="text-muted-foreground hover:text-foreground transition-colors">Compare</Link>
            <Link href="/boost-visibility" className="text-muted-foreground hover:text-primary transition-colors font-medium">Boost Gaps</Link>
            <Link href="/blog" className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all font-bold flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Blog
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success border border-success/20 text-[10px] font-black uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              AI-Ready
            </div>
            <ThemeSettings />
            {session ? <UserMenu /> : <SignInDialog />}
          </div>
        </div>
      </nav>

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
