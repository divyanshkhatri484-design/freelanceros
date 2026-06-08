"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Testimonial } from "./types";
import SectionReveal, { StaggerContainer, staggerItem } from "./SectionReveal";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section id="testimonials" className="relative py-24 px-6 bg-surface-50 dark:bg-gray-950 overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-brand-100/20 dark:bg-brand-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-50/30 dark:bg-brand-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionReveal direction="up" duration={0.6}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4 animate-fade-in">
              <Quote size={14} /> Testimonials
            </div>
            <h2 className="text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4 animate-fade-in animate-delay-100">Loved by freelancers worldwide</h2>
            <p className="text-lg text-surface-400 dark:text-surface-500 animate-fade-in animate-delay-200">Join thousands of independent professionals who transformed their business.</p>
          </div>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="group relative bg-white dark:bg-gray-900 p-6 rounded-2xl border border-surface-200 dark:border-surface-700 shadow-sm hover:shadow-xl hover:border-brand-100 dark:hover:border-brand-700 transition-all duration-500 hover:-translate-y-1"
              variants={staggerItem}
            >
              <div className="absolute top-4 right-4 text-brand-100/30 group-hover:text-brand-200/40 transition-colors duration-500">
                <Quote size={48} />
              </div>
              <div className="relative">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-surface-600 dark:text-surface-300 leading-relaxed mb-4 italic">“{t.quote}”</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-brand flex items-center justify-center text-white font-semibold text-sm shadow-md">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-900 dark:text-surface-100">{t.name}</p>
                    <p className="text-xs text-surface-400 dark:text-surface-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
