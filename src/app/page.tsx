import React from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import ResearchAchievements from "@/components/ResearchAchievements";
import CurrentlyLearning from "@/components/CurrentlyLearning";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <div className="relative z-10 space-y-12 pb-24">
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <ResearchAchievements />
        <CurrentlyLearning />
        <Contact />
      </div>
    </main>
  );
}
