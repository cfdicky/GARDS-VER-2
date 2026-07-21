import React from 'react';
import { motion } from 'framer-motion';
import { companyInfo } from '../data/company';

export default function Values() {
  return (
    <section id="about" className="py-28 bg-brand-card/40 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-20">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative aspect-[4/5] rounded-2xl overflow-hidden border border-brand-border bg-brand-card flex flex-col justify-between p-10 md:p-14 text-left shadow-sm"
          >
            {/* Background elegant details */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
            
            {/* Elegant Quotation Mark */}
            <div className="text-brand-accent text-7xl md:text-8xl font-serif leading-none select-none">“</div>
            
            {/* Quote text and author */}
            <div className="flex-1 flex flex-col justify-center">
              <p className="font-serif text-2xl md:text-3xl text-brand-text leading-relaxed tracking-tight italic">
                Desain bukan hanya apa yang terlihat dan dirasakan. Desain adalah bagaimana ia bekerja.
              </p>
              <div className="w-12 h-[1px] bg-brand-accent/50 my-6" />
              <p className="text-xs uppercase tracking-widest text-brand-muted font-sans font-semibold">
                — Steve Jobs
              </p>
            </div>
            
            {/* Bottom meta-labels */}
            <div className="text-[10px] uppercase tracking-widest text-brand-muted/40 font-mono mt-auto flex justify-between items-center w-full border-t border-brand-border pt-6">
              <span>Gards Creative</span>
              <span>Philosophy // 2026</span>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold">Philosophy</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-2 mb-8 leading-tight">
              Humanizing the Digital Experience
            </h2>

            <div className="space-y-6">
              {companyInfo.principles.map((principle) => (
                <div key={principle.title} className="border-b border-brand-border pb-4">
                  <h3 className="font-serif text-xl mb-1">{principle.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{principle.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-brand-border pt-12">
          {companyInfo.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="font-serif text-4xl md:text-6xl text-brand-text font-light">
                {stat.value}{stat.suffix}
              </span>
              <p className="text-xs uppercase tracking-widest text-brand-muted mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}