"use client";

import { useEffect, useState, type RefObject } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence, type Transition } from "framer-motion";

const springTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 15,
  mass: 0.7,
};

interface ScrollToTopProps {
  thresholdRef: RefObject<number | null>;
}

export default function ScrollToTop({ thresholdRef }: ScrollToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = thresholdRef.current ?? 600;
      setVisible(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [thresholdRef]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence mode="popLayout">
      {visible && (
        <motion.button
          key="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 30, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.5 }}
          transition={springTransition}
          className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-2xl gradient-brand text-white shadow-xl shadow-brand-500/30 dark:shadow-brand-800/30 flex items-center justify-center hover:shadow-2xl hover:shadow-brand-500/40 dark:hover:shadow-brand-800/40 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950"
        >
          <ArrowUp size={20} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
