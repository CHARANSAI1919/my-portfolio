"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Brain, Sparkles, Database, Globe, Wrench } from "lucide-react";
import { skillCategories } from "@/lib/data";

const categoryIcons: Record<string, any> = {
  "Programming Languages": <Terminal size={18} />,
  "AI & Machine Learning": <Brain size={18} />,
  "Agentic AI & LLM": <Sparkles size={18} />,
  "AI Systems & Engineering": <Database size={18} />,
  "Web & Database": <Globe size={18} />,
  "Cloud & Tools": <Wrench size={18} />,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].name);

  return (
    <section id="skills" className="py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">Technical Arsenal</h2>
          <p className="text-foreground/50 max-w-2xl mx-auto">
            A comprehensive suite of tools and technologies I use to build intelligent systems.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Side Tabs */}
          <div className="lg:w-1/3 flex flex-col gap-3">
            {skillCategories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveTab(cat.name)}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all border ${
                  activeTab === cat.name
                    ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(0,242,255,0.1)]"
                    : "glass border-transparent hover:border-white/10"
                }`}
              >
                <div className={`${activeTab === cat.name ? "text-primary" : "text-foreground/40"}`}>
                  {categoryIcons[cat.name] || <Terminal size={18} />}
                </div>
                <span className={`font-semibold ${activeTab === cat.name ? "text-primary" : "text-foreground/60"}`}>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>

          {/* Skills Display */}
          <div className="lg:w-2/3 glass p-10 rounded-3xl min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {skillCategories.find(c => c.name === activeTab)?.skills.map((skill, idx) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                    <span className="font-medium text-foreground/80 group-hover:text-foreground">{skill}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
