"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/lib/data";
import Section from "./Section";
import AnimatedItem from "./AnimatedItem";
import { ExternalLink, Award } from "lucide-react";

export default function Certificates() {
    const { language } = useLanguage();
    const tNav = portfolioData[language].nav;
    const certificates = portfolioData[language].certificates;

    return (
        <Section id="certificates" title={tNav.certificates}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {certificates.map((cert, index) => (
                    <AnimatedItem key={index} animation="scale" delay={index * 80}>
                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-4 bg-slate-900 border border-slate-800 rounded hover:border-emerald-500/50 hover:bg-slate-800/50 transition-all flex flex-col justify-between h-full"
                        >
                            <div className="mb-4">
                                <Award className="text-emerald-500 mb-3 group-hover:scale-110 transition-transform" size={24} />
                                <h3 className="font-semibold text-slate-200 text-sm mb-1 group-hover:text-emerald-400 transition-colors">
                                    {cert.name}
                                </h3>
                                <p className="text-xs text-slate-500">
                                    {cert.issuer}
                                </p>
                            </div>
                            <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-800/50">
                                <span className="text-xs font-mono text-slate-600">
                                    {cert.year}
                                </span>
                                <ExternalLink size={14} className="text-slate-600 group-hover:text-slate-300" />
                            </div>
                        </a>
                    </AnimatedItem>
                ))}
            </div>
        </Section>
    );
}
