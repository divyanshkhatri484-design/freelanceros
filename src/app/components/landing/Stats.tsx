"use client";

import { motion } from "framer-motion";
import { Stat } from "./types";
import { StaggerContainer, staggerItem } from "./SectionReveal";

interface StatsProps {
  stats: Stat[];
}

export default function Stats({ stats }: StatsProps) {
  return (
    <section className="relative py-16 bg-gradient-to-r from-surface-50 via-white to-surface-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 border-y border-surface-100 dark:border-surface-800">
      <div className="max-w-7xl mx-auto px-6">
        <StaggerContainer>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                className="text-center group"
                variants={staggerItem}
              >
                <p className="text-4xl font-bold gradient-brand bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform duration-300">
                  {s.value}
                </p>
                <p className="text-sm text-surface-400 dark:text-surface-500">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
