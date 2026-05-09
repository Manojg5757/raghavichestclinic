"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080E1A]/85 backdrop-blur-[20px] border-b border-border-subtle py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Chest Clinic Logo"
            width={48}
            height={48}
            className="object-contain"
          />
          <span className="font-display font-bold text-xl tracking-wide">
            Chest Clinic
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-text-white/90">
          <Link href="#about" className="hover:text-primary-light transition-colors">About</Link>
          <Link href="#services" className="hover:text-primary-light transition-colors">Services</Link>
          <Link href="#reviews" className="hover:text-primary-light transition-colors">Reviews</Link>
          <Link href="#contact" className="hover:text-primary-light transition-colors">Contact</Link>
          <Link
            href="#contact"
            className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-light transition-all shadow-[0_0_15px_rgba(30,111,217,0.3)] font-medium"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#080E1A] border-b border-border-subtle flex flex-col items-center py-8 gap-6 shadow-xl">
          <Link href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg">About</Link>
          <Link href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg">Services</Link>
          <Link href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-lg">Reviews</Link>
          <Link href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg">Contact</Link>
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="px-8 py-3 mt-4 rounded-full bg-primary font-medium"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </nav>
  );
}
