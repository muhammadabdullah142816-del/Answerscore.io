import { Sparkles, Scale, AlertTriangle, CheckCircle2, Ban } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

import { BreadcrumbSchema } from "@/components/seo/advanced-schemas";

export const metadata: Metadata = {
    title: "Terms of Service | AnswerScore.io",
    description: "Read the terms and conditions for using the AnswerScore.io AI visibility tracking and GEO optimization platform.",
    openGraph: {
        title: "Terms of Service | AnswerScore.io",
        description: "Read the terms and conditions for using the AnswerScore.io AI visibility tracking and GEO optimization platform.",
        type: "website",
    },
};

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-background">
            <BreadcrumbSchema items={[
                { name: "Home", url: "https://answerscore.io" },
                { name: "Terms", url: "https://answerscore.io/terms" }
            ]} />
            {/* Navigation */}
            <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-semibold text-lg">AnswerScore.io</span>
                    </Link>
                    <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                        <Scale className="w-10 h-10 text-primary" />
                        <h1 className="font-serif text-4xl md:text-5xl font-bold">
                            Terms of Service
                        </h1>
                    </div>
                    <p className="text-muted-foreground">
                        Last Updated: January 27, 2026
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="pb-16 px-4">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Introduction */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Welcome to AnswerScore.io. By accessing or using our service, you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not access our service.
                        </p>
                    </div>

                    {/* Service Description */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <div className="flex items-center gap-2 mb-4">
                            <CheckCircle2 className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Service Description</h2>
                        </div>
                        <div className="space-y-3 text-muted-foreground">
                            <p>
                                AnswerScore.io is a free AI visibility tracking tool that helps brands and businesses monitor their presence in AI-powered search engines and chatbots (such as ChatGPT, Claude, Perplexity, and similar platforms).
                            </p>
                            <p>
                                Our service provides Generative Engine Optimization (GEO) scores and insights to help you understand how AI models perceive and represent your brand.
                            </p>
                        </div>
                    </div>

                    {/* Tool Limitations */}
                    <div className="glass rounded-2xl p-8 border border-primary/30 border-glow">
                        <div className="flex items-center gap-2 mb-4">
                            <AlertTriangle className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Important Tool Limitations and Disclaimers</h2>
                        </div>

                        <div className="space-y-4 text-muted-foreground">
                            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                                <h3 className="text-lg font-semibold text-foreground mb-2">1. No Guarantees of Accuracy</h3>
                                <p>
                                    GEO scores and visibility metrics are <strong className="text-foreground">estimates based on algorithmic analysis</strong>. They do not represent official scores from AI platforms and should be used as directional guidance only.
                                </p>
                            </div>

                            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                                <h3 className="text-lg font-semibold text-foreground mb-2">2. Results May Vary</h3>
                                <p>
                                    AI models continuously evolve, and their responses can vary based on:
                                </p>
                                <ul className="list-disc pl-6 mt-2 space-y-1">
                                    <li>Model updates and training data</li>
                                    <li>Query phrasing and context</li>
                                    <li>Geographic location and language</li>
                                    <li>Timing of the audit</li>
                                </ul>
                                <p className="mt-2">
                                    The same query may produce different results at different times or on different AI platforms.
                                </p>
                            </div>

                            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                                <h3 className="text-lg font-semibold text-foreground mb-2">3. Not Professional Advice</h3>
                                <p>
                                    Our tool provides informational insights only. It does <strong className="text-foreground">not constitute</strong>:
                                </p>
                                <ul className="list-disc pl-6 mt-2 space-y-1">
                                    <li>Professional marketing advice</li>
                                    <li>SEO consulting services</li>
                                    <li>Legal or compliance guidance</li>
                                    <li>Guarantees of improved visibility or business outcomes</li>
                                </ul>
                            </div>

                            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                                <h3 className="text-lg font-semibold text-foreground mb-2">4. Third-Party Platform Independence</h3>
                                <p>
                                    We are <strong className="text-foreground">not affiliated</strong> with OpenAI, Anthropic, Perplexity, Google, or any other AI platform provider. We do not have access to their internal ranking algorithms or training data.
                                </p>
                            </div>

                            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                                <h3 className="text-lg font-semibold text-foreground mb-2">5. No Liability for Decisions</h3>
                                <p>
                                    Any actions you take based on our GEO scores or recommendations are at your own risk. We are not responsible for business decisions, marketing strategies, or outcomes based on our tool's insights.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* User Accounts */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">User Accounts and Authentication</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>To use our service, you must:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Sign in using a supported OAuth provider (Google, GitHub, or Discord)</li>
                                <li>Provide accurate and current information</li>
                                <li>Maintain the security of your account credentials</li>
                                <li>Be at least 13 years of age</li>
                            </ul>
                            <p className="mt-4">
                                You are responsible for all activities that occur under your account. Notify us immediately if you suspect unauthorized access.
                            </p>
                        </div>
                    </div>

                    {/* Acceptable Use */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <div className="flex items-center gap-2 mb-4">
                            <Ban className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Acceptable Use Policy</h2>
                        </div>
                        <div className="space-y-3 text-muted-foreground">
                            <p>When using AnswerScore.io, you agree <strong className="text-foreground">NOT</strong> to:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Violate any applicable laws or regulations</li>
                                <li>Infringe on intellectual property rights of others</li>
                                <li>Transmit malware, viruses, or harmful code</li>
                                <li>Attempt to bypass security measures or rate limits</li>
                                <li>Use automated tools to scrape or abuse the service</li>
                                <li>Perform audits for illegal, fraudulent, or deceptive purposes</li>
                                <li>Impersonate others or provide false information</li>
                                <li>Interfere with other users' access to the service</li>
                            </ul>
                            <p className="mt-4">
                                We reserve the right to suspend or terminate accounts that violate this policy.
                            </p>
                        </div>
                    </div>

                    {/* Intellectual Property */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Intellectual Property Rights</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>
                                The AnswerScore.io service, including its design, code, algorithms, logos, and content, is owned by AnswerScore.io and protected by copyright, trademark, and other intellectual property laws.
                            </p>
                            <p className="mt-4">
                                <strong className="text-foreground">Your Data:</strong> You retain all rights to the brand names, URLs, and other information you submit for audits. We do not claim ownership of your data.
                            </p>
                            <p className="mt-4">
                                <strong className="text-foreground">Audit Results:</strong> GEO scores and reports generated by our tool are provided for your personal or business use. You may share and use these results, but you may not resell or redistribute our service.
                            </p>
                        </div>
                    </div>

                    {/* Service Availability */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Service Availability</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>
                                We strive to provide a reliable service, but we do not guarantee:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Uninterrupted or error-free operation</li>
                                <li>Availability at all times (we may perform maintenance)</li>
                                <li>Specific uptime guarantees</li>
                                <li>That defects will be corrected immediately</li>
                            </ul>
                            <p className="mt-4">
                                We reserve the right to modify, suspend, or discontinue the service (or any part thereof) at any time without notice.
                            </p>
                        </div>
                    </div>

                    {/* Third-Party Advertising */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Third-Party Advertising (Google AdSense)</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>
                                We use Google AdSense to display advertisements on our website. These ads help us provide our service for free.
                            </p>
                            <p className="mt-2">
                                By using our service, you acknowledge that:
                            </p>
                            <ul className="list-disc pl-6 mt-2 space-y-1">
                                <li>Third-party vendors (like Google) may use cookies to serve ads based on your browsing history</li>
                                <li>We do not control the content of these advertisements</li>
                                <li>You can opt out of personalized advertising via <a href="https://www.google.com/settings/ads" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google's Ads Settings</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Disclaimer of Warranties */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Disclaimer of Warranties</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p className="font-semibold text-foreground">
                                THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
                            </p>
                            <p className="mt-2">
                                We disclaim all warranties, including but not limited to:
                            </p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Merchantability</li>
                                <li>Fitness for a particular purpose</li>
                                <li>Non-infringement</li>
                                <li>Accuracy, reliability, or completeness of results</li>
                            </ul>
                        </div>
                    </div>

                    {/* Limitation of Liability */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p className="font-semibold text-foreground">
                                TO THE MAXIMUM EXTENT PERMITTED BY LAW, ANSWERSCORE.IO SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES.
                            </p>
                            <p className="mt-4">
                                This includes, but is not limited to, damages for:
                            </p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Loss of profits or revenue</li>
                                <li>Business interruption</li>
                                <li>Loss of data or information</li>
                                <li>Costs of substitute services</li>
                            </ul>
                            <p className="mt-4">
                                Our total liability shall not exceed the amount you paid us in the past 12 months (which is $0 for our free service).
                            </p>
                        </div>
                    </div>

                    {/* Indemnification */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Indemnification</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            You agree to indemnify and hold harmless AnswerScore.io, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from your use of the service or violation of these Terms.
                        </p>
                    </div>

                    {/* Changes to Terms */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Changes to These Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We reserve the right to modify these Terms at any time. We will notify users of material changes by updating the "Last Updated" date. Your continued use of the service after changes constitutes acceptance of the updated Terms.
                        </p>
                    </div>

                    {/* Termination */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Termination</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>
                                You may stop using our service at any time by signing out and discontinuing access.
                            </p>
                            <p className="mt-2">
                                We may suspend or terminate your access to the service at any time, without notice, for:
                            </p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Violation of these Terms</li>
                                <li>Fraudulent or illegal activity</li>
                                <li>Any reason at our sole discretion</li>
                            </ul>
                        </div>
                    </div>

                    {/* Governing Law */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions. Any disputes shall be resolved in the courts located in the United States.
                        </p>
                    </div>

                    {/* Contact */}
                    <div className="glass rounded-2xl p-8 border border-primary/30 border-glow">
                        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            If you have any questions about these Terms of Service, please contact us:
                        </p>
                        <div className="space-y-2 text-muted-foreground">
                            <p><strong className="text-foreground">Email:</strong> <a href="mailto:legal@answerscore.io" className="text-primary hover:underline">legal@answerscore.io</a></p>
                            <p><strong className="text-foreground">Website:</strong> <a href="https://answerscore.io" className="text-primary hover:underline">https://answerscore.io</a></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-4 border-t border-border/50">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                                <Sparkles className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <span className="font-semibold text-lg">AnswerScore.io</span>
                        </div>
                        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
                            <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
                            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
                            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
                        </nav>
                        <p className="text-sm text-muted-foreground">
                            © 2026 AnswerScore.io. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
