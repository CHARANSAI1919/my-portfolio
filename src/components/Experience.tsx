"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="flex items-center gap-4 mb-24"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Briefcase size={24} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">Experience</h2>
        </motion.div>

        <div className="grid gap-8">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="glass p-8 rounded-3xl relative group border-transparent hover:border-primary/30 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                    {exp.role}
                  </h3>
                  <p className="text-xl font-medium text-foreground/70">{exp.company}</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border-white/5 text-sm font-mono text-primary/80">
                  <Calendar size={14} />
                  {exp.duration}
                </div>
              </div>

              <ul className="space-y-4">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex gap-3 text-foreground/60 leading-relaxed group-hover:text-foreground/80 transition-colors">
                    <ChevronRight size={20} className="text-primary mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Decorative line */}
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary/50 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
