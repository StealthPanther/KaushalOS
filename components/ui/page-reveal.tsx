"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function PageReveal() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // The loading sequence lasts 2.8 seconds before sweeping up
    const timer = setTimeout(() => setIsVisible(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-foreground"
        >
          {/* Text Mask Reveal */}
          <div className="overflow-hidden flex items-center justify-center h-24">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
              className="flex items-center gap-4 text-4xl md:text-6xl font-display font-light tracking-widest uppercase"
            >
              <span className="text-white/50">Lumière</span>
              <span className="text-primary font-semibold">Kaushal</span>
            </motion.div>
          </div>
          
          {/* Luxury thin progress bar */}
          <div className="absolute bottom-1/3 w-64 h-[1px] bg-white/10 overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
              className="w-full h-full bg-primary"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
