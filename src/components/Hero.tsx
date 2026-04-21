"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, GitBranch, User, Send } from "lucide-react";
import Typewriter from "./Typewriter";
import { personalInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
        >
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-mono tracking-widest text-sm mb-4"
          >
            SYSTEM_INITIALIZED // WELCOME
          </motion.p>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter leading-[0.9]">
            {personalInfo.name}
          </h1>
          <div className="text-2xl md:text-4xl font-medium mb-8 h-12">
            <Typewriter words={personalInfo.typingRoles} />
          </div>
          <p className="text-lg text-foreground/70 mb-10 max-w-xl leading-relaxed">
            {personalInfo.bio}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button className="px-8 py-4 rounded-full bg-primary text-black font-bold text-lg hover:shadow-[0_0_20px_rgba(0,242,255,0.6)] transition-all flex items-center gap-2">
              View Projects
            </button>
            <button className="px-8 py-4 rounded-full glass border-primary/30 text-primary font-bold text-lg hover:bg-primary/10 transition-all flex items-center gap-2">
              <FileText size={20} /> Resume
            </button>
          </div>

          <div className="flex gap-6">
            {[
              { icon: <GitBranch />, href: personalInfo.github },
              { icon: <User />, href: personalInfo.linkedin },
              { icon: <Send />, href: "#contact" },
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                whileHover={{ scale: 1.2, color: "#00f2ff" }}
                className="text-foreground/50 transition-colors"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, ease: "easeOut" }}
           className="relative flex justify-center lg:justify-end"
        >
          {/* Futuristic Image Placeholder */}
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 border-2 border-dashed border-secondary/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-8 border border-accent/20 rounded-full" />
            <div className="absolute inset-12 overflow-hidden rounded-full glass flex items-center justify-center p-2">
               {/* This is where the profile image would go */}
               <div className="w-full h-full rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 flex items-center justify-center font-bold text-4xl text-primary/50">
                 NCS
               </div>
            </div>
            {/* Floating AI Icons */}
            <motion.div 
               animate={{ y: [0, -10, 0] }} 
               transition={{ duration: 3, repeat: Infinity }}
               className="absolute -top-4 left-1/4 glass p-3 rounded-xl border-primary/50"
            >
              <Code2 className="text-primary" size={24} />
            </motion.div>
            <motion.div 
               animate={{ y: [0, 10, 0] }} 
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute top-1/2 -right-4 glass p-3 rounded-xl border-secondary/50"
            >
              <BrainCircuit className="text-secondary" size={24} />
            </motion.div>
            <motion.div 
               animate={{ y: [0, -10, 0] }} 
               transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
               className="absolute bottom-4 left-1/4 glass p-3 rounded-xl border-accent/50"
            >
              <Cpu className="text-accent" size={24} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { BrainCircuit, Code2, Cpu } from "lucide-react";
