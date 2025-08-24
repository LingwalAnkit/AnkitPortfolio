"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface LogoProps {
  onLogoClick: () => void;
}

export default function Logo({ onLogoClick }: LogoProps) {
  const [isNameExpanded, setIsNameExpanded] = useState(false);
  const remainingLetters = "nkit Lingwal".split("");

  return (
    <motion.div
      className="fixed top-8 left-4 md:left-8 z-50 cursor-pointer"
      onHoverStart={() => setIsNameExpanded(true)}
      onHoverEnd={() => setIsNameExpanded(false)}
      onClick={onLogoClick}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative text-3xl font-medium flex">
        <span>A</span>
        <AnimatePresence>
          {isNameExpanded && (
            <div className="flex">
              {remainingLetters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 5 }}
                  transition={{
                    duration: 0.1,
                    delay: index * 0.02,
                    ease: "easeOut",
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
