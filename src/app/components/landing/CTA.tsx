"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import SectionReveal from "./SectionReveal";

export default function CTA() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto text-center p-12 md:p-16 rounded-3xl gradient-brand shadow-2xl shadow-brand-500/25 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_50%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <SectionReveal direction="up" duration={0.6}>
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm animate-fade-in">
              <Sparkles size={14} /> Join 47,000+ freelancers
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-balance animate-fade-in animate-delay-100">Ready to take control of your freelance business?</h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto animate-fade-in animate-delay-200">Join thousands of freelancers who have streamlined their business with FreelancerOS. Start free, no credit card required.</p>
            <div className="flex items-center justify-center gap-4 flex-wrap animate-fade-in animate-delay-300">
              <Link href="/dashboard">
                <Button size="lg" className="bg-white text-brand-700 hover:bg-surface-50 dark:bg-surface-100 dark:text-brand-800 dark:hover:bg-surface-200 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  Start Free Trial <ArrowRight size={18} />
                </Button>
              </Link>
              <Button variant="secondary" size="lg" className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm">
                Talk to Sales
              </Button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
