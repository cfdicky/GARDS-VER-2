import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Calendar, User, Eye } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const categories = ['All', 'Brand Identity', 'Logo Design', 'Photography', 'Videography', 'Social Media Management'];

export default function SelectedWork() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedItem]);

  const filteredItems = activeTab === 'All'
    ? portfolioData
    : portfolioData.filter((item) => item.category === activeTab);

  const nextImage = (e) => {
    if (e) e.stopPropagation();
    if (!selectedItem || !selectedItem.gallery) return;
    setActiveGalleryIndex((prev) => (prev + 1) % selectedItem.gallery.length);
  };

  const prevImage = (e) => {
    if (e) e.stopPropagation();
    if (!selectedItem || !selectedItem.gallery) return;
    setActiveGalleryIndex((prev) => (prev - 1 + selectedItem.gallery.length) % selectedItem.gallery.length);
  };

  return (
    <section id="work" className="py-28 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold">Portfolio</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-2">Selected Work</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`text-xs uppercase tracking-wider px-4 py-2 rounded-full transition-all ${
                  activeTab === cat
                    ? 'bg-brand-text text-brand-bg font-semibold'
                    : 'border border-brand-border text-brand-muted hover:border-brand-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              key={item.id}
              onClick={() => {
                setSelectedItem(item);
                setActiveGalleryIndex(0);
              }}
              className="group relative overflow-hidden rounded-xl bg-brand-card border border-brand-border cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out ${item.filter || ''}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Hover overlay with detail signal */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <Eye size={16} />
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-accent font-semibold">{item.category} — {item.date || item.year}</span>
                    <h3 className="font-serif text-2xl font-light mt-1">{item.title}</h3>
                    <p className="text-xs text-white/70 line-clamp-2 mt-2 font-light">
                      {item.description || "Klik untuk melihat detail portofolio & galeri lengkap."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Immersive Gallery Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 overflow-y-auto flex items-start md:items-center justify-center p-4 md:p-10 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Tutup Galeri"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="w-full max-w-6xl bg-[#111111] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl flex flex-col md:flex-row relative my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Side: Dynamic Image Gallery */}
              <div className="w-full md:w-3/5 h-[40vh] md:h-[70vh] bg-neutral-950 relative flex items-center justify-center group/slider">
                {/* Main Active Image */}
                <motion.img
                  key={activeGalleryIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  src={selectedItem.gallery ? selectedItem.gallery[activeGalleryIndex] : selectedItem.image}
                  alt={`${selectedItem.title} gallery item`}
                  className={`w-full h-full object-contain ${selectedItem.filter || ''}`}
                  referrerPolicy="no-referrer"
                />

                {/* Left Arrow */}
                {selectedItem.gallery && selectedItem.gallery.length > 1 && (
                  <button
                    onClick={prevImage}
                    className="absolute left-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 transition-colors opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 duration-200 cursor-pointer"
                    aria-label="Gambar Sebelumnya"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}

                {/* Right Arrow */}
                {selectedItem.gallery && selectedItem.gallery.length > 1 && (
                  <button
                    onClick={nextImage}
                    className="absolute right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 transition-colors opacity-100 md:opacity-0 md:group-hover/slider:opacity-100 duration-200 cursor-pointer"
                    aria-label="Gambar Selanjutnya"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}

                {/* Index Counter Indicator */}
                {selectedItem.gallery && (
                  <div className="absolute bottom-4 left-4 bg-black/70 px-3 py-1.5 rounded-md text-[10px] text-brand-muted tracking-widest font-mono">
                    {activeGalleryIndex + 1} / {selectedItem.gallery.length}
                  </div>
                )}
              </div>

              {/* Right Side: Showcase Metadata & Thumbnail Selector */}
              <div className="w-full md:w-2/5 p-6 md:p-10 flex flex-col justify-between h-auto max-h-[500px] md:max-h-none md:h-[70vh] overflow-y-auto text-neutral-200">
                <div>
                  <span className="text-[10px] font-semibold tracking-widest text-brand-accent uppercase bg-brand-accent/10 px-2.5 py-1 rounded">
                    {selectedItem.category}
                  </span>
                  
                  <h3 className="font-serif text-3xl md:text-4xl text-white mt-4 font-normal">
                    {selectedItem.title}
                  </h3>

                  {/* Divider */}
                  <div className="w-12 h-[1px] bg-brand-accent/50 my-6"></div>

                  <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6">
                    {selectedItem.description}
                  </p>

                  {/* Project Specs */}
                  <div className="grid grid-cols-2 gap-4 text-xs border-t border-neutral-800 pt-6 mb-6">
                    <div>
                      <span className="text-neutral-500 block mb-1">Client</span>
                      <span className="text-neutral-300 font-medium flex items-center gap-1.5">
                        <User size={13} className="text-brand-accent" />
                        {selectedItem.client || "Secret Client"}
                      </span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block mb-1">{selectedItem.date ? "Date" : "Year"}</span>
                      <span className="text-neutral-300 font-medium flex items-center gap-1.5">
                        <Calendar size={13} className="text-brand-accent" />
                        {selectedItem.date || selectedItem.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Thumbnails Navigation */}
                {selectedItem.gallery && selectedItem.gallery.length > 1 && (
                  <div className="border-t border-neutral-800 pt-6">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500 block mb-3 font-semibold">
                      Explore Gallery
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {selectedItem.gallery.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveGalleryIndex(idx)}
                          className={`aspect-square overflow-hidden rounded-md border-2 transition-all cursor-pointer ${
                            activeGalleryIndex === idx
                              ? 'border-brand-accent scale-95 opacity-100'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt="thumbnail"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}