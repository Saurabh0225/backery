import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, index }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  // Stagger entry configurations
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay: index * 0.05
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-cream-300 rounded-3xl overflow-hidden border border-chocolate-800/10 shadow-sm hover:shadow-xl hover:border-caramel/40 transition-all flex flex-col h-full group"
    >
      {/* Product Image & Badge */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Floating Tag */}
        {product.tag && (
          <div className="absolute top-4 left-4 bg-chocolate-800 text-cream-50 text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md z-10">
            {product.tag}
          </div>
        )}
        
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-chocolate-900/10 to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Price & Name */}
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-display font-bold text-lg text-chocolate-850 line-clamp-1 leading-tight group-hover:text-caramel transition-colors">
            {product.name}
          </h3>
          <span className="font-bold text-caramel shrink-0 text-lg">
            ₹{product.price}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-chocolate-800/70 mb-6 flex-grow leading-relaxed line-clamp-3">
          {product.description}
        </p>

        {/* Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-sm transition-all ${
            added 
              ? 'bg-dustyrose text-chocolate-800' 
              : 'bg-chocolate-800 text-cream-50 hover:bg-caramel hover:text-cream-50'
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4 stroke-[3px]" />
              <span>{t('menu.added')}</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 stroke-[3px]" />
              <span>{t('menu.add_to_order')}</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
