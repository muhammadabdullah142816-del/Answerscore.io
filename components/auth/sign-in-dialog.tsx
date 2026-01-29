"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2, ShieldCheck, AlertCircle } from "lucide-react"
import { GoogleIcon, GitHubIcon, DiscordIcon } from "./auth-icons"

export function SignInDialog() {
    const [isOpen, setIsOpen] = useState(false)
    const [isLoading, setIsLoading] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleSignIn = async (provider: string) => {
        setIsLoading(provider)
        setError(null)
        try {
            await signIn(provider, { callbackUrl: "/" })
        } catch (error) {
            console.error("Sign in error:", error)
            setError("Something went wrong. Please try again.")
        } finally {
            // Note: We don't reset loading immediately if successful because of redirect,
            // but if it fails (or we're in a specific mode), we might want to.
            // For now, let's reset it after a delay if redirect doesn't happen quickly
            // or if we catch an error.
            setTimeout(() => setIsLoading(null), 3000)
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
                    {/* Google Sign In */}
                    <Button
                        variant="outline"
                        className="w-full h-12 text-base font-medium relative overflow-hidden group hover:bg-white/5 border-white/10 transition-all duration-300"
                        onClick={() => handleSignIn("google")}
                        disabled={isAnyLoading}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        {isProviderLoading("google") ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <GoogleIcon className="w-5 h-5 mr-3" />
                                Continue with Google
                            </>
                        )}
                    </Button>

                    {/* GitHub Sign In */}
                    <Button
                        variant="outline"
                        className="w-full h-12 text-base font-medium relative overflow-hidden group hover:bg-white/5 border-white/10 transition-all duration-300"
                        onClick={() => handleSignIn("github")}
                        disabled={isAnyLoading}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        {isProviderLoading("github") ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <GitHubIcon className="w-5 h-5 mr-3" />
                                Continue with GitHub
                            </>
                        )}
                    </Button>

                    {/* Discord Sign In */}
                    <Button
                        variant="outline"
                        className="w-full h-12 text-base font-medium relative overflow-hidden group hover:bg-white/5 border-white/10 transition-all duration-300"
                        onClick={() => handleSignIn("discord")}
                        disabled={isAnyLoading}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        {isProviderLoading("discord") ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <DiscordIcon className="w-5 h-5 mr-3" />
                                Continue with Discord
                            </>
                        )}
                    </Button>
                </div>

                <div className="mt-6 flex flex-col items-center gap-3">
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
