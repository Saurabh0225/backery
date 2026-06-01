import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
      caption: "Kneading the morning sourdough starters."
    },
    {
      url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      caption: "Artisanal breads fresh out of the oven."
    },
    {
      url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
      caption: "Frosted rose velvet cupcakes assembly line."
    },
    {
      url: "https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=800&q=80",
      caption: "Precision glazing on our custom tiers."
    }
  ];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen space-y-24">
      
      {/* 1. Brand Story & Owner Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Chef Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-caramel/10 to-dustyrose/20 rounded-[40px] blur-2xl" />
          <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden border-8 border-cream-100 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
              alt="Chef Rohit"
              className="w-full h-full object-cover"
            />
            {/* Soft text overlay badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-3xl border border-cream-100/25">
              <Quote className="w-6 h-6 text-caramel mb-1 fill-caramel/20" />
              <p className="text-xs font-bold text-chocolate-850 italic">
                "We don't just bake bread, we bake joy. Every crumb tells a story."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Bio Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="lg:col-span-7 space-y-6"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-caramel">Meet the Baker</span>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold text-chocolate-850 font-display">
            {t('about.title')}
          </h1>
          
          <h3 className="text-lg font-bold text-caramel italic">
            {t('about.subtitle')}
          </h3>

          <div className="space-y-4 text-chocolate-800/80 font-medium text-sm leading-relaxed">
            <p>{t('about.bio_p1')}</p>
            <p>{t('about.bio_p2')}</p>
          </div>

          {/* Quick Facts */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-chocolate-800/10">
            <div>
              <span className="block text-2xl font-extrabold text-chocolate-850 font-display">25+</span>
              <span className="text-[10px] font-bold text-chocolate-800/50 uppercase tracking-wider">Years Heritage</span>
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-chocolate-850 font-display">100%</span>
              <span className="text-[10px] font-bold text-chocolate-800/50 uppercase tracking-wider">Preservative Free</span>
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-chocolate-850 font-display">15k+</span>
              <span className="text-[10px] font-bold text-chocolate-800/50 uppercase tracking-wider">Happy Foodies</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Photo Gallery Carousel Section */}
      <section className="space-y-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-caramel">Visual Tour</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-chocolate-850 mt-1 font-display">
            {t('about.gallery_title')}
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative group">
          <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[36px] overflow-hidden border border-chocolate-850/10 shadow-lg">
            
            {/* Current Slide Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full relative"
              >
                <img
                  src={galleryImages[activeSlide].url}
                  alt="Gallery"
                  className="w-full h-full object-cover"
                />
                
                {/* Caption overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate-900/80 p-6 flex items-end">
                  <p className="text-cream-100 font-bold text-sm sm:text-base">
                    {galleryImages[activeSlide].caption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-cream-50/75 hover:bg-cream-50 text-chocolate-805 rounded-full shadow-md z-10 transition-colors opacity-0 group-hover:opacity-100 duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-cream-50/75 hover:bg-cream-50 text-chocolate-805 rounded-full shadow-md z-10 transition-colors opacity-0 group-hover:opacity-100 duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {galleryImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-350 ${
                  activeSlide === idx ? 'w-6 bg-caramel' : 'w-2.5 bg-chocolate-850/20'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
