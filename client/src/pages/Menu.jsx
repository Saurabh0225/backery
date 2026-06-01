import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Menu = ({ products }) => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: t('categories.all') },
    { id: 'cakes', label: t('categories.cakes') },
    { id: 'pastries', label: t('categories.pastries') },
    { id: 'cookies', label: t('categories.cookies') },
    { id: 'cupcakes', label: t('categories.cupcakes') },
    { id: 'breads', label: t('categories.breads') },
    { id: 'beverages', label: t('categories.beverages') },
  ];

  // Filtering products
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-caramel">Fresh Every Morning</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-chocolate-850 mt-2 font-display mb-4">
          {t('menu.title')}
        </h1>
        <p className="text-chocolate-800/70 font-medium">
          {t('menu.subtitle')}
        </p>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="space-y-6 mb-12">
        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pastries, cakes, breads..."
            className="w-full bg-cream-300 border border-chocolate-800/10 text-chocolate-800 placeholder-chocolate-800/40 px-5 py-4 pl-12 rounded-2xl shadow-sm focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel font-semibold text-sm transition-all"
          />
          <Search className="w-5 h-5 text-chocolate-800/40 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Categories Tab Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto py-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`relative px-5 py-3 rounded-full text-xs font-extrabold tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'text-cream-50 bg-chocolate-850 shadow-md scale-105'
                  : 'text-chocolate-850 bg-chocolate-850/5 hover:bg-chocolate-850/10'
              }`}
            >
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid List of Products */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
            >
              <ProductCard product={product} index={idx} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="py-20 text-center flex flex-col items-center justify-center">
          <span className="text-6xl mb-4">🥐</span>
          <h3 className="text-xl font-bold text-chocolate-800 font-display">No Treats Found</h3>
          <p className="text-chocolate-800/60 mt-1 max-w-xs">We couldn't find any items matching "{searchQuery}" in this category.</p>
        </div>
      )}
    </div>
  );
};

export default Menu;
