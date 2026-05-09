"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const galleryImages = [
  { src: "/images/gallery_room.png", alt: "Modern clinic room", className: "col-span-1 md:row-span-2 md:h-full h-64", caption: "Consultation Room" },
  { src: "/images/doctor_portrait.png", alt: "Doctor and patient", className: "col-span-1 md:col-span-1 h-64", caption: "Patient Consultation" },
  { src: "/images/hero_bg.png", alt: "Lung model", className: "col-span-1 md:col-span-1 h-64", caption: "Medical Education" },
  { src: "/images/gallery_room.png", alt: "Medical equipment", className: "col-span-1 md:row-span-2 md:h-full h-64", caption: "Advanced Equipment" },
  { src: "/images/doctor_portrait.png", alt: "Doctor listening", className: "col-span-1 md:col-span-2 h-64", caption: "Attentive Care" },
];

export default function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <section className="py-24 px-6 bg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-text-dim text-sm tracking-widest uppercase mb-4 block">
            FACILITIES
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl">
            Inside Our <span className="text-primary-light">Clinic</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.className}`}
              onClick={() => setIndex(i)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#080E1A]/0 group-hover:bg-[#080E1A]/60 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white font-medium text-lg px-4 text-center">
                  {img.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <Lightbox
          index={index}
          open={index >= 0}
          close={() => setIndex(-1)}
          slides={galleryImages.map(img => ({ src: img.src }))}
        />
      </div>
    </section>
  );
}
