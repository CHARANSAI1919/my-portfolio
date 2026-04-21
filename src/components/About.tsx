"use client";

import React from "react";
import { motion } from "framer-motion";
import { personalInfo, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-48 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="space-y-6"
          >
            <p className="text-xl text-foreground/80 leading-relaxed italic">
              "{personalInfo.about}"
            </p>
            <div className="flex flex-wrap gap-3">
              {personalInfo.interests.map((interest) => (
                <span key={interest} className="px-4 py-1.5 rounded-full overflow-hidden relative group">
                  <span className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                  <span className="relative text-primary text-sm font-medium">#{interest}</span>
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, borderColor: "rgba(0, 242, 255, 0.4)" }}
                className="glass p-6 rounded-2xl text-center border-transparent transition-all"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</h3>
                <p className="text-xs text-foreground/50 uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
