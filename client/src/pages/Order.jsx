import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Store, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Order = ({ setView }) => {
  const { t } = useTranslation();
  const { cartItems, cartTotal, isEligibleForDelivery, clearCart } = useCart();

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState('pickup'); // 'pickup' | 'delivery'
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [pickupTime, setPickupTime] = useState('12:00 PM');
  
  // Submit/Confirmation State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const eligibleForDelivery = isEligibleForDelivery();

  const handleOrderTypeChange = (type) => {
    if (type === 'delivery' && !eligibleForDelivery) {
      return; // Do not switch if not eligible
    }
    setOrderType(type);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName || !phone) {
      setErrorMsg('Please fill in your name and phone number.');
      return;
    }

    if (orderType === 'delivery' && !deliveryAddress) {
      setErrorMsg('Please provide a delivery address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    const orderPayload = {
      customerName,
      phone,
      items: cartItems.map(item => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: cartTotal,
      orderType,
      deliveryAddress: orderType === 'delivery' ? deliveryAddress : undefined,
      pickupTime: orderType === 'pickup' ? pickupTime : undefined
    };

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderPayload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order.');
      }

      setOrderConfirmation(data);
      clearCart();
    } catch (err) {
      setErrorMsg(err.message || 'Server error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // SVGs checkmark drawing animation
  const checkmarkVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  // 1. CONFIRMATION SCREEN
  if (orderConfirmation) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-cream-300 rounded-[36px] border border-chocolate-800/10 p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Confetti details */}
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-caramel via-dustyrose to-caramel" />
          
          <div className="w-24 h-24 bg-dustyrose-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <svg className="w-12 h-12 text-caramel" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <motion.path
                variants={checkmarkVariants}
                initial="hidden"
                animate="visible"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h2 className="text-3xl font-extrabold text-chocolate-850 mb-2 font-display">
            {t('order.success_title')}
          </h2>
          <p className="text-sm text-chocolate-800/70 mb-8 max-w-sm mx-auto font-medium">
            {t('order.success_msg')}
          </p>

          <div className="bg-cream-200 border border-chocolate-800/5 rounded-2xl p-6 text-left space-y-4 mb-8">
            <div className="flex justify-between items-center pb-3 border-b border-chocolate-800/10">
              <span className="text-xs font-bold text-chocolate-805/50 uppercase tracking-wider">{t('order.order_id')}</span>
              <span className="text-lg font-mono font-extrabold text-caramel">{orderConfirmation.orderId}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-chocolate-805/50 uppercase tracking-wider">{t('order.status')}</span>
              <span className="text-xs font-bold px-3 py-1 bg-yellow-100 text-yellow-850 rounded-full border border-yellow-250 animate-pulse">
                {t('order.pending')}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-chocolate-805/50 uppercase tracking-wider">Customer</span>
              <span className="text-sm font-bold text-chocolate-800">{orderConfirmation.customerName}</span>
            </div>

            {orderConfirmation.orderType === 'pickup' ? (
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-chocolate-805/50 uppercase tracking-wider">{t('order.pickup_time')}</span>
                <span className="text-sm font-bold text-chocolate-805">{orderConfirmation.pickupTime}</span>
              </div>
            ) : (
              <div className="pt-2 border-t border-chocolate-800/10">
                <span className="text-xs font-bold text-chocolate-805/50 uppercase tracking-wider block mb-1">{t('order.delivery_address')}</span>
                <p className="text-xs text-chocolate-805 font-medium leading-relaxed">{orderConfirmation.deliveryAddress}</p>
              </div>
            )}

            <div className="pt-3 border-t border-chocolate-800/10 flex justify-between items-center">
              <span className="text-sm font-bold text-chocolate-800">{t('order.total')}</span>
              <span className="text-lg font-extrabold text-chocolate-850">₹{orderConfirmation.totalAmount}</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setView('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-4 bg-chocolate-850 text-cream-50 hover:bg-caramel hover:text-cream-50 font-bold rounded-2xl transition-colors shadow-md"
          >
            {t('order.back_to_menu')}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // 2. CHECKOUT OR EMPTY CART STATE
  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center min-h-[70vh] flex flex-col justify-center items-center">
        <span className="text-6xl mb-6">🥐</span>
        <h2 className="text-2xl font-extrabold text-chocolate-850 font-display mb-2">Your Order Box is Empty</h2>
        <p className="text-chocolate-800/60 mb-8 max-w-xs font-medium">Head over to our menu and select some delicious treats to start your order.</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setView('menu')}
          className="px-8 py-4 bg-chocolate-850 text-cream-50 hover:bg-caramel hover:text-cream-50 font-bold rounded-2xl transition-colors shadow-md"
        >
          {t('hero.cta_menu')}
        </motion.button>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-caramel">Checkout</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-chocolate-850 mt-2 font-display mb-4">
          {t('order.title')}
        </h1>
        <p className="text-chocolate-800/70 font-medium">
          {t('order.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Panel */}
        <div className="lg:col-span-7 bg-cream-300 rounded-[32px] border border-chocolate-800/10 p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Customer Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-chocolate-805 mb-2">
                {t('order.name')}
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Rohit Sharma"
                className="w-full bg-cream-200 border border-chocolate-800/10 text-chocolate-850 placeholder-chocolate-800/30 px-5 py-4 rounded-2xl shadow-sm focus:outline-none focus:border-caramel font-semibold text-sm transition-all"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-chocolate-805 mb-2">
                {t('order.phone')}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-cream-200 border border-chocolate-800/10 text-chocolate-850 placeholder-chocolate-800/30 px-5 py-4 rounded-2xl shadow-sm focus:outline-none focus:border-caramel font-semibold text-sm transition-all"
              />
            </div>

            {/* Delivery / Pickup Tab Switcher */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-chocolate-805 mb-2">
                {t('order.order_type')}
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                {/* Store Pickup Button */}
                <button
                  type="button"
                  onClick={() => handleOrderTypeChange('pickup')}
                  className={`flex items-center justify-center gap-2 p-4 rounded-2xl border font-bold text-sm transition-all ${
                    orderType === 'pickup'
                      ? 'bg-chocolate-855 text-cream-50 border-chocolate-850 shadow-md'
                      : 'bg-cream-200 text-chocolate-800 border-chocolate-800/10 hover:bg-chocolate-800/5'
                  }`}
                >
                  <Store className="w-4 h-4" />
                  <span>{t('order.type_pickup')}</span>
                </button>

                {/* Home Delivery Button */}
                <button
                  type="button"
                  disabled={!eligibleForDelivery}
                  onClick={() => handleOrderTypeChange('delivery')}
                  className={`flex items-center justify-center gap-2 p-4 rounded-2xl border font-bold text-sm transition-all ${
                    !eligibleForDelivery 
                      ? 'bg-cream-200/50 text-chocolate-800/30 border-chocolate-800/5 cursor-not-allowed'
                      : orderType === 'delivery'
                        ? 'bg-chocolate-855 text-cream-50 border-chocolate-850 shadow-md'
                        : 'bg-cream-200 text-chocolate-800 border-chocolate-800/10 hover:bg-chocolate-800/5'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>{t('order.type_delivery')}</span>
                </button>
              </div>

              {/* Delivery Eligibility Notice Banner */}
              {!eligibleForDelivery && (
                <p className="mt-2 text-xs text-dustyrose-700 font-bold bg-dustyrose/10 p-3 rounded-xl border border-dustyrose/20">
                  {t('order.delivery_not_eligible')}
                </p>
              )}
            </div>

            {/* Sub-Forms conditionally rendered */}
            <AnimatePresence mode="wait">
              {orderType === 'pickup' ? (
                <motion.div
                  key="pickup-fields"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4 p-5 bg-cream-200 rounded-2xl border border-chocolate-800/5"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-chocolate-805 mb-2 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-caramel" />
                      <span>{t('order.pickup_time')}</span>
                    </label>
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full bg-cream-300 border border-chocolate-800/10 text-chocolate-850 px-4 py-3.5 rounded-xl focus:outline-none focus:border-caramel font-semibold text-sm transition-all"
                    >
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                      <option value="07:00 PM">07:00 PM</option>
                      <option value="09:00 PM">09:00 PM</option>
                    </select>
                  </div>
                  
                  <p className="text-xs text-chocolate-800/60 leading-relaxed">
                    ℹ️ {t('order.pickup_note')}
                  </p>
                  <p className="text-xs text-caramel font-bold">
                    💳 {t('order.pay_pickup_note')}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="delivery-fields"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4 p-5 bg-cream-200 rounded-2xl border border-chocolate-800/5"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-chocolate-805 mb-2">
                      {t('order.delivery_address')}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Apartment/Flat, Street name, Bandra West, Mumbai"
                      className="w-full bg-cream-300 border border-chocolate-800/10 text-chocolate-850 placeholder-chocolate-800/30 px-4 py-3 rounded-xl focus:outline-none focus:border-caramel font-semibold text-sm transition-all"
                    />
                  </div>

                  <p className="text-xs text-chocolate-800/60 leading-relaxed">
                    ℹ️ {t('order.delivery_note')}
                  </p>
                  <p className="text-xs text-caramel font-bold">
                    💳 {t('order.pay_delivery_note')}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            {errorMsg && (
              <p className="text-sm text-red-650 font-bold bg-red-50 p-4 rounded-xl border border-red-200">
                ⚠️ {errorMsg}
              </p>
            )}

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              type="submit"
              className="w-full py-4.5 bg-chocolate-850 hover:bg-caramel text-cream-50 hover:text-cream-50 font-extrabold rounded-2xl tracking-wider uppercase shadow-md flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <span>{isSubmitting ? t('order.submitting') : t('order.submit')}</span>
            </motion.button>
          </form>
        </div>

        {/* Right Order Summary Panel */}
        <div className="lg:col-span-5 bg-cream-300 rounded-[32px] border border-chocolate-800/10 p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="font-display font-bold text-xl text-chocolate-850 pb-4 border-b border-chocolate-800/10">
            {t('order.summary')}
          </h3>

          {/* Cart Item Summary list */}
          <div className="max-h-[300px] overflow-y-auto space-y-3 pr-2 no-scrollbar">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center py-1">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-xl border border-chocolate-800/10 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-chocolate-800 line-clamp-1">{item.name}</h4>
                    <span className="text-xs text-chocolate-800/50">Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-sm text-chocolate-800">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-chocolate-800/10 space-y-3">
            <div className="flex justify-between text-sm font-semibold text-chocolate-800/60">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            
            <div className="flex justify-between text-sm font-semibold text-chocolate-800/60">
              <span>Delivery Charges</span>
              <span className="text-green-700 font-bold">
                {orderType === 'delivery' ? 'FREE' : '—'}
              </span>
            </div>

            <div className="pt-3 border-t border-chocolate-800/10 flex justify-between items-center">
              <span className="font-bold text-chocolate-850 text-base">{t('order.total')}</span>
              <span className="font-display font-extrabold text-2xl text-caramel">
                ₹{cartTotal}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
