"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export default function Hours() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkOpen = () => {
      const now = new Date();
      const hour = now.getHours();
      const day = now.getDay(); // 0 = Sunday
      
      if (day === 0) {
        setIsOpen(false);
      } else {
        const morningOpen = hour >= 10 && hour < 13;
        const eveningOpen = hour >= 18 && hour < 21;
        setIsOpen(morningOpen || eveningOpen);
      }
    };
    
    checkOpen();
    const interval = setInterval(checkOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 px-6 bg-bg-mid">
      <div className="max-w-3xl mx-auto bg-bg-card/40 backdrop-blur-md border border-border-subtle rounded-3xl p-8 md:p-12 text-center">
        <Clock className="mx-auto text-accent mb-6" size={40} />
        <h2 className="font-display font-bold text-3xl mb-8">Consultation Hours</h2>
        
        <div className="space-y-4 text-lg">
          <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/5 pb-4">
            <span className="font-medium text-text-white mb-2 md:mb-0">Monday – Saturday</span>
            <span className="text-text-mid font-mono text-base tracking-wide">
              10:00 AM – 1:00 PM <span className="text-border-subtle mx-2">|</span> 6:00 PM – 9:00 PM
            </span>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-2">
            <span className="font-medium text-text-white mb-2 md:mb-0">Sunday</span>
            <span className="text-primary-light italic text-base">Emergency consultations only</span>
          </div>
        </div>

        <div className="mt-10 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/20 border border-white/5">
          <div className="relative flex h-3 w-3">
            {isOpen && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isOpen ? 'bg-green-500' : 'bg-red-500'}`}></span>
          </div>
          <span className="font-medium text-sm text-text-white/80">
            {isOpen ? "Currently Open for Walk-ins" : "Currently Closed"}
          </span>
        </div>
      </div>
    </section>
  );
}
