"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Sparkles, ArrowRight, Loader2, ShieldCheck, Mail, Lock, User, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function SignupPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || "Something went wrong")
            }

            // Success - redirect to home or show sign in dialog
            router.push("/?auth=signin")
        } catch (err: any) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-4">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/30 blur-[120px] rounded-full animate-pulse delay-700" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-lg z-10"
            >
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Sparkles className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <span className="font-bold text-2xl tracking-tighter uppercase italic">AnswerScore<span className="text-primary">.io</span></span>
                    </Link>
                    <h1 className="text-4xl font-black uppercase tracking-tighter mb-2 italic">Create Account</h1>
                    <p className="text-muted-foreground">Join the elite brands optimizing for the AI-first world.</p>
                </div>

                <Card className="p-8 border-white/10 bg-black/40 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <ShieldCheck className="w-32 h-32" />
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 p-4 mb-6 text-sm text-red-100 bg-red-500/10 border border-red-500/20 rounded-xl"
                        >
                            <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
                            <p>{error}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    name="name"
                                    required
                                    placeholder="John Doe"
                                    className="pl-12 h-12 bg-white/5 border-white/10 focus:border-primary/50 transition-all rounded-xl"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    name="email"
                                    required
                                    type="email"
                                    placeholder="name@company.com"
                                    className="pl-12 h-12 bg-white/5 border-white/10 focus:border-primary/50 transition-all rounded-xl"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Secure Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    name="password"
                                    required
                                    type="password"
                                    placeholder="••••••••"
                                    className="pl-12 h-12 bg-white/5 border-white/10 focus:border-primary/50 transition-all rounded-xl"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <Button
                            disabled={isLoading}
                            className="w-full h-14 mt-4 text-base font-bold uppercase tracking-widest group relative overflow-hidden rounded-xl"
                            asChild
                        >
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                transition={{ duration: 0.2 }}
                                disabled={isLoading}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary group-hover:scale-105 transition-transform duration-500" />
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            Start Your Audit <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </span>
                            </motion.button>
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-sm text-muted-foreground mb-4">
                            Already have an account?{" "}
                            <Link href="/?auth=signin" className="text-primary hover:underline font-bold">
                                Sign In
                            </Link>
                        </p>
                        <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground/40 uppercase tracking-[0.2em]">
                            <ShieldCheck className="w-3 h-3" />
                            Secure ISO-27001 Compliant Auth
                        </div>
                    </div>
                </Card>

                <p className="mt-8 text-center text-[10px] text-muted-foreground/30 uppercase tracking-widest px-8">
                    By continuing, you agree to AnswerScore's system-level protocols and machine-learning privacy standards.
                </p>
            </motion.div>
        </main>
    )
}
