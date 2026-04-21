"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, BookOpen } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <GraduationCap size={24} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">Education</h2>
        </motion.div>

        <div className="space-y-12">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-8 border-l-2 border-primary/20 hover:border-primary transition-colors"
            >
              <div className="absolute top-0 -left-[9px] w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_rgba(0,242,255,0.8)]" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-2xl font-bold text-foreground">{edu.institution}</h3>
                <span className="flex items-center gap-2 text-primary font-mono text-sm">
                  <Calendar size={14} /> {edu.duration}
                </span>
              </div>
              
              <p className="text-xl text-primary/80 mb-4">{edu.degree}</p>
              
              <div className="flex flex-wrap gap-4 items-center">
                 <span className="px-3 py-1 rounded-lg glass border-white/5 text-sm font-bold text-foreground/70">
                    {edu.score}
                 </span>
                 {edu.courses && (
                   <div className="flex flex-wrap gap-2">
                     {edu.courses.map(course => (
                       <span key={course} className="flex items-center gap-1 text-[10px] text-foreground/40 bg-white/5 px-2 py-0.5 rounded">
                         <BookOpen size={10} /> {course}
                       </span>
                     ))}
                   </div>
                 )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
