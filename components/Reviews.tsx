"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { reviews } from '@/lib/reviews';

import 'swiper/css';
import 'swiper/css/pagination';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 px-6 bg-bg-mid overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-text-dim text-sm tracking-widest uppercase mb-4 block">
            PATIENT STORIES
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl">
            What Our <span className="text-primary-light">Patients Say</span>
          </h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          className="pb-16 px-4"
        >
          {reviews.map((review, idx) => (
            <SwiperSlide key={idx} className="h-auto">
              <div className="h-full bg-bg-card/40 backdrop-blur-md border border-border-subtle rounded-2xl p-8 relative flex flex-col">
                <Quote className="absolute top-6 right-6 text-primary/20" size={64} />
                
                <div className="flex gap-1 text-accent mb-6">
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" stroke="none" />
                  ))}
                </div>

                <p className="text-text-white/90 text-lg leading-relaxed flex-grow mb-8 relative z-10">
                  "{review.text}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{review.name}</h4>
                    <span className="text-xs text-text-dim flex items-center gap-1">
                      <span className="font-semibold text-white/60">Google</span> Review
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Global CSS override for swiper pagination dots */}
      <style jsx global>{`
        .swiper-pagination-bullet {
          background-color: var(--text-dim) !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background-color: var(--primary-light) !important;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
