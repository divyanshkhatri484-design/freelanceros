"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  staggerContainer,
  fadeUp,
  hover,
  tap,
  float,
  floatDelayed,
  pulse,
  gradientShift,
  arrowBounce,
} from "@/lib/animations";

const features = [
  {
    title: "AI-Powered Insights",
    description: "Get smart recommendations on pricing, project scoping, and time optimization—powered by machine learning models trained on millions of freelance data points.",
    icon: "🧠",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Smart Invoicing",
    description: "Generate professional invoices in seconds. Recurring billing, payment tracking, and automated follow-ups help you get paid 2x faster.",
    icon: "⚡",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Time Tracking",
    description: "Built-in timer with project tagging, real-time dashboards, and detailed timesheet exports your clients will love.",
    icon: "⏱️",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Client Portal",
    description: "Give clients a dedicated portal to view project progress, download invoices, and communicate—all without endless email chains.",
    icon: "🤝",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Project Dashboards",
    description: "Real-time visual dashboards showing budget burn, milestone tracking, hours logged, and deadline status across every project.",
    icon: "📊",
    gradient: "from-rose-500 to-pink-500",
  },
  {
    title: "Expense Management",
    description: "Track business expenses, categorize them for tax season, and see your true profitability at a glance with auto-generated reports.",
    icon: "💰",
    gradient: "from-indigo-500 to-blue-500",
  },
];


export default function PromoPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative overflow-hidden pt-32 pb-24 sm:pb-32">
        {/* Animated gradient background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            animate={gradientShift.animate}
            transition={gradientShift.transition}
            className="absolute inset-0 bg-[radial-gradient(60%_50%_at_30%_40%,rgba(37,99,235,0.08),transparent),radial-gradient(50%_40%_at_70%_60%,rgba(139,92,246,0.08),transparent)]"
            style={{ backgroundSize: "200% 200%" }}
          />
          <motion.div
            animate={float.animate}
            transition={float.transition}
            className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
          />
          <motion.div
            animate={floatDelayed.animate}
            transition={floatDelayed.transition}
            className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-violet-500/5 blur-3xl"
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/60 px-4 py-1.5 text-sm text-gray-600 shadow-sm backdrop-blur-sm"
          >
            <motion.span
              animate={pulse.animate}
              transition={pulse.transition}
              className="h-2 w-2 rounded-full bg-emerald-500"
            />
            Now in public beta — free during launch
          </motion.div>

          {/* Bold Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-7xl lg:text-8xl"
          >
            <span className="inline-block">Run your</span>
            <br />
            <span className="inline-block bg-gradient-to-r from-primary via-violet-500 to-pink-500 bg-clip-text text-transparent">
              freelance empire
            </span>
            <br />
            <span className="inline-block">from one place</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-gray-500 sm:text-xl"
          >
            Stop juggling spreadsheets, email threads, and half a dozen tools. FreelancerOS
            combines everything into one powerful platform — so you can focus on the work that
            actually pays you.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.a
              href="/dashboard"
              whileHover={hover.scaleGlow}
              whileTap={tap.md}
              className="group relative inline-flex items-center gap-2 rounded-xl bg-primary px-10 py-4 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-primary-dark"
            >
              <span className="absolute inset-0 rounded-xl bg-white/10" />
              <span className="relative">Get Started Free</span>
              <motion.svg
                animate={arrowBounce.animate}
                transition={arrowBounce.transition}
                className="relative h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </motion.svg>
            </motion.a>
            <motion.a
              href="#features"
              whileHover={hover.scale}
              whileTap={tap.sm}
              className="rounded-xl border border-gray-300 bg-white px-10 py-4 text-lg font-semibold text-gray-700 shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
            >
              See Features
            </motion.a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400"
          >
            <span>Trusted by 10,000+ freelancers</span>
            <span className="hidden sm:inline">·</span>
            <span>4.9/5 average rating</span>
            <span className="hidden sm:inline">·</span>
            <span>Used in 120+ countries</span>
          </motion.div>
        </div>
      </section>

      {/* Animated Feature Cards */}
      <section id="features" className="border-t border-gray-100 bg-gray-50/50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Everything you need to scale
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Six powerful modules that work together seamlessly.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={hover.cardLiftLg}
                className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl"
              >
                {/* Gradient accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 rounded-t-2xl bg-gradient-to-r ${feature.gradient}`}
                />

                <motion.div
                  whileHover={hover.iconWiggle}
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} text-2xl text-white shadow-lg`}
                >
                  {feature.icon}
                </motion.div>

                <h3 className="mt-6 text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-500">{feature.description}</p>

                {/* Hover shine effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="border-t border-gray-100 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Loved by the freelance community
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              See why thousands of freelancers make FreelancerOS their daily driver.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3"
          >
            {[
              {
                quote: "FreelancerOS saved me 10+ hours a week on admin. The AI insights alone have helped me raise my rates by 30%.",
                name: "Sarah Chen",
                role: "UX Designer",
                avatar: "SC",
              },
              {
                quote: "I've tried every tool out there. Nothing comes close to how seamlessly this handles invoicing, tracking, and client management.",
                name: "Marcus Johnson",
                role: "Full-Stack Developer",
                avatar: "MJ",
              },
              {
                quote: "The project dashboards give me and my clients real-time visibility into progress. It's become essential to my workflow.",
                name: "Elena Rodriguez",
                role: "Creative Director",
                avatar: "ER",
              },
            ].map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                whileHover={hover.cardLiftSm}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
              >
                <div className="flex gap-1 text-amber-400 text-lg">
                  {"★".repeat(5)}
                </div>
                <p className="mt-6 text-base leading-relaxed text-gray-600">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {t.avatar}
                  </div>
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

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-primary to-violet-600 px-8 py-16 sm:px-16 sm:py-20"
          >
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to transform your freelance business?
            </h2>
            <p className="mt-4 text-lg text-white/80">
              Join thousands of freelancers already using FreelancerOS to streamline their
              operations, earn more, and work less.
            </p>
            <motion.a
              href="/dashboard"
              whileHover={{ scale: 1.06, transition: { duration: 0.2 } }}
              whileTap={tap.md}
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-10 py-4 text-lg font-semibold text-primary shadow-lg transition-all hover:shadow-xl"
            >
              Start Free Today
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </motion.a>
            <p className="mt-4 text-sm text-white/60">No credit card required · Free forever plan</p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
