import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';

const Location = () => {
  const { t } = useTranslation();

  const handleWhatsAppClick = () => {
    const phone = '919876543210';
    const message = encodeURIComponent(t('contact.whatsapp_msg'));
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const contactCards = [
    {
      icon: <MapPin className="w-6 h-6 text-caramel" />,
      title: t('contact.address_label'),
      value: t('contact.address_val'),
      delay: 0.1
    },
    {
      icon: <Clock className="w-6 h-6 text-caramel" />,
      title: t('contact.hours_label'),
      value: t('contact.hours_val'),
      delay: 0.2
    },
    {
      icon: <Phone className="w-6 h-6 text-caramel" />,
      title: t('contact.phone_label'),
      value: t('contact.phone_val'),
      delay: 0.3
    }
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-caramel">Find Us</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-chocolate-850 mt-2 font-display mb-4">
          {t('contact.title')}
        </h1>
        <p className="text-chocolate-800/70 font-medium">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Info Columns */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            {contactCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 100, damping: 15, delay: card.delay }}
                className="flex items-start gap-4 p-6 bg-cream-300 rounded-[28px] border border-chocolate-800/5 shadow-sm"
              >
                <div className="w-12 h-12 bg-caramel/10 border border-caramel/20 rounded-2xl flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-chocolate-800/50 mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm font-bold text-chocolate-850 leading-relaxed">
                    {card.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Connect CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-6 bg-cream-300 rounded-[28px] border border-chocolate-800/5 shadow-sm text-center lg:text-left space-y-4"
          >
            <h3 className="font-display font-bold text-lg text-chocolate-850">
              Got a Custom Order Query?
            </h3>
            <p className="text-xs text-chocolate-800/75 leading-relaxed">
              We cater for bulk corporate orders, custom theme cakes, wedding spreads, and private brunch caterings. Drop us a text!
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="w-full py-4 bg-[#25D366] hover:bg-[#20ba59] text-cream-50 font-bold rounded-2xl flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <MessageCircle className="w-5 h-5 fill-cream-50 text-[#25D366]" />
              <span>{t('contact.whatsapp_btn')}</span>
            </button>
          </motion.div>
        </div>

        {/* Right Map Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 bg-cream-300 rounded-[36px] border border-chocolate-800/10 overflow-hidden shadow-sm h-[400px] lg:h-auto min-h-[400px]"
        >
          {/* Coordinates: 19.0760 N, 72.8777 E (Linking Rd, Bandra West is a great match) */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.43391789728!2d73.0805!3d19.2396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bd778b4081c7%3A0x882a9dbcd767a493!2sKongaon%2C+Maharashtra+421311!5e0!3m2!1sen!2sin!4v1717250000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Banglore Iyangars Bakery Location"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
};

export default Location;
