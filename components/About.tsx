"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/lib/data";
import Section from "./Section";
import AnimatedItem from "./AnimatedItem";
import { MapPin } from "lucide-react";

export default function About() {
    const { language } = useLanguage();
    const t = portfolioData[language].hero;

    return (
        <Section id="about" className="pt-32 md:pt-48 pb-20" animation="fade">
            <div className="flex flex-col gap-6">
                <AnimatedItem animation="bottom">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-100">
                        {t.name}
                    </h1>
                </AnimatedItem>
                <AnimatedItem animation="bottom" delay={100}>
                    <h2 className="text-2xl md:text-3xl font-medium text-slate-400">
                        {t.role}
                    </h2>
                </AnimatedItem>
                <AnimatedItem animation="bottom" delay={200}>
                    <p className="text-xl text-slate-500 max-w-2xl">
                        {t.subRole}
                    </p>
                </AnimatedItem>

                <AnimatedItem animation="left" delay={300}>
                    <div className="flex items-center gap-2 text-slate-500 mt-2">
                        <MapPin size={18} />
                        <span>{t.location}</span>
                    </div>
                </AnimatedItem>

                <AnimatedItem animation="fade" delay={400}>
                    <p className="text-lg text-slate-400 mt-6 max-w-2xl leading-relaxed">
                        {t.description}
                    </p>
                </AnimatedItem>

                <div className="flex flex-wrap gap-3 mt-8">
                    {t.techs.map((tech, index) => (
                        <AnimatedItem key={tech} animation="scale" delay={500 + index * 50}>
                            <span className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-md text-slate-300 text-sm font-medium hover:border-emerald-500/50 hover:text-emerald-400 transition-colors cursor-default">
                                {tech}
                            </span>
                        </AnimatedItem>
                    ))}
                </div>
            </div>
        </Section>
    );
}
