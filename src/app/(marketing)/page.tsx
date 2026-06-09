"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  staggerContainer,
  fadeUp,
  hover,
  tap,
  pulse,
} from "@/lib/animations";

const HeroScene = dynamic(
  () => import("@/components/HeroScene").then((mod) => mod.HeroScene),
  { ssr: false }
);

const features = [
  {
    title: "Smart Invoicing",
    description: "Generate professional invoices in seconds. Track payments, send reminders, and get paid faster with automated follow-ups.",
    icon: "📄",
  },
  {
    title: "Time Tracking",
    description: "Log hours across projects with a built-in timer. Generate detailed timesheets your clients will love.",
    icon: "⏱️",
  },
  {
    title: "Client Management",
    description: "Keep all your client relationships organized. Track communication, project history, and invoices in one place.",
    icon: "👥",
  },
  {
    title: "AI Insights",
    description: "Get smart recommendations on pricing, project scoping, and where to focus your time for maximum impact.",
    icon: "🤖",
  },
  {
    title: "Project Dashboards",
    description: "Visual dashboards showing real-time progress, budgets, and deadlines across all your active projects.",
    icon: "📊",
  },
  {
    title: "Expense Tracking",
    description: "Log business expenses, categorize them for tax season, and see your true profitability at a glance.",
    icon: "💰",
  },
];

const testimonials = [
  {
    quote: "FreelancerOS saved me 10+ hours a week on admin. The AI insights alone have helped me raise my rates by 30%.",
    name: "Sarah Chen",
    role: "UX Designer, Brightwave Studio",
    avatar: "SC",
  },
  {
    quote: "I've tried every tool out there. Nothing comes close to how seamlessly this handles invoicing, tracking, and client management.",
    name: "Marcus Johnson",
    role: "Full-Stack Developer, Veltra Technologies",
    avatar: "MJ",
  },
  {
    quote: "The project dashboards give me and my clients real-time visibility into progress. It's become essential to my workflow.",
    name: "Elena Rodriguez",
    role: "Creative Director, Nexus Creative",
    avatar: "ER",
  },
];


export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
      {/* Hero */}
      <section className="relative min-h-[90vh] overflow-hidden pt-28 sm:pt-32">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(45%_35%_at_50%_50%,rgba(37,99,235,0.06),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(30%_25%_at_80%_40%,rgba(124,58,237,0.04),transparent)]" />
        </div>

        <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center gap-12 px-6 lg:flex-row lg:gap-16">
          {/* Text content — left side */}
          <div className="flex-1 pt-8 text-center lg:text-left">
            <FadeIn delay={0.2} direction="none">
              <motion.div
                whileHover={hover.badge}
                className="mx-auto inline-flex cursor-default items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-sm text-gray-600 transition-shadow hover:shadow-sm lg:mx-0"
              >
                <motion.span
                  animate={pulse.animate}
                  transition={pulse.transition}
                  className="h-2 w-2 rounded-full bg-emerald-500"
                />
                Trusted by 10,000+ freelancers
              </motion.div>
            </FadeIn>

            <FadeIn delay={0.4} direction="none">
              <h1 className="mt-8 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="inline-block">Run your entire</span>
                <br />
                <span className="inline-block bg-gradient-to-r from-primary via-violet-500 to-primary bg-clip-text text-transparent">
                  freelance business
                </span>
                <br />
                <span className="inline-block">from one dashboard</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.6} direction="none">
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-500 lg:mx-0">
                <span className="font-medium text-gray-700">FreelancerOS</span> combines smart invoicing,
                time tracking, client management, AI-powered insights, and real-time dashboards
                into one seamless platform — so you can focus on the work that pays you.
              </p>
            </FadeIn>

            <FadeIn delay={0.8} direction="none" className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <motion.a
                href="/dashboard"
                whileHover={hover.scaleGlow}
                whileTap={tap.md}
                className="group relative inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-base font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
              >
                <span>Get Started Free</span>
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </motion.a>
              <motion.a
                href="#features"
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                whileTap={tap.sm}
                className="rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-base font-medium text-gray-700 shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
              >
                See All Features
              </motion.a>
            </FadeIn>

            <FadeIn delay={1.0} direction="none">
              <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span>Free forever plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span>4.9/5 average rating</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* 3D Scene — right side */}
          <div className="hidden h-[500px] w-full flex-1 lg:block">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                </div>
              }
            >
              <HeroScene />
            </Suspense>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-gray-500"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25 12 15.75 4.5 8.25" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <FadeIn>
        <section id="features" className="border-t border-gray-100 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn direction="up">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Everything you need to run your freelance business
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                  One platform replaces five separate tools. Save time, reduce stress, and earn more.
                </p>
              </div>
            </FadeIn>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  whileHover={hover.cardLift}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:border-primary/20 hover:shadow-lg"
                >
                  <motion.span
                    whileHover={{ scale: 1.15, rotate: 5, transition: { duration: 0.2 } }}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-2xl transition-transform"
                  >
                    {feature.icon}
                  </motion.span>
                  <h3 className="mt-6 text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </FadeIn>

      {/* Testimonials */}
      <FadeIn>
        <section id="testimonials" className="border-t border-gray-100 bg-gray-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn direction="up">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Loved by freelancers everywhere
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                  See what our users say about transforming their freelance business.
                </p>
              </div>
            </FadeIn>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3"
            >
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  whileHover={hover.cardLiftSm}
                  className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
                >
                  <div className="flex gap-1 text-amber-400">
                    {"★".repeat(5)}
                  </div>
                  <p className="mt-6 text-base leading-relaxed text-gray-600">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
                    <motion.div
                      whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
                    >
                      {t.avatar}
                    </motion.div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </FadeIn>

      {/* CTA Section */}
      <FadeIn>
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <FadeIn direction="up">
              <div className="mx-auto max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Ready to take control of your freelance business?
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                  Join thousands of freelancers who&apos;ve streamlined their operations with FreelancerOS.
                </p>
                <motion.a
                  href="/dashboard"
                  whileHover={hover.scale}
                  whileTap={tap.sm}
                  className="mt-10 inline-flex items-center rounded-lg bg-primary px-8 py-3.5 text-base font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
                >
                  Get Started Free
                </motion.a>
              </div>
            </FadeIn>
          </div>
        </section>
      </FadeIn>

      </main>
      <Footer />
    </div>
  );
}
