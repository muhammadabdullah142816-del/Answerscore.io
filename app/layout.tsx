import React from "react"
import type { Metadata, Viewport } from 'next'
import { Fira_Code, Fira_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SessionProvider } from "@/components/providers/session-provider"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { EyeProtectionProvider } from "@/components/providers/eye-protection-provider"
import { StatusBar } from "@/components/layout/status-bar"
import './globals.css'

const firaCode = Fira_Code({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const firaSans = Fira_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://answerscore.io'),
  title: 'AnswerScore.io - Are You Invisible to AI?',
  description: 'Discover your brand visibility across AI engines like ChatGPT, Gemini, Perplexity, and Claude. Audit your GEO Score and get actionable insights to improve your AI presence.',
  generator: 'v0.app',
  keywords: ['AI visibility', 'GEO Score', 'ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'brand audit', 'AI citations'],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'AnswerScore.io - AI Citation & Visibility Tracking',
    description: 'Discover your brand visibility across ChatGPT, Gemini, and Claude. Audit your GEO Score today.',
    type: 'website',
    url: 'https://answerscore.io',
    siteName: 'AnswerScore.io',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${firaSans.className} antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://answerscore.io/#organization",
                  "name": "AnswerScore.io",
                  "url": "https://answerscore.io",
                  "logo": "https://answerscore.io/logo.png",
                  "description": "The leading platform for Generative Engine Optimization (GEO) and AI Search Visibility analytics.",
                  "sameAs": [
                    "https://twitter.com/answerscore",
                    "https://linkedin.com/company/answerscore"
                  ]
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://answerscore.io/#software",
                  "name": "AnswerScore AI Audit",
                  "applicationCategory": "BusinessApplication",
                  "operatingSystem": "Web",
                  "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "USD"
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://answerscore.io/#website",
                  "url": "https://answerscore.io",
                  "name": "AnswerScore.io",
                  "publisher": { "@id": "https://answerscore.io/#organization" }
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://answerscore.io/#signature-generator",
                  "name": "AnswerScore Signature Generator",
                  "applicationCategory": "DesignApplication",
                  "operatingSystem": "Web",
                  "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "USD"
                  },
                  "featureList": "AI-Verified Badges, HTML Signature Generation, Copy-Paste Integration"
                },
                {
                  "@type": "FAQPage",
                  "@id": "https://answerscore.io/#faq",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "What is a GEO Score?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "A GEO (Generative Engine Optimization) Score measures your brand's visibility and citation rate across AI engines like ChatGPT, Gemini, and Claude."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Why are we invisible to AI?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Invisibility to AI occurs when your content lacks semantic clarity, structured data, or authoritative mentions in training datasets and real-time retrieval sources."
                      }
                    }
                  ]
                }
              ]
            })
          }}
        />
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <EyeProtectionProvider>
              {children}
              <StatusBar />
              <Analytics />
            </EyeProtectionProvider>
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
