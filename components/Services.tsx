"use client";

import { motion } from "framer-motion";
import { HeartPulse, Stethoscope, Activity, Thermometer, Wind, ShieldAlert } from "lucide-react";

const services = [
  {
    title: "Asthma & Allergy",
    description: "Long-term management of asthma and respiratory allergies tailored to your lifestyle.",
    icon: Wind
  },
  {
    title: "Tuberculosis (TB) Care",
    description: "Expert TB detection, DOTS treatment, and comprehensive follow-up care.",
    icon: ShieldAlert
  },
  {
    title: "COPD Management",
    description: "Chronic obstructive pulmonary disease therapy and lifestyle planning.",
    icon: HeartPulse
  },
  {
    title: "Sleep Apnea",
    description: "Sleep-disordered breathing diagnosis and specialized CPAP management.",
    icon: Activity
  },
  {
    title: "Spirometry & PFT",
    description: "Accurate pulmonary function testing and precise chest X-ray interpretation.",
    icon: Stethoscope
  },
  {
    title: "Respiratory Infections",
    description: "Effective treatment for pneumonia, bronchitis, and acute chest infections.",
    icon: Thermometer
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-bg-mid">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-text-dim text-sm tracking-widest uppercase mb-4 block">
            OUR EXPERTISE
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl">
            Comprehensive <span className="text-primary-light">Respiratory Care</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-card/60 backdrop-blur-[16px] border border-border-subtle p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top border glow effect */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary/30 group-hover:bg-primary transition-colors" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-primary-light opacity-0 group-hover:opacity-100 transition-opacity blur-[2px]" />

              <div className="w-14 h-14 rounded-full bg-accent-soft flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
                <service.icon size={28} strokeWidth={1.5} />
              </div>
              
              <h3 className="font-display font-bold text-xl mb-3 text-text-white">
                {service.title}
              </h3>
              
              <p className="text-text-mid leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
