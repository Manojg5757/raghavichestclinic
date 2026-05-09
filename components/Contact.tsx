"use client";

import dynamic from 'next/dynamic';
import { MapPin, Phone, Clock, MessageSquare } from 'lucide-react';

const Map = dynamic(() => Promise.resolve(() => (
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.89531853683!2d78.6956!3d10.807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf50000000000%3A0x0!2sSrinivasan%20Complex!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: 0, minHeight: '400px' }}
    allowFullScreen={false}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="rounded-2xl grayscale contrast-125 opacity-90"
  ></iframe>
)), { ssr: false });

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-bg relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left - Info */}
        <div>
          <span className="font-mono text-text-dim text-sm tracking-widest uppercase mb-4 block">
            GET IN TOUCH
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-10">
            Book Your <span className="text-primary-light">Appointment</span>
          </h2>
          
          <div className="space-y-8 mb-12">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-soft flex items-center justify-center text-accent shrink-0 mt-1">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Clinic Address</h4>
                <p className="text-text-mid leading-relaxed">
                  Srinivasan Complex, 145/74-C, Salai Rd,<br />
                  Annamalai Nagar, Tiruchirappalli<br />
                  Tamil Nadu 620018
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-soft flex items-center justify-center text-accent shrink-0 mt-1">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                <a href="tel:+919487475402" className="text-primary-light hover:underline text-lg">
                  +91 94874 75402
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-soft flex items-center justify-center text-accent shrink-0 mt-1">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Evening Clinic</h4>
                <p className="text-text-mid">Opens at 6:00 PM</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+919487475402"
              className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-light transition-all text-center font-medium shadow-[0_0_15px_rgba(30,111,217,0.3)]"
            >
              Call to Book
            </a>
            <a
              href="https://wa.me/919487475402"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full border border-border-subtle hover:bg-white/5 transition-all flex items-center justify-center gap-2 font-medium"
            >
              <MessageSquare size={20} className="text-[#25D366]" />
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Right - Map */}
        <div className="h-full min-h-[400px] rounded-2xl overflow-hidden border border-border-subtle p-2 bg-bg-card/50 backdrop-blur-sm relative group">
          <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl pointer-events-none transition-colors group-hover:border-primary/50" z-index={10} />
          <div className="w-full h-full rounded-xl overflow-hidden bg-bg-mid">
            <Map />
          </div>
        </div>
        
      </div>
    </section>
  );
}
