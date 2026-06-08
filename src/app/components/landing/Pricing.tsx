"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui";
import { PricingPlan } from "./types";
import SectionReveal, { StaggerContainer, staggerItem } from "./SectionReveal";

interface PricingProps {
  plans: PricingPlan[];
}

export default function Pricing({ plans }: PricingProps) {
  return (
    <section id="pricing" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-brand-100/10 via-brand-50/5 to-transparent dark:from-brand-800/10 dark:via-brand-950/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionReveal direction="up" duration={0.6}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4 animate-fade-in">
              <Sparkles size={14} /> Pricing
            </div>
            <h2 className="text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4 animate-fade-in animate-delay-100">Simple, transparent pricing</h2>
            <p className="text-lg text-surface-400 dark:text-surface-500 animate-fade-in animate-delay-200">Start free. Upgrade when you need more power.</p>
          </div>
        </SectionReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-500 ${
                plan.popular
                  ? "border-brand-500 bg-white dark:bg-gray-900 shadow-2xl shadow-brand-500/20 scale-105 hover:shadow-3xl hover:shadow-brand-500/30"
                  : "border-surface-200 dark:border-surface-700 bg-white dark:bg-gray-900 hover:border-brand-200 dark:hover:border-brand-600 hover:shadow-xl hover:shadow-brand-500/5"
              }`}
              variants={staggerItem}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-brand text-white text-xs font-semibold shadow-lg shadow-brand-500/30">
                  Most Popular
                </div>
              )}
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 ${
                plan.popular ? "bg-brand-200/20 opacity-100" : "opacity-0 group-hover:opacity-100"
              }`} />

              <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-1">{plan.name}</h3>
              <p className="text-sm text-surface-400 dark:text-surface-500 mb-4">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-surface-900 dark:text-surface-100">{plan.price}</span>
                {plan.price !== "$0" && <span className="text-surface-400 dark:text-surface-500 ml-1">/month</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (                    <li key={j} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-300">
                    <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className="block">
                <Button variant={plan.popular ? "primary" : "secondary"} className="w-full">
                  {plan.price === "$0" ? "Get Started Free" : "Start Free Trial"}
                </Button>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
