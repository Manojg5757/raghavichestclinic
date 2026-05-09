"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Book Appointment",
    desc: "Call or walk in during evening hours for a consultation."
  },
  {
    number: "02",
    title: "Consultation & Diagnosis",
    desc: "Thorough examination, spirometry, and X-ray if needed."
  },
  {
    number: "03",
    title: "Personalized Treatment",
    desc: "Tailored plan and follow-up care schedule to ensure recovery."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="font-mono text-text-dim text-sm tracking-widest uppercase mb-4 block">
          THE PROCESS
        </span>
        <h2 className="font-display font-bold text-4xl md:text-5xl">
          Your Path to <span className="text-primary-light">Better Breathing</span>
        </h2>
      </div>

      <div className="relative">
        {/* Desktop Connecting Line */}
        <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-primary/10 via-primary to-primary/10"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-6 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.3 }}
              className="flex flex-col items-center text-center relative"
            >
              <div className="w-24 h-24 rounded-full bg-bg border-4 border-bg-mid flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(30,111,217,0.15)] relative">
                {/* Connecting Line for Mobile */}
                {i !== steps.length - 1 && (
                  <div className="md:hidden absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-12 bg-border-subtle" />
                )}
                
                <div className="absolute inset-2 rounded-full border border-primary-glow flex items-center justify-center">
                  <span className="font-display font-bold text-2xl text-primary-light">
                    {step.number}
                  </span>
                </div>
              </div>
              
              <h3 className="font-display font-bold text-xl mb-3 text-white">
                {step.title}
              </h3>
              <p className="text-text-mid max-w-xs">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
