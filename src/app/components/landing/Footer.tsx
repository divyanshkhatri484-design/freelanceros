"use client";

import { Github, Mail, Linkedin } from "lucide-react";
import SectionReveal from "./SectionReveal";

const linkColumns = [
  { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { title: "Resources", links: ["Documentation", "API", "Community", "Support"] },
] as const;

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-surface-100 dark:border-surface-800 bg-gradient-to-b from-white dark:from-gray-950 to-surface-50 dark:to-gray-900">
      <div className="max-w-7xl mx-auto">
        <SectionReveal direction="up" duration={0.6}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center shadow-lg shadow-brand-500/20">
                  <span className="text-white font-bold text-sm">F</span>
                </div>
                <span className="font-bold text-lg tracking-tight">
                  <span className="text-surface-900">Freelancer</span>
                  <span className="text-brand-600">OS</span>
                </span>
              </div>
              <p className="text-sm text-surface-400 dark:text-surface-500 max-w-xs leading-relaxed">The all-in-one intelligence platform for independent professionals.</p>
            </div>
            {linkColumns.map(col => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm text-surface-400 dark:text-surface-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-200">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionReveal>
        <SectionReveal direction="up" delay={0.1} duration={0.5}>
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-surface-200 dark:border-surface-700">
            <p className="text-xs text-surface-400 dark:text-surface-500">&copy; 2025 FreelancerOS. All rights reserved.</p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <a href="#" className="text-surface-400 dark:text-surface-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-200 hover:-translate-y-0.5 inline-block"><Github size={18} /></a>
              <a href="#" className="text-surface-400 dark:text-surface-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-200 hover:-translate-y-0.5 inline-block"><Mail size={18} /></a>
              <a href="#" className="text-surface-400 dark:text-surface-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-200 hover:-translate-y-0.5 inline-block"><Linkedin size={18} /></a>
            </div>
          </div>
        </SectionReveal>
      </div>
    </footer>
  );
}
