import React from 'react';
import { motion } from 'framer-motion';
import { companyInfo } from '../data/company';

export default function Process() {
  return (
    <section className="py-28 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold">Workflow</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-2">The Art of the Process</h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-brand-border hidden md:block" />

          <div className="space-y-12">
            {companyInfo.processSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2 p-4">
                  <div className="p-8 rounded-xl bg-brand-card border border-brand-border shadow-sm hover:border-brand-accent/50 transition-colors">
                    <span className="text-xs font-mono text-brand-accent font-semibold">{item.step}</span>
                    <h3 className="font-serif text-2xl mt-1 mb-2">{item.title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                <div className="relative z-10 w-4 h-4 rounded-full bg-brand-accent border-4 border-brand-bg hidden md:block" />

                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}