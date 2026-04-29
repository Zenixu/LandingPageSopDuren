import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Tentang', href: '#about' },
  { label: 'Fasilitas', href: '#features' },
  { label: 'Menu', href: '#menu' },
  { label: 'Lokasi', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? 'rgba(26,26,26,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(229,184,11,0.15)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col leading-tight cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <span
              className="font-display text-xl font-bold"
              style={{ color: '#E5B80B' }}
            >
              Mat Jibrut
            </span>
            <span
              className="text-[10px] tracking-[0.2em] uppercase"
              style={{ color: 'rgba(253,252,251,0.5)', fontFamily: 'Inter, sans-serif' }}
            >
              Sop Duren Ciputat
            </span>
          </motion.a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm tracking-wide transition-colors duration-200 relative group"
                style={{ color: 'rgba(253,252,251,0.75)', fontFamily: 'Inter, sans-serif' }}
                whileHover={{ color: '#E5B80B' }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-[1px] group-hover:w-full transition-all duration-300"
                  style={{ backgroundColor: '#E5B80B' }}
                />
              </motion.button>
            ))}
            <motion.a
              href="https://www.grab.com/id/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
              style={{
                backgroundColor: '#E5B80B',
                color: '#1A1A1A',
                fontFamily: 'Inter, sans-serif',
              }}
              whileHover={{ scale: 1.05, backgroundColor: '#F2CE4A' }}
              whileTap={{ scale: 0.97 }}
            >
              Pesan Sekarang
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg"
            style={{ color: '#E5B80B' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-y-0 right-0 z-40 w-72 flex flex-col pt-24 px-8 pb-10 gap-6"
            style={{ backgroundColor: '#1A1A1A', borderLeft: '1px solid rgba(229,184,11,0.15)' }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => handleNav(link.href)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="text-left text-xl font-display font-medium"
                style={{ color: 'rgba(253,252,251,0.85)' }}
              >
                {link.label}
              </motion.button>
            ))}
            <div className="mt-4 pt-6" style={{ borderTop: '1px solid rgba(229,184,11,0.15)' }}>
              <motion.a
                href="https://www.grab.com/id/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-6 py-3 rounded-full font-semibold"
                style={{ backgroundColor: '#E5B80B', color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}
                whileTap={{ scale: 0.97 }}
              >
                Pesan di GrabFood
              </motion.a>
            </div>
            <a 
              href="https://wa.me/6287776279772?text=Halo%20Sop%20Duren%20Mat%20Jibrut%2C%20saya%20ingin%20memesan%20Sop%20Duren."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs mt-auto flex items-center gap-2" 
              style={{ color: 'rgba(253,252,251,0.3)', fontFamily: 'Inter, sans-serif' }}
            >
              📞 0877-7627-9772
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 md:hidden"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
