"use client";

import { cn } from "@/lib/utils";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";
import { ReactNode } from "react";

interface AnimatedItemProps {
    children: ReactNode;
    className?: string;
    animation?: "left" | "right" | "bottom" | "fade" | "scale";
    delay?: number;
}

export default function AnimatedItem({ 
    children, 
    className, 
    animation = "bottom",
    delay = 0
}: AnimatedItemProps) {
    const { ref, isInView } = useInViewAnimation();

    const animationClasses = {
        left: "slide-in-left",
        right: "slide-in-right",
        bottom: "slide-in-bottom",
        fade: "fade-in",
        scale: "scale-in",
    };

    return (
        <div
            ref={ref}
            className={cn(
                "transition-all",
                isInView && `animate-in ${animationClasses[animation]}`,
                className
            )}
            style={{
                animationDelay: isInView ? `${delay}ms` : "0ms",
            }}
        >
            {children}
        </div>
    );
}
