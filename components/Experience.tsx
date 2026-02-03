"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/lib/data";
import Section from "./Section";
import AnimatedItem from "./AnimatedItem";

export default function Experience() {
    const { language } = useLanguage();
    const tNav = portfolioData[language].nav;
    const experiences = portfolioData[language].experience;

    return (
        <Section id="experience" title={tNav.experience}>
            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <AnimatedItem key={index} animation="bottom" delay={index * 100}>
                        <div className="group relative border-l border-slate-800 pl-8 ml-2 md:ml-4">
                            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-800 group-hover:bg-emerald-500 transition-colors"></div>

                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-4">
                                <h3 className="text-xl font-semibold text-slate-100">{exp.role}</h3>
                                <span className="text-sm font-mono text-slate-500">{exp.period}</span>
                            </div>

                            <div className="mb-4 text-emerald-400 font-medium">
                                {exp.company} <span className="text-slate-600 px-2">•</span> <span className="text-slate-500 font-normal text-sm">{exp.duration}</span>
                            </div>

                            <ul className="space-y-3">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="text-slate-400 leading-relaxed text-sm md:text-base flex items-start gap-4">
                                        <span className="mt-2 w-1.5 h-1.5 bg-slate-700 rounded-full shrink-0 group-hover:bg-emerald-500/50 transition-colors"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </AnimatedItem>
                ))}
            </div>
        </Section>
    );
}
