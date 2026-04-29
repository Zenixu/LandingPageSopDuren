import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeBar from './components/MarqueeBar';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import MenuSection from './components/MenuSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen onComplete={handleLoadComplete} />

      {/* Main site */}
      <AnimatePresence>
        {loaded && (
          <motion.div
            key="main-site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Navigation */}
            <Navbar />

            {/* Sections */}
            <main>
              {/* A. Hero */}
              <HeroSection />

              {/* C. Marquee */}
              <MarqueeBar />

              {/* D. About */}
              <AboutSection />

              {/* E. Features */}
              <FeaturesSection />

              {/* F. Menu/Gallery */}
              <MenuSection />

              {/* G. Location & Hours */}
              <LocationSection />
            </main>

            {/* H. Footer */}
            <Footer />

            {/* Scroll to top button */}
            <ScrollToTop />

            {/* Floating CTA (mobile) */}
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 md:hidden"
            >
              <motion.a
                href="https://www.grab.com/id/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #E5B80B 0%, #B8920A 100%)',
                  color: '#1A1A1A',
                  fontFamily: 'Inter, sans-serif',
                  boxShadow: '0 8px 32px rgba(229,184,11,0.35)',
                }}
              >
                🛵 Pesan Sekarang
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
