import React from 'react';
import { motion } from 'framer-motion';
import { servicesData } from '../data/services';

export default function Services() {
  return (
    <section id="services" className="py-28 bg-brand-card/40 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold">Capabilities</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-2 leading-tight">
              Crafting the Future of Your Brand
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-brand-muted text-base font-light leading-relaxed">
              Kami menyatukan pemikiran strategis dan kebebasan bereksplorasi secara visual. Dari konsep identitas hingga eksekusi media sinematik, kami memberikan dampak nyata bagi merek Anda.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((svc) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-xl border border-brand-border bg-brand-card hover:border-brand-accent transition-colors duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="text-xs font-mono text-brand-accent mb-4 block">{svc.id}</span>
                <h3 className="font-serif text-xl font-medium mb-3 group-hover:text-brand-accent transition-colors">
                  {svc.name}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed font-light">{svc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}