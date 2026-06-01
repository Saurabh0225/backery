import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Star, Clock, Utensils } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = ({ setView, featuredProducts }) => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  const handleExplore = () => {
    setView('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center bg-cream-50 overflow-hidden py-12">
        {/* Background Decorative Blobs */}
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-dustyrose-200 rounded-full blur-[120px] opacity-40 pointer-events-none" />
        <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] bg-caramel-200 rounded-full blur-[100px] opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
          >
            {/* Soft Greeting Tag */}
            <motion.span 
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-caramel/10 border border-caramel/25 text-sm font-bold text-caramel tracking-wide uppercase"
            >
              <Star className="w-4 h-4 fill-caramel text-caramel" />
              <span>{t('hero.badge_fresh')}</span>
            </motion.span>

            {/* Bold Typography Title */}
            <motion.h1 
              variants={itemVariants}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-chocolate-850 leading-[1.05] tracking-tight"
            >
              Baking <br />
              <span className="text-caramel italic">Memories</span> <br />
              Since 2001
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={itemVariants}
              className="text-lg text-chocolate-800/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView('menu')}
                className="w-full sm:w-auto px-8 py-4.5 bg-chocolate-850 text-cream-50 hover:bg-caramel hover:text-cream-50 font-bold rounded-2xl tracking-wide shadow-lg flex items-center justify-center gap-2.5 transition-all duration-300"
              >
                <span>{t('hero.cta_order')}</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleExplore}
                className="w-full sm:w-auto px-8 py-4.5 bg-transparent text-chocolate-850 hover:bg-chocolate-800/5 font-bold rounded-2xl tracking-wide border-2 border-chocolate-850/20 flex items-center justify-center gap-2 transition-all"
              >
                <span>{t('hero.cta_menu')}</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Hero Right Visuals */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px]"
            >
              {/* Spinning/floating circle behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-caramel/20 to-dustyrose/30 rounded-full animate-pulse blur-xl" />

              {/* Main Cropped Image Container */}
              <motion.div 
                className="w-full h-full rounded-[40px] overflow-hidden border-8 border-cream-100 shadow-2xl relative animate-float"
              >
                <img 
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80" 
                  alt="Delicious Breads & Pastries" 
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Float Item 1 (Cupcake Overlay) */}
              <motion.div 
                className="absolute -top-6 -right-6 w-24 h-24 bg-cream-100 border border-chocolate-800/10 p-2.5 rounded-3xl shadow-xl animate-float-delayed flex items-center justify-center text-4xl select-none"
                whileHover={{ scale: 1.1, rotate: 15 }}
              >
                🧁
              </motion.div>

              {/* Float Item 2 (Cookie Overlay) */}
              <motion.div 
                className="absolute -bottom-6 -left-6 w-20 h-20 bg-cream-100 border border-chocolate-800/10 p-2.5 rounded-3xl shadow-xl animate-float flex items-center justify-center text-4xl select-none"
                whileHover={{ scale: 1.1, rotate: -15 }}
              >
                🍪
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-chocolate-800/40 hover:text-chocolate-805 cursor-pointer flex flex-col items-center"
            onClick={() => {
              const element = document.getElementById('featured-section');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="text-xs font-bold uppercase tracking-wider mb-1">Scroll Down</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED SIGNATURE CREATIONS */}
      <section id="featured-section" className="py-24 bg-cream-200 border-t border-chocolate-800/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-caramel">Chef's Recommendations</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-chocolate-850 mt-2 font-display">
                Weekly Signatures
              </h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleExplore}
              className="text-sm font-bold text-chocolate-850 hover:text-caramel flex items-center gap-2 border-b-2 border-chocolate-850 hover:border-caramel pb-1 w-fit transition-colors"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts && featuredProducts.slice(0, 3).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
