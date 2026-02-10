"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Zap, Menu, X } from "lucide-react";
import { ThemeSettings } from "@/components/ui/theme-settings";
import { UserMenu } from "@/components/auth/user-menu";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Nav({ session }: { session: any }) {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { href: "/tools/traffic-estimator", label: "Estimator", icon: <Zap className="h-3 w-3" /> },
        { href: "/tools", label: "GEO_TOOLS", icon: <Sparkles className="h-3 w-3" />, primary: true },
        { href: "/leaderboard", label: "Leaderboard" },
        { href: "/glossary", label: "Glossary" },
        { href: "/blog", label: "Intelligence", badge: true },
    ];

    return (
        <nav className="sticky top-0 z-50 glass-strong border-b border-border/50">
            <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="font-black text-xl tracking-tighter uppercase italic">
                        AnswerScore<span className="text-primary italic">.io</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={
                                link.primary
                                    ? "px-4 py-2 bg-primary text-background hover:bg-foreground hover:text-primary transition-all flex items-center gap-2 shadow-[4px_4px_0px_rgba(var(--primary),0.2)]"
                                    : "text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group/nav"
                            }
                        >
                            {link.icon && <span className={link.primary ? "" : "opacity-30 group-hover/nav:opacity-100 transition-opacity"}>{link.icon}</span>}
                            {link.badge && (
                                <div className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </div>
                            )}
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success border border-success/20 text-[10px] font-black uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                        AI-Ready
                    </div>
                    <ThemeSettings />
                    <div className="hidden sm:block">
                        {session ? <UserMenu /> : <SignInDialog />}
                    </div>

                    {/* Mobile Toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </Button>
                </div>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border/50 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center justify-between p-4 font-black uppercase tracking-widest text-sm border-2 ${link.primary
                                        ? "bg-primary text-background border-primary"
                                        : "border-foreground/5 hover:border-primary/30"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        {link.icon}
                                        {link.label}
                                    </div>
                                    <Sparkles className="h-4 w-4 opacity-20" />
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-foreground/10 flex items-center justify-between">
                                {session ? <UserMenu /> : <SignInDialog />}
                                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success border border-success/20 text-[9px] font-black uppercase">
                                    <span className="w-1 h-1 rounded-full bg-success animate-pulse" />
                                    AI System Active
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
