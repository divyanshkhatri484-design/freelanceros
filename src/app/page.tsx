"use client";

import React, { useEffect, useRef, useState } from "react";
import { Clock, FileText, Sparkles, Wallet, Users, BarChart3 } from "lucide-react";
import Navbar from "./components/landing/Navbar";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import Stats from "./components/landing/Stats";
import Testimonials from "./components/landing/Testimonials";
import Pricing from "./components/landing/Pricing";
import CTA from "./components/landing/CTA";
import Footer from "./components/landing/Footer";
import ScrollToTop from "./components/landing/ScrollToTop";
import useHeroThreshold from "./hooks/useHeroThreshold";
import ScrollProgress from "./components/landing/ScrollProgress";
import LoadingSkeleton from "./components/landing/LoadingSkeleton";
import type { Feature, Testimonial, Stat, PricingPlan } from "./components/landing/types";

const features: Feature[] = [
  { icon: <Clock size={22} />, title: "Smart Time Tracking", desc: "One-click timer with project association. Auto-calculate billable hours and earnings in real-time." },
  { icon: <FileText size={22} />, title: "Professional Invoicing", desc: "Generate stunning invoices with line items, tax calculations, and payment tracking. Send and get paid faster." },
  { icon: <Wallet size={22} />, title: "Expense Intelligence", desc: "Track, categorize, and maximize tax deductions. Visualize spending patterns with interactive charts." },
  { icon: <Users size={22} />, title: "Client Hub", desc: "Everything about each client in one place. Projects, invoices, communication history, and lifetime value." },
  { icon: <BarChart3 size={22} />, title: "Revenue Analytics", desc: "Understand your business with 10+ metrics. Profit margins, utilization rates, and growth trends." },
  { icon: <Sparkles size={22} />, title: "AI Business Insights", desc: "Get intelligent recommendations on pricing, client diversification, tax opportunities, and productivity." },
];

const testimonials: Testimonial[] = [
  { quote: "FreelancerOS saved me 12 hours a week on admin. The AI insights alone paid for itself in the first month.", name: "Sarah Chen", role: "UX Designer", rating: 5 },
  { quote: "I've used every freelance tool out there. This is the first one that actually understands how freelancers work.", name: "Marcus Johnson", role: "Full-Stack Developer", rating: 5 },
  { quote: "The invoicing is gorgeous and the tax tracking saved me $3,200 in deductions I would have missed.", name: "Priya Sharma", role: "Marketing Consultant", rating: 5 },
];

const stats: Stat[] = [
  { value: "$12M+", label: "Invoiced Through Platform" },
  { value: "47K+", label: "Active Freelancers" },
  { value: "98.7%", label: "Uptime" },
  { value: "4.9★", label: "Average Rating" },
];

const pricingPlans: PricingPlan[] = [
  { name: "Starter", price: "$0", desc: "For freelancers just getting started", features: ["Up to 3 clients", "5 invoices/month", "Basic time tracking", "Expense tracking"], popular: false },
  { name: "Professional", price: "$19", desc: "For serious freelancers building a business", features: ["Unlimited clients", "Unlimited invoices", "AI-powered insights", "Advanced analytics", "Priority support", "Custom branding"], popular: true },
  { name: "Studio", price: "$49", desc: "For agencies and power users", features: ["Everything in Professional", "Team collaboration", "API access", "White-label exports", "Dedicated account manager", "Custom integrations"], popular: false },
];

export default function LandingPage() {
  const [loading, setLoading] = useState(true);
  const heroRef = useRef<HTMLElement>(null);
  const heroThresholdRef = useHeroThreshold(heroRef);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setLoading(false));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-200">
      {loading ? (
        <LoadingSkeleton />
      ) : (
        <>
          <ScrollProgress />
          <Navbar />
          <Hero sectionRef={heroRef} />
          <Stats stats={stats} />
          <Features features={features} />
          <Testimonials testimonials={testimonials} />
          <Pricing plans={pricingPlans} />
          <CTA />
          <Footer />
          <ScrollToTop thresholdRef={heroThresholdRef} />
        </>
      )}
    </div>
  );
}
