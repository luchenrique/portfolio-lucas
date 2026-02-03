"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/lib/data";
import Section from "./Section";
import AnimatedItem from "./AnimatedItem";
import { Folder, Github } from "lucide-react";

export default function Projects() {
    const { language } = useLanguage();
    const tNav = portfolioData[language].nav;
    const projects = portfolioData[language].projects;

    return (
        <Section id="projects" title={tNav.projects}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <AnimatedItem key={index} animation="scale" delay={index * 100}>
                        <div className="group bg-slate-900/50 border border-slate-800 p-6 rounded-lg hover:border-emerald-500/30 hover:bg-slate-900 transition-all duration-300 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-6">
                                <Folder size={40} className="text-emerald-500" />
                                <div className="flex gap-4">
                                    {/* Assuming links would exist in future, currently placeholders or derived from context if available */}
                                    <Github size={20} className="text-slate-500 hover:text-slate-300 cursor-pointer" />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">
                                {project.title}
                            </h3>
                            <span className="text-xs font-mono text-emerald-500/80 mb-4 block">
                                {project.type}
                            </span>

                            <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.techs.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-2 py-1 text-xs font-medium text-slate-300 bg-slate-800 rounded"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </AnimatedItem>
                ))}
            </div>
        </Section>
    );
}
