"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  const quote = "Because your lungs work every second of your life — so do we.".split(" ");

  const reasons = [
    "Specialized Pulmonology Focus",
    "Convenient Evening Hours",
    "Central Trichy Location (Annamalai Nagar)",
    "Patient-First Care Approach"
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#0A2463] to-[#1E6FD9] relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#64D9F5]/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left - Quote */}
        <div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl italic leading-tight text-white mb-6">
            {quote.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                className="inline-block mr-3 lg:mr-4"
              >
                {word}
              </motion.span>
            ))}
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mt-8" />
        </div>

        {/* Right - Reasons Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col justify-center"
            >
              <CheckCircle2 className="text-accent mb-4" size={28} />
              <p className="font-medium text-white text-lg leading-snug">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
