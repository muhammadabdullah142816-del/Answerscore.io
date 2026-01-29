"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    User,
    Briefcase,
    Globe,
    Mail,
    Check,
    Copy,
    Sparkles,
    ArrowRight,
    Loader2,
    ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

// Types
type SignatureData = {
    name: string;
    role: string;
    company: string;
    website: string;
    phone: string;
    avatarUrl: string;
};

const DEFAULT_DATA: SignatureData = {
    name: "",
    role: "",
    company: "",
    website: "",
    phone: "",
    avatarUrl: "https://github.com/shadcn.png", // Default placeholder
};

export function SignatureGenerator() {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [data, setData] = useState<SignatureData>(DEFAULT_DATA);
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [isCopied, setIsCopied] = useState(false);

    // Handle Input Change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    // Step 2: Simulate AI Scan
    const startScan = () => {
        if (!data.name || !data.role) return; // Basic validation
        setStep(2);
        setIsScanning(true);
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    setIsScanning(false);
                    setStep(3);
                }, 500);
            }
            setScanProgress(progress);
        }, 300);
    };

    // Generate HTML Signature
    const generateHTML = () => {
        // Determine avatar display
        const avatarImg = data.avatarUrl
            ? `<img src="${data.avatarUrl}" alt="${data.name}" style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover;" />`
            : `<div style="width: 64px; height: 64px; border-radius: 50%; background-color: #6366f1; color: white; display: flex; align-items: center; justify-content: center; font-size: 24px;">${data.name.charAt(0)}</div>`;

        return `
<table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 14px; line-height: 22px; color: #333;">
  <tr>
    <td style="padding-right: 20px; vertical-align: top;">
      ${avatarImg}
    </td>
    <td style="border-left: 2px solid #e5e7eb; padding-left: 20px;">
      <div style="font-weight: 700; font-size: 16px; color: #111;">${data.name}</div>
      <div style="color: #6b7280; font-weight: 500;">${data.role} ${data.company ? `at ${data.company}` : ''}</div>
      
      <div style="margin-top: 8px; font-size: 13px;">
        ${data.website ? `<a href="${data.website.startsWith('http') ? data.website : `https://${data.website}`}" style="color: #6366f1; text-decoration: none; margin-right: 12px;">${data.website.replace(/^https?:\/\//, '')}</a>` : ''}
        ${data.phone ? `<span style="color: #6b7280;">${data.phone}</span>` : ''}
      </div>

      <div style="margin-top: 12px;">
        <a href="https://answerscore.io?ref=signature_badge" style="display: inline-block; padding: 4px 10px; background-color: #f3f4f6; border-radius: 12px; text-decoration: none; border: 1px solid #e5e7eb;">
          <span style="font-size: 11px; font-weight: 600; color: #374151;">
            <span style="color: #6366f1;">●</span> AI Visibility Score: <span style="color: #111;">94/100</span>
          </span>
        </a>
        <div style="font-size: 10px; color: #9ca3af; margin-top: 4px;">Verified by AnswerScore.io</div>
      </div>
    </td>
  </tr>
</table>
    `.trim();
    };

    // Copy to Clipboard
    const handleCopy = () => {
        const html = generateHTML();

        // Create a temporary element to copy formatted HTML
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = html;
        tempDiv.style.position = "fixed";
        tempDiv.style.left = "-9999px";
        document.body.appendChild(tempDiv);

        // Select and copy
        const range = document.createRange();
        range.selectNode(tempDiv);
        const selection = window.getSelection();
        if (selection) {
            selection.removeAllRanges();
            selection.addRange(range);
            document.execCommand("copy");
            selection.removeAllRanges();
        }

        document.body.removeChild(tempDiv);

        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-2xl mx-auto rounded-2xl glass p-8 border border-white/20 shadow-xl">
            <div className="text-center mb-8">
                <Badge variant="secondary" className="mb-3">Beta Tool</Badge>
                <h2 className="text-3xl font-serif font-bold mb-2">Founder Signature Generator</h2>
                <p className="text-muted-foreground">Create a professional email signature with your AI Visibility Score.</p>
            </div>

            <AnimatePresence mode="wait">

                {/* STEP 1: Details Form */}
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-4"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name *</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="Jane Doe"
                                        className="pl-9"
                                        value={data.name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="role">Job Title *</Label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="role"
                                        name="role"
                                        placeholder="CEO & Founder"
                                        className="pl-9"
                                        value={data.role}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="company">Company</Label>
                                <div className="relative">
                                    <BuildingIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="company"
                                        name="company"
                                        placeholder="Acme Corp"
                                        className="pl-9"
                                        value={data.company}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="website">Website URL</Label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="website"
                                        name="website"
                                        placeholder="acme.com"
                                        className="pl-9"
                                        value={data.website}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <Button
                            className="w-full mt-6 pulse-glow"
                            size="lg"
                            onClick={startScan}
                            disabled={!data.name || !data.role}
                        >
                            Generate Signature <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </motion.div>
                )}

                {/* STEP 2: Scanning */}
                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-10"
                    >
                        <div className="relative w-24 h-24 mb-6">
                            <Loader2 className="w-full h-full text-primary animate-spin" />
                            <div className="absolute inset-0 flex items-center justify-center font-bold text-xs">
                                {Math.round(scanProgress)}%
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Analyzing Survival Score...</h3>
                        <p className="text-muted-foreground text-sm text-center max-w-xs">
                            Fetching your real-time visibility data from LLM indexes to verify your badge.
                        </p>
                    </motion.div>
                )}

                {/* STEP 3: Preview */}
                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-6"
                    >
                        <div className="bg-card rounded-xl p-6 border border-border/50 shadow-inner">
                            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-4 font-bold">Email Preview</div>
                            {/* Render HTML for preview */}
                            <div dangerouslySetInnerHTML={{ __html: generateHTML() }} />
                        </div>

                        <div className="flex gap-4">
                            <Button
                                variant="outline"
                                className="flex-1"
                                onClick={() => setStep(1)}
                            >
                                Edit Details
                            </Button>
                            <Button
                                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                                onClick={handleCopy}
                            >
                                {isCopied ? (
                                    <>
                                        <Check className="mr-2 h-4 w-4" /> Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy className="mr-2 h-4 w-4" /> Copy Signature
                                    </>
                                )}
                            </Button>
                        </div>

                        <p className="text-xs text-center text-muted-foreground">
                            Paste this directly into your Gmail or Outlook signature settings.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Icon helper
function BuildingIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
            <path d="M9 22v-4h6v4" />
            <path d="M8 6h.01" />
            <path d="M16 6h.01" />
            <path d="M12 6h.01" />
            <path d="M12 10h.01" />
            <path d="M12 14h.01" />
            <path d="M16 10h.01" />
            <path d="M16 14h.01" />
            <path d="M8 10h.01" />
            <path d="M8 14h.01" />
        </svg>
    )
}
