"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, BookText, CheckCircle2 } from "lucide-react";
import { certifications, achievements } from "@/lib/data";

export default function ResearchAchievements() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Achievements */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
              <Trophy size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Achievements</h2>
          </div>
          
          <div className="space-y-6">
            {achievements.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl flex gap-6 items-start group hover:border-secondary/30 transition-all"
              >
                <div className="mt-1 text-secondary">
                  <Award size={20} />
                </div>
                <p className="text-foreground/70 leading-relaxed font-medium group-hover:text-foreground">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
              <BookText size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Certifications</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="glass p-5 rounded-2xl flex items-center gap-4 hover:bg-accent/5 hover:border-accent/30 transition-all group"
              >
                <CheckCircle2 size={18} className="text-accent shrink-0" />
                <span className="text-sm font-semibold text-foreground/60 group-hover:text-foreground">
                  {cert}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
