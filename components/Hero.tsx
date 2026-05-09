"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function Hero() {
  const words = "Every Breath Matters.".split(" ");

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden animate-breathe">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_bg.png"
          alt="Glowing lungs"
          fill
          priority
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(30,111,217,0.15)_0%,_rgba(8,14,26,0.9)_100%)]" />
      </div>

      {/* Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 bg-white/40 rounded-full animate-floatUp"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${80 + Math.random() * 20}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block border border-accent/30 rounded-full px-4 py-1.5 text-accent text-sm font-medium mb-6 bg-accent/5 backdrop-blur-sm"
        >
          Tiruchirappalli's Trusted Pulmonologist
        </motion.div>

        <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 + 0.3, duration: 0.6 }}
              className="inline-block mr-3 md:mr-4"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-lg md:text-xl text-text-mid max-w-2xl mx-auto mb-10"
        >
          Specialized care for lungs, airways, and respiratory health.
          Expert treatment for asthma, TB, COPD, and sleep disorders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-primary-light transition-all shadow-[0_0_20px_rgba(30,111,217,0.4)] font-medium text-lg"
          >
            Book Appointment →
          </Link>
          <a
            href="tel:+919487475402"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-text-white/20 hover:bg-white/5 transition-all font-medium text-lg flex items-center justify-center gap-2"
          >
            <Phone size={20} />
            +91 94874 75402
          </a>
        </motion.div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="pt-6 border-t border-text-white/10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text-dim font-mono"
        >
          <span>4.0 ★ Google Rating</span>
          <span className="hidden sm:inline">·</span>
          <span>143+ Reviews</span>
          <span className="hidden md:inline">·</span>
          <span>Pulmonology Expert</span>
          <span className="hidden md:inline">·</span>
          <span>Evening Hours Available</span>
        </motion.div>
      </div>
    </section>
  );
}
