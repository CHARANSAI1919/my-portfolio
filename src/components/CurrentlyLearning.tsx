"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";

const learningItems = [
  "Agentic AI",
  "LangGraph",
  "Advanced Transformer Architectures",
  "Full-Stack AI Applications",
];

export default function CurrentlyLearning() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="glass p-12 rounded-[40px] border-primary/20 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 text-primary opacity-20">
             <Sparkles size={120} />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <ArrowUpRight size={18} />
              </span>
              Currently Deep-Diving Into
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {learningItems.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-black/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl hover:border-primary/50 transition-all group"
                >
                  <p className="text-xl font-bold text-foreground/80 group-hover:text-primary transition-colors">
                    {item}
                  </p>
                  <div className="mt-4 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
