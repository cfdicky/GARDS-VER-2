import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Camera, Sparkles, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { companyInfo } from '../data/company';
import { portfolioData } from '../data/portfolio';

export default function Hero() {
  const [currentIdx, setCurrentIdx] = useState(0);

  // Preload all portfolio images on mount for instant rendering
  useEffect(() => {
    portfolioData.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, []);

  // Auto-cycle through portfolio images every 8 seconds, resetting the timer on manual index changes
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % portfolioData.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIdx]);

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % portfolioData.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + portfolioData.length) % portfolioData.length);
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-accent font-semibold mb-4 border-b border-brand-accent/30 pb-1">
            Creative Studio
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal leading-[1.05] tracking-tight mb-8">
            We Build <br />
            <span className="italic font-light text-brand-accent">Creative</span> Experiences.
          </h1>
          <p className="text-brand-muted text-base md:text-lg font-light max-w-xl mb-10 leading-relaxed">
            {companyInfo.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-text text-brand-bg text-xs uppercase tracking-widest hover:bg-brand-accent transition-colors duration-300"
            >
              View Work <ArrowDownRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-brand-border text-brand-text text-xs uppercase tracking-widest hover:border-brand-accent transition-colors duration-300"
            >
              Start Project
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Interactive Slideshow Card */}
          <div 
            onClick={() => setCurrentIdx((prev) => (prev + 1) % portfolioData.length)}
            className="group relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-brand-border cursor-pointer bg-brand-card shadow-lg hover:shadow-xl transition-all duration-500"
          >
            <AnimatePresence>
              <motion.img
                key={currentIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                src={portfolioData[currentIdx].image}
                alt={portfolioData[currentIdx].title}
                className={`absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-[filter] duration-700 ${portfolioData[currentIdx].filter || ''}`}
                loading="eager"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />

            {/* Tap/Click Hint Overlay */}
            <div className="absolute inset-x-0 top-0 p-4 flex justify-between items-center bg-gradient-to-b from-black/55 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-[9px] text-white/80 font-mono tracking-widest uppercase flex items-center gap-1.5">
                <Eye size={12} className="text-brand-accent" />
                Klik gambar untuk berikutnya
              </span>
              <span className="text-[10px] bg-brand-accent/20 border border-brand-accent/30 text-brand-accent px-2 py-0.5 rounded font-mono font-bold">
                {currentIdx + 1} / {portfolioData.length}
              </span>
            </div>

            {/* Left & Right Control Arrows */}
            <div className="absolute inset-y-0 inset-x-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={handlePrev}
                className="p-2 rounded-full bg-black/60 hover:bg-brand-accent text-white border border-white/10 transition-colors cursor-pointer"
                aria-label="Previous portfolio project"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-full bg-black/60 hover:bg-brand-accent text-white border border-white/10 transition-colors cursor-pointer"
                aria-label="Next portfolio project"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Active Project Label */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end text-white pointer-events-none">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-brand-accent font-semibold block mb-1">
                  {portfolioData[currentIdx].category}
                </span>
                <h4 className="font-serif text-2xl font-light">
                  {portfolioData[currentIdx].title}
                </h4>
              </div>
              <span className="text-[10px] text-white/50 font-mono tracking-wider">
                {portfolioData[currentIdx].year}
              </span>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 bg-brand-card border border-brand-border p-4 rounded-xl shadow-xl hidden md:flex items-center gap-3 backdrop-blur-md pointer-events-none"
          >
            <div className="p-2 rounded-lg bg-brand-accent/10 text-brand-accent">
              <Camera size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold">Cinematic Visuals</p>
              <p className="text-[10px] text-brand-muted">Photography & Film</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -right-6 bg-brand-card border border-brand-border p-4 rounded-xl shadow-xl hidden md:flex items-center gap-3 backdrop-blur-md pointer-events-none"
          >
            <div className="p-2 rounded-lg bg-brand-accent/10 text-brand-accent">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold">Brand & Logo</p>
              <p className="text-[10px] text-brand-muted">Identity & Social Media</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-[10px] tracking-widest uppercase text-brand-muted">Scroll</span>
        <div className="w-[1px] h-8 bg-brand-border relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 32] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-brand-accent"
          />
        </div>
      </div>
    </section>
  );
}