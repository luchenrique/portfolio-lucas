"use client";

import { cn } from "@/lib/utils";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";
import { ReactNode } from "react";

interface SectionProps {
    id: string;
    className?: string;
    children: ReactNode;
    title?: string;
    animation?: "left" | "right" | "bottom" | "fade" | "scale";
}

export default function Section({ id, className, children, title, animation = "bottom" }: SectionProps) {
    const { ref, isInView } = useInViewAnimation();

    const animationClasses = {
        left: "slide-in-left",
        right: "slide-in-right",
        bottom: "slide-in-bottom",
        fade: "fade-in",
        scale: "scale-in",
    };

    return (
        <section 
            ref={ref}
            id={id} 
            className={cn(
                "py-16 md:py-24",
                isInView && `animate-in ${animationClasses[animation]}`,
                className
            )}
        >
            <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                {title && (
                    <h2 className="text-3xl font-bold mb-8 md:mb-12 tracking-tight text-slate-100 flex items-center gap-4">
                        <span className="bg-emerald-500 w-2 h-8 rounded-full inline-block"></span>
                        {title}
                    </h2>
                )}
                {children}
            </div>
        </section>
    );
}
