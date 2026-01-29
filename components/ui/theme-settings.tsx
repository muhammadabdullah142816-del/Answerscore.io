"use client";

import { useTheme } from "next-themes";
import { useEyeProtection } from "@/components/providers/eye-protection-provider";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Sun, Moon, Eye, Laptop, Check } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeSettings() {
    const { setTheme, theme } = useTheme();
    const { isEnabled: isEyeProtectionEnabled, toggle: toggleEyeProtection } = useEyeProtection();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={() => setTheme("light")} className="justify-between">
                    <div className="flex items-center gap-2">
                        <Sun className="h-4 w-4" /> Light
                    </div>
                    {theme === "light" && <Check className="h-4 w-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setTheme("dark")} className="justify-between">
                    <div className="flex items-center gap-2">
                        <Moon className="h-4 w-4" /> Dark
                    </div>
                    {theme === "dark" && <Check className="h-4 w-4" />}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setTheme("system")} className="justify-between">
                    <div className="flex items-center gap-2">
                        <Laptop className="h-4 w-4" /> System
                    </div>
                    {theme === "system" && <Check className="h-4 w-4" />}
                </DropdownMenuItem>

                <DropdownMenuSeparator />
                <DropdownMenuLabel>Reading Comfort</DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={toggleEyeProtection} className="justify-between cursor-pointer">
                    <div className="flex items-center gap-2">
                        <Eye className={`h-4 w-4 ${isEyeProtectionEnabled ? "text-primary" : "text-muted-foreground"}`} />
                        <span>Eye Protection</span>
                    </div>
                    {isEyeProtectionEnabled && <Check className="h-4 w-4" />}
                </DropdownMenuItem>

            </DropdownMenuContent>
        </DropdownMenu>
    );
}
