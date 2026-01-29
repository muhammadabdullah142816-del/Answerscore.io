"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type EyeProtectionContextType = {
    isEnabled: boolean;
    toggle: () => void;
};

const EyeProtectionContext = createContext<EyeProtectionContextType | undefined>(undefined);

export function EyeProtectionProvider({ children }: { children: React.ReactNode }) {
    const [isEnabled, setIsEnabled] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem("eye-protection-mode");
        if (saved === "true") {
            setIsEnabled(true);
            document.body.classList.add("eye-protection");
        }
    }, []);

    const toggle = () => {
        const newState = !isEnabled;
        setIsEnabled(newState);
        localStorage.setItem("eye-protection-mode", String(newState));

        if (newState) {
            document.body.classList.add("eye-protection");
        } else {
            document.body.classList.remove("eye-protection");
        }
    };

    // Avoid hydration mismatch by rendering children only after mount, 
    // or accept the initial flash if acceptable (better to just return children and handle class in useEffect for body)
    // For the provider context, it's safe to always return context.

    return (
        <EyeProtectionContext.Provider value={{ isEnabled, toggle }}>
            {children}
        </EyeProtectionContext.Provider>
    );
}

export function useEyeProtection() {
    const context = useContext(EyeProtectionContext);
    if (context === undefined) {
        throw new Error("useEyeProtection must be used within an EyeProtectionProvider");
    }
    return context;
}
