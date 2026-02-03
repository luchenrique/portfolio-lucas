"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function Header() {
    const { language, toggleLanguage } = useLanguage();
    const t = portfolioData[language].nav;
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: t.about, href: "#about" },
        { name: t.experience, href: "#experience" },
        { name: t.projects, href: "#projects" },
        { name: t.education, href: "#education" },
        { name: t.certificates, href: "#certificates" },
        { name: t.contact, href: "#contact" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-slate-950/80 backdrop-blur-md border-slate-800 py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center max-w-5xl">
                <div className="text-xl font-bold tracking-tighter text-slate-100">
                    LH<span className="text-emerald-500">.</span>
                </div>

                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <button
                    onClick={toggleLanguage}
                    className="px-3 py-1 rounded-full border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-300 hover:border-emerald-500 hover:text-emerald-400 transition-all"
                >
                    {language === "pt" ? "EN" : "PT"}
                </button>
            </div>
        </header>
    );
}
