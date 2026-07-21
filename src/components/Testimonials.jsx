import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';

import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  return (
    <section className="py-28 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold">Endorsements</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-2">Client Voices</h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          className="pb-16"
        >
          {testimonialsData.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="p-8 md:p-10 rounded-2xl bg-brand-card border border-brand-border flex flex-col justify-between h-full">
                <div>
                  <div className="flex gap-1 text-brand-accent mb-6">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#C9A66B" stroke="none" />
                    ))}
                  </div>
                  <p className="font-serif italic text-lg text-brand-text leading-relaxed mb-8">
                    &quot;{item.review}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border border-brand-border"
                  />
                  <div>
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="text-xs text-brand-muted">{item.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}