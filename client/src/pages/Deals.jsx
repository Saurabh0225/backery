import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, Percent, Sparkles, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Countdown Timer Component
const DealTimer = ({ hours }) => {
  const [timeLeft, setTimeLeft] = useState(hours * 3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-1.5 bg-dustyrose/20 text-chocolate-850 px-3 py-1.5 rounded-full text-xs font-bold font-mono">
      <Clock className="w-3.5 h-3.5" />
      <span>{formatTime(timeLeft)}</span>
    </div>
  );
};

const Deals = ({ deals }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const [claimedId, setClaimedId] = useState(null);

  const handleClaimDeal = (deal) => {
    // Add all items in the combo deal to the cart
    // We treat the deal as a composite product or add its constituent products.
    // To make it easy and let the user see the exact item list, we can add the items.
    // Or we can add it as a single package product! Let's add it as a package product.
    const packageProduct = {
      id: deal.id,
      name: deal.title,
      price: deal.discountPrice,
      image: deal.image
    };
    
    addToCart(packageProduct, 1);
    setClaimedId(deal.id);
    setTimeout(() => setClaimedId(null), 1500);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-caramel">Sweet Savings</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-chocolate-850 mt-2 font-display mb-4">
          {t('deals.title')}
        </h1>
        <p className="text-chocolate-800/70 font-medium">
          {t('deals.subtitle')}
        </p>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {deals.map((deal, idx) => {
          const discountPct = Math.round(((deal.originalPrice - deal.discountPrice) / deal.originalPrice) * 100);
          
          return (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, damping: 15, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-cream-300 rounded-[32px] overflow-hidden border border-chocolate-800/10 shadow-sm hover:shadow-xl transition-all flex flex-col h-full relative"
            >
              {/* Image & Badge overlay */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-900/40 via-transparent to-transparent pointer-events-none" />

                {/* Pulsing Badge */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="absolute top-4 left-4 bg-chocolate-850 text-cream-50 text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md z-10 flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-dustyrose" />
                  <span>{deal.badge}</span>
                </motion.div>

                {/* Percentage Ribbon */}
                <div className="absolute top-4 right-4 bg-caramel text-cream-50 font-bold px-3 py-1.5 rounded-xl shadow-md text-xs flex items-center gap-0.5">
                  <Percent className="w-3.5 h-3.5" />
                  <span>{discountPct}% OFF</span>
                </div>
              </div>

              {/* Deal Info */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Timer row */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold tracking-widest text-caramel uppercase">Limited Time Deal</span>
                  <DealTimer hours={deal.expiresInHours} />
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-chocolate-850 mb-2 leading-tight">
                  {deal.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-chocolate-800/70 mb-6 leading-relaxed flex-grow">
                  {deal.description}
                </p>

                {/* Combo Contents */}
                <div className="mb-6 p-4 bg-cream-200 rounded-2xl border border-chocolate-800/5">
                  <span className="text-[10px] font-bold tracking-widest text-chocolate-800/50 uppercase block mb-2">Package Includes</span>
                  <ul className="text-xs font-bold text-chocolate-850 space-y-1.5">
                    {deal.items.map((item, i) => (
                      <li key={i} className="flex justify-between items-center">
                        <span className="text-chocolate-800/80">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="text-chocolate-800/40 font-mono">₹{item.price} each</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prices & Action Button */}
                <div className="flex items-center justify-between gap-4 mt-auto">
                  <div>
                    <span className="text-xs text-chocolate-800/50 line-through block">
                      ₹{deal.originalPrice}
                    </span>
                    <span className="font-display font-bold text-2xl text-caramel">
                      ₹{deal.discountPrice}
                    </span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleClaimDeal(deal)}
                    className={`px-6 py-3.5 rounded-2xl font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm transition-all ${
                      claimedId === deal.id
                        ? 'bg-dustyrose text-chocolate-800'
                        : 'bg-chocolate-850 text-cream-50 hover:bg-caramel hover:text-cream-50'
                    }`}
                  >
                    {claimedId === deal.id ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3px]" />
                        <span>Added Package</span>
                      </>
                    ) : (
                      <>
                        <span>{t('deals.claim')}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Deals;
