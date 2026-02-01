"use client"

import { useState, useEffect } from "react"
import { signIn } from "next-auth/react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, ShieldCheck, AlertCircle } from "lucide-react"
import { GoogleIcon, GitHubIcon, DiscordIcon } from "./auth-icons"
import { useSearchParams } from "next/navigation"
import Link from "next/link"

export function SignInDialog() {
    const [isOpen, setIsOpen] = useState(false)
    const [isLoading, setIsLoading] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)
    const searchParams = useSearchParams()

    // Auto-open if redirected from sign up
    useEffect(() => {
        if (searchParams?.get("auth") === "signin") {
            setIsOpen(true)
        }
    }, [searchParams])

    const handleSignIn = async (provider: string, data?: any) => {
        setIsLoading(provider)
        setError(null)
        try {
            const result = await signIn(provider, {
                ...data,
                callbackUrl: "/",
                redirect: false
            }) as any

            if (result?.error) {
                setError("Invalid email or password.")
            } else {
                setIsOpen(false)
            }
        } catch (error) {
            console.error("Sign in error:", error)
            setError("Something went wrong. Please try again.")
        } finally {
            setIsLoading(null)
        }
    }

    // Determine if we should show a specific provider loading
    const isProviderLoading = (provider: string) => isLoading === provider
    // Disable all buttons if any is loading
    const isAnyLoading = isLoading !== null

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="bg-transparent hover:bg-white/10 transition-colors backdrop-blur-sm border-white/20">
                    Sign In
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl p-6">
                <DialogHeader className="space-y-3">
                    <DialogTitle className="text-2xl font-bold text-center tracking-tight">Welcome Back</DialogTitle>
                    <DialogDescription className="text-center text-muted-foreground/80 text-base">
                        Sign in to access your AI visibility dashboard
                    </DialogDescription>
                </DialogHeader>

                {error && (
                    <div className="flex items-center gap-2 p-3 text-sm text-red-400 bg-red-900/10 border border-red-900/20 rounded-lg animate-in fade-in slide-in-from-top-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <p>{error}</p>
                    </div>
                )}

                <div className="flex flex-col gap-3 mt-4">
                    {/* Credentials Form */}
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault()
                            const target = e.target as typeof e.target & {
                                email: { value: string }
                                password: { value: string }
                            }
                            handleSignIn("credentials", {
                                email: target.email.value,
                                password: target.password.value
                            })
                        }}
                        className="space-y-3 mb-2"
                    >
                        <Input
                            name="email"
                            type="email"
                            placeholder="Email address"
                            required
                            className="bg-white/5 border-white/10 h-11"
                        />
                        <Input
                            name="password"
                            type="password"
                            placeholder="Password"
                            required
                            className="bg-white/5 border-white/10 h-11"
                        />
                        <Button
                            type="submit"
                            className="w-full h-11 font-bold"
                            disabled={isAnyLoading}
                        >
                            {isProviderLoading("credentials") ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                    </form>

                    <div className="relative my-2">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/5" />
                        </div>
                        <div className="relative flex justify-center text-[10px] uppercase tracking-widest text-muted-foreground/50">
                            <span className="bg-[#0a0a0a] px-2">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        {/* Google Sign In */}
                        <Button
                            variant="outline"
                            className="h-12 border-white/10 hover:bg-white/5"
                            onClick={() => handleSignIn("google")}
                            disabled={isAnyLoading}
                        >
                            <GoogleIcon className="w-5 h-5" />
                        </Button>

                        {/* GitHub Sign In */}
                        <Button
                            variant="outline"
                            className="h-12 border-white/10 hover:bg-white/5"
                            onClick={() => handleSignIn("github")}
                            disabled={isAnyLoading}
                        >
                            <GitHubIcon className="w-5 h-5" />
                        </Button>

                        {/* Discord Sign In */}
                        <Button
                            variant="outline"
                            className="h-12 border-white/10 hover:bg-white/5"
                            onClick={() => handleSignIn("discord")}
                            disabled={isAnyLoading}
                        >
                            <DiscordIcon className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                <div className="mt-6 flex flex-col items-center gap-3">
                    <p className="text-sm text-muted-foreground/60">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-primary font-bold hover:underline" onClick={() => setIsOpen(false)}>
                            Sign Up
                        </Link>
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Secure authentication powered by NextAuth.js</span>
                    </div>
                    <p className="text-[10px] text-center text-muted-foreground/40 max-w-[200px]">
                        By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    )
}
