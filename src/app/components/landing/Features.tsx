"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Feature } from "./types";
import SectionReveal, { StaggerContainer, staggerItem } from "./SectionReveal";

interface FeaturesProps {
  features: Feature[];
}

export default function Features({ features }: FeaturesProps) {
  return (
    <section id="features" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-50/20 dark:via-brand-950/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionReveal direction="up" duration={0.6}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4 animate-fade-in">
              <Sparkles size={14} /> Platform Features
            </div>
            <h2 className="text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4 text-balance animate-fade-in animate-delay-100">Everything you need to run your freelance business</h2>
            <p className="text-lg text-surface-400 dark:text-surface-500 max-w-2xl mx-auto animate-fade-in animate-delay-200">From time tracking to AI-powered insights, FreelancerOS replaces 5 separate tools with one elegant platform.</p>
          </div>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              className="group relative p-6 rounded-2xl border border-surface-200/60 dark:border-surface-700/60 bg-white dark:bg-gray-900 hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-xl hover:shadow-brand-500/10 transition-all duration-500 hover:-translate-y-1"
              variants={staggerItem}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-50/0 via-brand-50/0 to-brand-50/0 group-hover:from-brand-50/40 group-hover:via-brand-50/20 group-hover:to-brand-50/0 transition-all duration-500 pointer-events-none" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-50 dark:from-brand-950/50 to-brand-100 dark:to-brand-900/50 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-500/20 transition-all duration-300">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-2">{feat.title}</h3>
                <p className="text-sm text-surface-400 dark:text-surface-500 leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
