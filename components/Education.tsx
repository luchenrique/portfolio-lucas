"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/lib/data";
import Section from "./Section";
import AnimatedItem from "./AnimatedItem";

export default function Education() {
    const { language } = useLanguage();
    const tNav = portfolioData[language].nav;
    const education = portfolioData[language].education;

    return (
        <Section id="education" title={tNav.education}>
            <div className="space-y-8">
                {education.map((edu, index) => (
                    <AnimatedItem key={index} animation="left" delay={index * 100}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-900 pb-8 last:border-0 last:pb-0">
                            <div>
                                <h3 className="text-lg font-bold text-slate-100 mb-1">
                                    {edu.degree}
                                </h3>
                                <p className="text-emerald-400 font-medium mb-1">
                                    {edu.institution}
                                </p>
                                {edu.location && (
                                    <p className="text-sm text-slate-500">{edu.location}</p>
                                )}
                            </div>
                            <div className="mt-2 md:mt-0">
                                <span className="inline-block px-3 py-1 bg-slate-800 text-slate-300 text-xs font-mono rounded-full border border-slate-700">
                                    {edu.period}
                                </span>
                            </div>
                        </div>
                    </AnimatedItem>
                ))}
            </div>
        </Section>
    );
}
