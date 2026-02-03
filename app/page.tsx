"use client";

import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="bg-slate-950 min-h-screen relative selection:bg-emerald-500/30 selection:text-emerald-300">
      <Header />
      <div className="flex flex-col">
        <About />
        <Experience />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
      </div>
    </main>
  );
}
