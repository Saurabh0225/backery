import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = ({ isOpen, onClose, setView }) => {
  const { t } = useTranslation();
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  const handleCheckout = () => {
    onClose();
    setView('order');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-chocolate-900/60 backdrop-blur-sm z-50"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-cream-100 shadow-2xl z-50 border-l border-chocolate-850/15 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-chocolate-800/10 flex items-center justify-between bg-cream-300">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-caramel" />
                <h2 className="font-display font-bold text-xl text-chocolate-800">
                  {t('cart.title')}
                </h2>
                <span className="bg-caramel text-cream-50 text-xs font-bold px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-chocolate-800/60 hover:text-chocolate-800 hover:bg-chocolate-800/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4 no-scrollbar">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <span className="text-5xl mb-4">🥐</span>
                  <p className="text-chocolate-800/60 font-semibold max-w-[250px]">
                    {t('cart.empty')}
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex gap-4 p-4 bg-cream-300 rounded-2xl border border-chocolate-800/5 shadow-sm"
                  >
                    {/* Item Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl border border-chocolate-800/10 shrink-0"
                    />

                    {/* Item details */}
                    <div className="flex-grow flex flex-col justify-between py-0.5">
                      <div>
                        <h4 className="font-bold text-chocolate-850 leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-sm font-semibold text-caramel mt-1">
                          ₹{item.price}
                        </p>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1.5 bg-chocolate-800/10 p-1 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-chocolate-800 hover:bg-chocolate-800/15 rounded transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center font-bold text-xs text-chocolate-800 select-none">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-chocolate-800 hover:bg-chocolate-800/15 rounded transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 text-dustyrose-700 hover:text-dustyrose-900 hover:bg-dustyrose/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-chocolate-800/10 bg-cream-300 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-chocolate-800/70">
                    {t('cart.subtotal')}
                  </span>
                  <span className="font-display font-bold text-2xl text-chocolate-850">
                    ₹{cartTotal}
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckout}
                  className="w-full py-4 bg-chocolate-800 text-cream-50 hover:bg-caramel hover:text-cream-50 font-bold rounded-2xl tracking-wide shadow-md flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <span>{t('cart.proceed')}</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
