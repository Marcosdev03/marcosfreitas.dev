"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function MotionCard({ children, className }: { children: ReactNode; className: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.article className={className} whileHover={reduced ? undefined : { y: -2 }} transition={{ duration: 0.18 }}>
      {children}
    </motion.article>
  );
}
