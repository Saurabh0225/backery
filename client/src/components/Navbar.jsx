import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';
import { useCart } from '../context/CartContext';

const Navbar = ({ currentView, setView, onOpenCart }) => {
  const { t } = useTranslation();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'menu', label: t('nav.menu') },
    { id: 'deals', label: t('nav.deals') },
    { id: 'about', label: t('nav.about') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const handleNavClick = (viewId) => {
    setView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full glass shadow-sm border-b border-chocolate-800/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 cursor-pointer select-none group"
        >
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-10 h-10 bg-caramel rounded-full flex items-center justify-center text-cream-50 font-display font-bold text-xl shadow-md"
          >
            🍰
          </motion.div>
          <span className="font-display text-2xl font-bold tracking-tight text-chocolate-800 group-hover:text-caramel transition-colors">
            Banglore Iyangars Bakery
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`relative font-semibold text-sm uppercase tracking-wider transition-colors py-2 ${
                currentView === link.id ? 'text-caramel' : 'text-chocolate-800/80 hover:text-chocolate-800'
              }`}
            >
              {link.label}
              {currentView === link.id && (
                <motion.div
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-caramel rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />

          {/* Cart Icon */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCart}
            className="relative p-3 bg-chocolate-800 text-cream-50 rounded-full shadow-md hover:bg-caramel hover:text-cream-50 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-dustyrose text-chocolate-800 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-cream-50"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Cart for Mobile */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-chocolate-800 hover:text-caramel"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-dustyrose text-chocolate-800 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-chocolate-800 hover:text-caramel focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-chocolate-800/10 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3 flex flex-col items-center">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full py-2 text-center font-bold text-lg rounded-lg ${
                    currentView === link.id
                      ? 'bg-caramel text-cream-50 shadow-sm'
                      : 'text-chocolate-800/80 hover:bg-chocolate-800/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-chocolate-800/10 w-full flex justify-center">
                <LanguageSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
