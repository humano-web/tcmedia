"use client";

import { motion } from "framer-motion";

type ScrollCueProps = {
  visible: boolean;
  targetId: string;
  label: string;
};

const ScrollCue = ({ visible, targetId, label }: ScrollCueProps) => {
  if (!visible) return null;

  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })}
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-tcgreen-dark hover:text-tcgreen"
    >
      <span className="text-xs font-bold uppercase tracking-[0.2em]">Keep scrolling</span>
      <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-current text-2xl leading-none">
        ↓
      </span>
    </motion.button>
  );
};

export default ScrollCue;
