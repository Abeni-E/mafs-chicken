import React, { useCallback, useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { AnimatePresence, motion } from 'motion/react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { ToastNotification } from './components/ToastNotification';
import { CartProvider } from './context/CartContext';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { MenuOrderPage } from './pages/MenuOrderPage';
import type { OrderReceipt, PageRoute } from './types';

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [orderReceipt, setOrderReceipt] = useState<OrderReceipt | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#140F0C] text-[#F3ECE4]">
      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <HomePage
                onNavigate={navigate}
                onNavigateToMenu={() => navigate('menu')}
              />
            </motion.div>
          )}

          {currentPage === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <MenuOrderPage onProceedToCheckout={() => navigate('checkout')} />
            </motion.div>
          )}

          {currentPage === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <CheckoutPage
                onBackToMenu={() => navigate('menu')}
                onOrderPlaced={(receipt) => setOrderReceipt(receipt)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        onProceedToCheckout={() => navigate('checkout')}
        onBrowseMenu={() => navigate('menu')}
      />

      <OrderConfirmationModal
        receipt={orderReceipt}
        onClose={() => {
          setOrderReceipt(null);
          if (currentPage === 'checkout') {
            navigate('menu');
          }
        }}
        onBackHome={() => navigate('home')}
      />

      <ToastNotification />
    </div>
  );
}

export default function App() {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  return (
    <CartProvider>
      {mapsApiKey ? (
        <APIProvider
          apiKey={mapsApiKey}
          language="en"
          region="ET"
          libraries={['places', 'marker']}
        >
          <AppShell />
        </APIProvider>
      ) : (
        <AppShell />
      )}
    </CartProvider>
  );
}
