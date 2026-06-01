import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Heart, Award } from 'lucide-react';

const Footer = ({ setView }) => {
  const { t } = useTranslation();

  const handleNavClick = (viewId) => {
    setView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-chocolate-800 text-cream-200 mt-20 border-t border-chocolate-900">
      {/* Badges Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-chocolate-700 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-caramel/20 flex items-center justify-center text-caramel shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-cream-50 font-display text-lg">{t('hero.badge_fresh')}</h4>
            <p className="text-sm text-cream-200/60 mt-0.5">Baked daily with passion and 81+ flaky layers.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-dustyrose/20 flex items-center justify-center text-dustyrose shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-cream-50 font-display text-lg">{t('hero.badge_natural')}</h4>
            <p className="text-sm text-cream-200/60 mt-0.5">No artificial colors, flavors, or preservatives.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-caramel/20 flex items-center justify-center text-caramel shrink-0">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-cream-50 font-display text-lg">{t('hero.badge_love')}</h4>
            <p className="text-sm text-cream-200/60 mt-0.5">Family recipe roots updated for the modern foodie.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Info Block */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍰</span>
            <span className="font-display text-2xl font-bold text-cream-50 tracking-tight">
              Banglore Iyangars Bakery
            </span>
          </div>
          <p className="text-sm text-cream-200/60 leading-relaxed">
            Crafting fresh, aesthetic, and delicious treats for over 25 years. Reimagining traditional baking with modern love.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-lg text-cream-50 mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {['home', 'menu', 'deals', 'about', 'contact'].map((viewId) => (
              <li key={viewId}>
                <button
                  onClick={() => handleNavClick(viewId)}
                  className="hover:text-caramel transition-colors capitalize text-cream-200/70 text-left"
                >
                  {t(`nav.${viewId}`)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours & Info */}
        <div>
          <h4 className="font-display font-bold text-lg text-cream-50 mb-4">Bake Hours</h4>
          <p className="text-sm text-cream-200/70 leading-relaxed">
            {t('contact.hours_val')}
          </p>
          <p className="text-sm text-cream-200/70 mt-4">
            <strong className="text-cream-50">Call/WhatsApp:</strong> <br />
            {t('contact.phone_val')}
          </p>
        </div>

        {/* Newsletter / Vibe */}
        <div className="space-y-4">
          <h4 className="font-display font-bold text-lg text-cream-50">Join the Vibe</h4>
          <p className="text-sm text-cream-200/60 leading-relaxed">
            Subscribe to get secret midnight deal drops and new recipe launches!
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="your.email@gmail.com"
              className="bg-chocolate-700 text-cream-100 placeholder-cream-200/35 text-xs rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-caramel flex-grow min-w-0"
            />
            <button
              type="submit"
              className="bg-caramel hover:bg-caramel-600 text-cream-50 font-bold px-4 py-3 rounded-xl text-xs transition-colors shrink-0"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-chocolate-900 py-6 text-center text-xs text-cream-200/40">
        <p>© {new Date().getFullYear()} Banglore Iyangars Bakery. All Rights Reserved. Baked with 💖 in Mumbai.</p>
      </div>
    </footer>
  );
};

export default Footer;
