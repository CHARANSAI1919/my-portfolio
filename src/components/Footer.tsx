import React from "react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tighter text-primary mb-2">{personalInfo.name}</h2>
          <p className="text-foreground/40 text-sm max-w-xs">
            Building intelligent systems that create meaningful impact.
          </p>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-2">
          <p className="text-sm text-foreground/40 font-mono italic">
            "Design for the future, build for today."
          </p>
          <div className="text-[10px] text-foreground/20 uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} CHARAN SAI // ALL_RIGHTS_RESERVED
          </div>
        </div>
      </div>
    </footer>
  );
}
