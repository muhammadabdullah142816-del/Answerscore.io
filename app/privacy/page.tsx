import { Sparkles, Shield, Cookie, Database, UserCheck } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

import { BreadcrumbSchema } from "@/components/seo/advanced-schemas";

export const metadata: Metadata = {
    title: "Privacy Policy | AnswerScore.io",
    description: "Learn how AnswerScore.io handles your data and protects your privacy while tracking AI visibility and GEO scores.",
    openGraph: {
        title: "Privacy Policy | AnswerScore.io",
        description: "Learn how AnswerScore.io handles your data and protects your privacy while tracking AI visibility and GEO scores.",
        type: "website",
    },
};

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-background">
            <BreadcrumbSchema items={[
                { name: "Home", url: "https://answerscore.io" },
                { name: "Privacy", url: "https://answerscore.io/privacy" }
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
                        <Shield className="w-10 h-10 text-primary" />
                        <h1 className="font-serif text-4xl md:text-5xl font-bold">
                            Privacy Policy
                        </h1>
                    </div>
                    <p className="text-muted-foreground">
                        Last Updated: January 27, 2026
                    </p>
                </div>
            </section>

            {/* Content wrapped in article for machine extraction */}
            <article className="pb-16 px-4" aria-labelledby="privacy-policy-heading">
                <header className="max-w-4xl mx-auto mb-12 hidden">
                    <h2 id="privacy-policy-heading">AnswerScore.io Privacy Policy</h2>
                </header>
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* ... (rest of the content) */}
                    {/* Introduction */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            At AnswerScore.io, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our AI visibility tracking service.
                        </p>
                    </div>

                    {/* Information We Collect */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <div className="flex items-center gap-2 mb-4">
                            <Database className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Information We Collect</h2>
                        </div>

                        <div className="space-y-4 text-muted-foreground">
                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">1. Personal Information</h3>
                                <p>When you sign in using OAuth providers (Google, GitHub, Discord), we collect:</p>
                                <ul className="list-disc pl-6 mt-2 space-y-1">
                                    <li>Your name</li>
                                    <li>Email address</li>
                                    <li>Profile picture (avatar)</li>
                                    <li>OAuth provider user ID</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">2. Audit Data</h3>
                                <p>When you perform visibility audits, we collect:</p>
                                <ul className="list-disc pl-6 mt-2 space-y-1">
                                    <li>Brand names or website URLs you search</li>
                                    <li>Audit results and GEO scores</li>
                                    <li>Timestamps of audits</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">3. Automatically Collected Information</h3>
                                <p>We automatically collect certain information when you visit our site:</p>
                                <ul className="list-disc pl-6 mt-2 space-y-1">
                                    <li>IP address</li>
                                    <li>Browser type and version</li>
                                    <li>Device information</li>
                                    <li>Pages visited and time spent</li>
                                    <li>Referring website</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* How We Use Your Information */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <div className="flex items-center gap-2 mb-4">
                            <UserCheck className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">How We Use Your Information</h2>
                        </div>

                        <div className="space-y-3 text-muted-foreground">
                            <p>We use the collected information for the following purposes:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong className="text-foreground">Authentication:</strong> To provide secure sign-in and session management</li>
                                <li><strong className="text-foreground">Service Delivery:</strong> To perform AI visibility audits and calculate GEO scores</li>
                                <li><strong className="text-foreground">Personalization:</strong> To save your audit history and preferences</li>
                                <li><strong className="text-foreground">Analytics:</strong> To understand how users interact with our service and improve performance</li>
                                <li><strong className="text-foreground">Communication:</strong> To send service-related notifications (if you opt in)</li>
                                <li><strong className="text-foreground">Legal Compliance:</strong> To comply with applicable laws and regulations</li>
                            </ul>
                        </div>
                    </div>

                    {/* Cookies and Tracking */}
                    <div className="glass rounded-2xl p-8 border border-primary/30 border-glow">
                        <div className="flex items-center gap-2 mb-4">
                            <Cookie className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Cookies and Tracking Technologies</h2>
                        </div>

                        <div className="space-y-4 text-muted-foreground">
                            <h3 className="text-lg font-semibold text-foreground">What Are Cookies?</h3>
                            <p>
                                Cookies are small text files stored on your device that help us provide and improve our service. We use both session cookies (deleted when you close your browser) and persistent cookies (remain until deleted or expired).
                            </p>

                            <h3 className="text-lg font-semibold text-foreground mt-4">Types of Cookies We Use:</h3>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong className="text-foreground">Essential Cookies:</strong> Required for authentication and core functionality</li>
                                <li><strong className="text-foreground">Analytics Cookies:</strong> Help us understand site usage and performance</li>
                                <li><strong className="text-foreground">Advertising Cookies (Google AdSense):</strong> Display relevant ads to support our free service</li>
                            </ul>

                            <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                                <h3 className="text-lg font-semibold text-foreground mb-2">Google AdSense</h3>
                                <p>
                                    We use Google AdSense to display advertisements. Google may use cookies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google's Ads Settings</a>.
                                </p>
                            </div>

                            <h3 className="text-lg font-semibold text-foreground mt-4">Managing Cookies:</h3>
                            <p>
                                You can control cookies through your browser settings. However, disabling certain cookies may limit some features of our service, particularly authentication and session management.
                            </p>
                        </div>
                    </div>

                    {/* Third-Party Services */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Third-Party Services</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>We integrate with the following third-party services:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong className="text-foreground">OAuth Providers (Google, GitHub, Discord):</strong> For authentication</li>
                                <li><strong className="text-foreground">Google AdSense:</strong> For displaying advertisements</li>
                                <li><strong className="text-foreground">Vercel Analytics:</strong> For website performance monitoring</li>
                            </ul>
                            <p className="mt-4">
                                Each third-party service has its own privacy policy governing how they use your data. We recommend reviewing their policies:
                            </p>
                            <ul className="list-disc pl-6 space-y-1 mt-2">
                                <li><a href="https://policies.google.com/privacy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
                                <li><a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GitHub Privacy Statement</a></li>
                                <li><a href="https://discord.com/privacy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Discord Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Data Security */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Data Security</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We implement industry-standard security measures to protect your personal information, including encryption in transit (HTTPS), secure authentication tokens, and access controls. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </div>

                    {/* Data Retention */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Data Retention</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>We retain your information for as long as necessary to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Provide our services</li>
                                <li>Comply with legal obligations</li>
                                <li>Resolve disputes and enforce agreements</li>
                            </ul>
                            <p className="mt-4">
                                When you sign out or request deletion of your account, we will delete or anonymize your personal information within 30 days, except where retention is required by law.
                            </p>
                        </div>
                    </div>

                    {/* Your Rights */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Your Privacy Rights</h2>
                        <div className="space-y-3 text-muted-foreground">
                            <p>Depending on your location, you may have the following rights:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong className="text-foreground">Access:</strong> Request a copy of your personal data</li>
                                <li><strong className="text-foreground">Correction:</strong> Request correction of inaccurate data</li>
                                <li><strong className="text-foreground">Deletion:</strong> Request deletion of your personal data</li>
                                <li><strong className="text-foreground">Opt-Out:</strong> Opt out of marketing communications</li>
                                <li><strong className="text-foreground">Data Portability:</strong> Request your data in a portable format</li>
                            </ul>
                            <p className="mt-4">
                                To exercise these rights, please contact us at <a href="mailto:privacy@answerscore.io" className="text-primary hover:underline">privacy@answerscore.io</a>
                            </p>
                        </div>
                    </div>

                    {/* Children's Privacy */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately at <a href="mailto:privacy@answerscore.io" className="text-primary hover:underline">privacy@answerscore.io</a>.
                        </p>
                    </div>

                    {/* Changes to Policy */}
                    <div className="glass rounded-2xl p-8 border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">Changes to This Privacy Policy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you to review this Privacy Policy periodically.
                        </p>
                    </div>

                    {/* Contact */}
                    <div className="glass rounded-2xl p-8 border border-primary/30 border-glow">
                        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
                        </p>
                        <div className="space-y-2 text-muted-foreground">
                            <p><strong className="text-foreground">Email:</strong> <a href="mailto:privacy@answerscore.io" className="text-primary hover:underline">privacy@answerscore.io</a></p>
                            <p><strong className="text-foreground">Website:</strong> <a href="https://answerscore.io" className="text-primary hover:underline">https://answerscore.io</a></p>
                        </div>
                    </div>
                </div>
            </article>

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
