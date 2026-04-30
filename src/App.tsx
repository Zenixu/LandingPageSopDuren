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
import PromoBanner from './components/PromoBanner';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import TestimonialSection from './components/TestimonialSection';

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

            {/* Promo Banner */}
            <PromoBanner />

            {/* Sections */}
            <main>
              {/* A. Hero */}
              <HeroSection />

              {/* C. Marquee */}
              <MarqueeBar />

              {/* D. About */}
              <AboutSection />

              {/* D2. Testimonials */}
              <TestimonialSection />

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

            {/* Floating WhatsApp CTA (Global) */}
            <FloatingWhatsApp />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
