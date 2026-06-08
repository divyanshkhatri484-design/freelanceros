"use client";

import React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-surface-100 dark:border-surface-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-xl group-hover:shadow-brand-500/30 transition-shadow duration-300">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-surface-900 dark:text-surface-100">Freelancer</span>
            <span className="text-brand-600 dark:text-brand-400">OS</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand-500 after:transition-all after:duration-300 hover:after:w-full">
            Features
          </a>
          <a href="#pricing" className="text-sm font-medium text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand-500 after:transition-all after:duration-300 hover:after:w-full">
            Pricing
          </a>
          <a href="#testimonials" className="text-sm font-medium text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand-500 after:transition-all after:duration-300 hover:after:w-full">
            Testimonials
          </a>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="secondary" size="sm">Sign In</Button>
          </Link>
          <Link href="/dashboard">
            <Button size="sm">Get Started Free</Button>
          </Link>
        </div>
        <div className="md:hidden flex items-center">
          <button
            className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-b border-surface-100 dark:border-surface-800 px-6 py-4 space-y-3">
          <a href="#features" className="block text-sm text-surface-600 dark:text-surface-400 py-2 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">Features</a>
          <a href="#pricing" className="block text-sm text-surface-600 dark:text-surface-400 py-2 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">Pricing</a>
          <a href="#testimonials" className="block text-sm text-surface-600 dark:text-surface-400 py-2 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">Testimonials</a>
          <div className="flex gap-3 pt-2">
            <Link href="/dashboard"><Button variant="secondary" size="sm">Sign In</Button></Link>
            <Link href="/dashboard"><Button size="sm">Get Started</Button></Link>
          </div>
        </div>
      )}
    </nav>
  );
}
