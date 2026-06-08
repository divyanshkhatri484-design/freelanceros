"use client";

import { useEffect, useState, type RefObject } from "react";
import Link from "next/link";
import { Sparkles, Play, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui";
import { motion, AnimatePresence, type Transition } from "framer-motion";
import SectionReveal from "./SectionReveal";

const skeletonExit: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 15,
  mass: 0.7,
};

const contentEnter: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 15,
  mass: 0.7,
};

const shimmer =
  "bg-gradient-to-r from-surface-100 via-surface-200/60 to-surface-100 dark:from-gray-800 dark:via-gray-700/60 dark:to-gray-800 bg-[length:200%_100%] animate-shimmer rounded-lg";

const dashboardCards = [
  { value: "$21.4K", label: "Monthly Revenue", change: "+12.5%", up: true },
  { value: "5", label: "Active Projects", change: "+2", up: true },
  { value: "35.2h", label: "Billable Hours", change: "-3.1%", up: false },
  { value: "124", label: "Invoices Sent", change: "+8", up: true },
];

function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="glass-card-solid p-4 space-y-3">
          <div className="flex items-center justify-between mb-3">
            <div className={`${shimmer} w-8 h-8 rounded-lg`} />
            <div className={`${shimmer} w-10 h-3`} />
          </div>
          <div className={`${shimmer} w-16 h-6`} />
          <div className={`${shimmer} w-20 h-3`} />
        </div>
      ))}
    </div>
  );
}

function DashboardContent() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {dashboardCards.map((item, i) => (
        <div key={i} className="glass-card-solid p-4 hover-lift animate-fade-in" style={{ animationDelay: `${i * 100 + 200}ms` }}>
          <div className="flex items-center justify-between mb-3">
            <div className="w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center">
              <div className={`w-4 h-4 rounded ${i === 0 ? "bg-brand-400" : i === 1 ? "bg-emerald-400" : i === 2 ? "bg-amber-400" : "bg-blue-400"}`} />
            </div>
            <span className={`text-xs font-medium ${item.up ? "text-emerald-500" : "text-red-400"}`}>
              {item.change}
            </span>
          </div>
          <p className="text-xl font-bold text-surface-900 dark:text-surface-100">{item.value}</p>
          <p className="text-xs text-surface-400 dark:text-surface-500 mt-0.5">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export default function Hero({ sectionRef }: { sectionRef?: RefObject<HTMLElement | null> }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setHydrated(true));
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section ref={sectionRef as React.Ref<HTMLElement>} id="hero-section" className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-brand-100/30 via-brand-200/10 to-transparent dark:from-brand-800/20 dark:via-brand-700/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -right-48 w-96 h-96 rounded-full bg-gradient-to-bl from-brand-200/20 to-transparent dark:from-brand-700/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-48 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-brand-50/40 to-transparent dark:from-brand-950/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionReveal direction="up" duration={0.8}>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-sm font-medium mb-6 animate-fade-in">
              <Sparkles size={14} /> AI-Powered Freelancer Intelligence
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-surface-900 dark:text-surface-100 mb-6 leading-[1.1] text-balance animate-fade-in animate-delay-100">
              The operating system for{" "}
              <span className="gradient-brand bg-clip-text text-transparent">successful</span>{" "}
              freelancers.
            </h1>
            <p className="text-lg md:text-xl text-surface-400 dark:text-surface-500 max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in animate-delay-200">
              Stop juggling spreadsheets, invoices, and notes. FreelancerOS gives you AI-powered insights,
              automated billing, and a complete business dashboard — so you can focus on doing your best work.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap animate-fade-in animate-delay-300">
              <Link href="/dashboard">
                <Button size="lg" icon={<Play size={18} />}>Start Free Trial</Button>
              </Link>
              <Button variant="secondary" size="lg" icon={<ChevronRight size={18} />}>Watch Demo</Button>
            </div>
            <div className="flex items-center justify-center gap-8 mt-8 text-sm text-surface-400 dark:text-surface-500 animate-fade-in animate-delay-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> No credit card</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Cancel anytime</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> 14-day free trial</span>
            </div>
          </div>
        </SectionReveal>

        {/* Dashboard preview mockup */}
        <SectionReveal direction="up" delay={0.2} duration={0.8}>
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent dark:from-gray-950 dark:via-gray-950/50 dark:to-transparent z-10 pointer-events-none" />
            <div className="relative rounded-2xl border border-surface-200/60 dark:border-surface-700/60 shadow-2xl shadow-brand-500/10 overflow-hidden bg-gradient-to-br from-surface-50 dark:from-gray-900 to-white dark:to-gray-950">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-400/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand-300/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative h-10 bg-surface-100/80 dark:bg-gray-800/80 border-b border-surface-200 dark:border-surface-700 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <div className="ml-4 text-xs text-surface-400 dark:text-surface-500 font-medium">FreelancerOS Dashboard</div>
              </div>
              <div className="relative p-6 min-h-[172px]">
                <AnimatePresence mode="popLayout">
                  {!hydrated ? (
                    <motion.div
                      key="skeleton"
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      transition={skeletonExit}
                      className="absolute inset-0 p-6"
                    >
                      <DashboardSkeleton />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={contentEnter}
                    >
                      <DashboardContent />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
