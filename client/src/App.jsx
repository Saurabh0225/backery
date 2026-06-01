import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Loader } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

// Import Views
import Home from './pages/Home';
import Menu from './pages/Menu';
import Deals from './pages/Deals';
import Order from './pages/Order';
import Location from './pages/Location';
import About from './pages/About';

const App = () => {
  const { t } = useTranslation();
  const [currentView, setView] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Floating WhatsApp Connection
  const handleWhatsAppFloat = () => {
    const phone = '919876543210';
    const message = encodeURIComponent(t('contact.whatsapp_msg'));
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  // Fetch Products & Deals on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch products
        const prodRes = await fetch('http://localhost:5000/api/products');
        const prodData = await prodRes.json();
        
        // Fetch deals
        const dealsRes = await fetch('http://localhost:5000/api/deals');
        const dealsData = await dealsRes.json();

        setProducts(prodData);
        setDeals(dealsData);
      } catch (err) {
        console.warn('Backend API connection failed, falling back to static mock data...', err);
        // Fallback static mock data for demo robustness
        const fallbackProducts = [
          {
            id: "cake-1",
            name: "Midnight Chocolate Fudge Cake",
            category: "cakes",
            price: 950,
            description: "Decadent dark chocolate layers smothered in rich fudge ganache and topped with chocolate flakes. Pure bliss.",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
            tag: "Best Seller"
          },
          {
            id: "cake-2",
            name: "Dusty Rose Cardamom Cake",
            category: "cakes",
            price: 1200,
            description: "An elegant pistachio sponge layered with rosewater-infused buttercream and finished with edible organic rose petals.",
            image: "https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=600&q=80",
            tag: "Signature"
          },
          {
            id: "pastry-1",
            name: "Flaky Butter Croissant",
            category: "pastries",
            price: 120,
            description: "Classic French croissant with 81 micro-layers, baked to golden perfection. Crispy on the outside, pillowy inside.",
            image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
            tag: "Freshly Baked"
          },
          {
            id: "cookie-1",
            name: "Gooey Sea Salt Choco-Chip",
            category: "cookies",
            price: 80,
            description: "Thick, soft-baked cookie loaded with dark chocolate chunks and finished with a pinch of flaky sea salt.",
            image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
            tag: "Warm & Gooey"
          },
          {
            id: "cupcake-1",
            name: "Dusty Rose Velvet Cupcake",
            category: "cupcakes",
            price: 110,
            description: "Delicate red velvet sponge topped with a swirl of silky cream cheese frosting and a single gold flake.",
            image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
            tag: "Insta-Worthy"
          },
          {
            id: "bread-1",
            name: "Artisanal Sourdough Boule",
            category: "breads",
            price: 250,
            description: "Naturally leavened sourdough bread with a blistered, crispy crust and a wild, open-crumb interior. Tangy & fresh.",
            image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
            tag: "Wild Yeast"
          }
        ];

        const fallbackDeals = [
          {
            id: "deal-1",
            title: "Baker's Dozen Cookie Box",
            description: "Get 13 of our freshly baked cookies (Choco-chip, Red Velvet, Brownie) for the price of 10! Share the love.",
            discountPrice: 600,
            originalPrice: 850,
            image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
            badge: "Most Popular",
            expiresInHours: 24,
            items: [
              { productId: "cookie-1", name: "Gooey Sea Salt Choco-Chip", quantity: 5, price: 80 }
            ]
          }
        ];

        setProducts(fallbackProducts);
        setDeals(fallbackDeals);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Frame transition settings for page routes
  const pageVariants = {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
    exit: { opacity: 0, x: 10, transition: { duration: 0.25, ease: 'easeIn' } }
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return <Home setView={setView} featuredProducts={products} />;
      case 'menu':
        return <Menu products={products} />;
      case 'deals':
        return <Deals deals={deals} />;
      case 'order':
        return <Order setView={setView} />;
      case 'contact':
        return <Location />;
      case 'about':
        return <About />;
      default:
        return <Home setView={setView} featuredProducts={products} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-caramel selection:text-cream-50">
      
      {/* Navbar Header */}
      <Navbar
        currentView={currentView}
        setView={setView}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Primary Main Routing Layout */}
      <main className="flex-grow">
        {loading ? (
          <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
            <Loader className="w-8 h-8 text-caramel animate-spin" />
            <p className="text-sm font-semibold text-chocolate-800/60">Fetching sweet goodies...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        setView={setView}
      />

      {/* Footer Details */}
      <Footer setView={setView} />

      {/* Floating Bottom-Right WhatsApp Contact Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWhatsAppFloat}
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-cream-50 p-4 rounded-full shadow-2xl border-4 border-cream-100 hover:bg-[#20ba59] transition-colors flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6 fill-cream-50 text-[#25D366]" />
      </motion.button>
    </div>
  );
};

export default App;
