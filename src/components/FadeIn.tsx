"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { directionVariants, transition } from "@/lib/animations";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

// directionVariants imported from @/lib/animations

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className,
}: FadeInProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        ...directionVariants[direction],
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        ...transition.smooth,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
