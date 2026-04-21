"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Spring for the outer ring (delayed follow)
  const springConfig = { damping: 25, stiffness: 200 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Main dot: 1:1 movement
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Outer ring: spring movement
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className={`fixed top-0 left-0 w-10 h-10 rounded-full border border-primary/50 z-[9999] pointer-events-none ${
          isHovering ? "scale-150 bg-primary/10 border-primary" : "scale-100"
        } transition-transform duration-300 hidden md:block`}
      />
      
      {/* Main Dot (Sharp 1:1) */}
      <div
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
        }}
        className="fixed w-1.5 h-1.5 bg-primary rounded-full z-[10000] pointer-events-none hidden md:block shadow-[0_0_10px_rgba(0,242,255,0.8)]"
      />
    </>
  );
}
