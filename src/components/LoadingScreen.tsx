"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
           exit={{ opacity: 0, y: -100 }}
           transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
           className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12"
          >
            <div className="w-20 h-20 border-t-2 border-primary rounded-full animate-spin" />
          </motion.div>

          <div className="w-full max-w-xs space-y-4 text-center">
            <h2 className="text-xl font-bold tracking-[0.2em] text-primary">INITIALIZING_CORE</h2>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                 className="h-full bg-primary shadow-[0_0_15px_rgba(0,242,255,0.8)]" 
                 animate={{ width: `${progress}%` }}
               />
            </div>
            <p className="text-[10px] font-mono text-foreground/30 uppercase tracking-widest">
               Accessing Neural Networks... {progress}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
