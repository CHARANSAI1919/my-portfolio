"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, Layers } from "lucide-react";
import { projects } from "@/lib/data";

const categories = ["All", "AI / ML", "Computer Vision", "LLM / RAG", "Research"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter((project) => 
    activeCategory === "All" || project.category.includes(activeCategory)
  );

  return (
    <section id="projects" className="py-40 px-6 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
             <Layers size={14} /> My Creative Archive
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Selected Projects</h2>
          
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? "bg-primary text-black shadow-[0_0_15px_rgba(0,242,255,0.4)]" 
                    : "glass text-foreground/60 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
           layout
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                className="glass rounded-3xl overflow-hidden flex flex-col group border-transparent hover:border-primary/20 transition-all border-2"
              >
                <div className="relative aspect-video overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                   {/* Placeholder for project image */}
                   <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                      <Layers className="text-primary/20" size={64} />
                   </div>
                   <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 rounded-full glass border-primary/30 text-[10px] font-bold text-primary uppercase tracking-tighter">
                         {project.category}
                      </span>
                   </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-mono text-foreground/40 bg-white/5 px-2 py-1 rounded border border-white/5">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex gap-4">
                    <a href={project.github} className="flex-1 py-3 glass rounded-xl flex items-center justify-center gap-2 text-sm font-bold hover:bg-white/5 transition-all">
                      <GitBranch size={16} /> GitHub
                    </a>
                    <a href={project.link} className="w-12 h-12 glass rounded-xl flex items-center justify-center text-primary hover:bg-primary hover:text-black transition-all">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
