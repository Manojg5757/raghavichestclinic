"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left Column - Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative Line */}
          <div className="absolute -left-6 top-10 w-[3px] h-12 bg-accent rounded-full hidden md:block" />
          
          <span className="font-mono text-text-dim text-sm tracking-widest uppercase mb-4 block">
            ABOUT US
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-8">
            Breathe Easy. <br />
            <span className="text-primary-light">We've Got You.</span>
          </h2>
          
          <div className="space-y-6 text-text-mid text-lg mb-10">
            <p>
              Located in the heart of Tiruchirappalli, Chest Clinic is dedicated to providing 
              world-class respiratory care. We understand that breathing difficulties can impact 
              every aspect of your life, which is why we approach every case with precision, 
              patience, and empathy.
            </p>
            <p>
              Our patient-first philosophy means you aren't just another appointment. We take 
              the time to listen, properly diagnose, and craft a personalized treatment plan that 
              helps you regain control of your health.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mb-10">
            {["Pulmonologist", "Chest Specialist", "Evening Clinic"].map((tag, i) => (
              <span key={i} className="px-4 py-1.5 rounded-full border border-border-subtle bg-bg-card/50 text-sm text-text-white/80">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-8 pt-6 border-t border-border-subtle font-mono text-sm">
            <div>
              <span className="block text-2xl font-bold text-white mb-1">10+</span>
              <span className="text-text-dim">Years Exp.</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-white mb-1">500+</span>
              <span className="text-text-dim">Patients</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-white mb-1">#1</span>
              <span className="text-text-dim">Trichy's Trusted</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] w-full rounded-[24px] overflow-hidden group"
        >
          <Image
            src="/images/doctor_portrait.png"
            alt="Doctor Portrait"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080E1A] via-transparent to-transparent opacity-80" />
          
          <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-[#111D35]/60 backdrop-blur-[16px] border border-border-subtle transform transition-transform group-hover:translate-y-[-8px]">
            <h3 className="font-display font-bold text-xl mb-1">Dr. S. Kumar, MD</h3>
            <p className="text-primary-light font-medium text-sm">Senior Pulmonologist</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
