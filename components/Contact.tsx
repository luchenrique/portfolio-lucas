"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/lib/data";
import Section from "./Section";
import AnimatedItem from "./AnimatedItem";

export default function Contact() {
    const { language } = useLanguage();
    const tNav = portfolioData[language].nav;
    const contact = portfolioData[language].contact;

    return (
        <Section id="contact" title={tNav.contact}>
            <div className="flex flex-col items-center text-center py-10">
                <AnimatedItem animation="fade">
                    <h3 className="text-4xl font-bold text-slate-100 mb-6">
                        {contact.title}
                    </h3>
                </AnimatedItem>
                <AnimatedItem animation="fade" delay={100}>
                    <p className="text-slate-400 mb-8 max-w-lg">
                        {contact.description}
                    </p>
                </AnimatedItem>

                <AnimatedItem animation="scale" delay={200}>
                    <div className="flex gap-6">
                        {contact.socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 border border-emerald-500 text-emerald-500 rounded font-medium hover:bg-emerald-500/10 transition-colors"
                            >
                                {social.name}
                            </a>
                        ))}
                    </div>
                </AnimatedItem>

                <footer className="mt-20 pt-10 border-t border-slate-900 w-full text-center text-slate-600 text-sm">
                    <p>© {new Date().getFullYear()} Lucas Henrique. Built with Next.js & Tailwind.</p>
                </footer>
            </div>
        </Section>
    );
}
