// File: src/components/aceternity/AnimatedCard.tsx
"use client";

import { motion } from "motion/react";
import React from "react";

type AnimatedCardProps = {
  children: React.ReactNode;
  delay?: number;
};

export function AnimatedCard({ children, delay = 0 }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}