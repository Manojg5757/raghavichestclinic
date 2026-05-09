"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Ratings() {
  const bars = [
    { stars: 5, pct: 60 },
    { stars: 4, pct: 30 },
    { stars: 3, pct: 5 },
    { stars: 2, pct: 3 },
    { stars: 1, pct: 2 },
  ];

  return (
    <section className="py-16 px-6 bg-bg">
      <div className="max-w-[600px] mx-auto bg-bg-card/50 border border-border-subtle rounded-3xl p-10 text-center relative overflow-hidden backdrop-blur-xl">
        
        {/* Glow behind rating */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="font-display font-bold text-[120px] md:text-[140px] leading-none text-primary-light drop-shadow-[0_0_20px_rgba(75,158,255,0.4)]"
          >
            4.0
          </motion.div>

          <div className="flex gap-1.5 text-accent mb-4">
            {[1, 2, 3, 4].map((star) => (
              <Star key={star} size={32} fill="currentColor" stroke="none" />
            ))}
            <div className="relative">
              <Star size={32} fill="currentColor" className="text-border-subtle" stroke="none" />
              <div className="absolute inset-0 overflow-hidden w-0 text-accent" />
            </div>
          </div>

          <p className="text-text-mid font-medium mb-10">
            Based on 143 Google Reviews
          </p>

          <div className="w-full space-y-3">
            {bars.map((bar, i) => (
              <div key={bar.stars} className="flex items-center gap-4 text-sm font-mono">
                <span className="w-6 text-right text-text-dim">{bar.stars}★</span>
                <div className="flex-1 h-2.5 bg-bg rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${bar.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                    className="h-full bg-primary-light rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border-subtle w-full flex items-center justify-center gap-2 text-text-dim">
            <span className="font-bold text-white/80">Google</span> Reviews
          </div>
        </div>
      </div>
    </section>
  );
}
