import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, Tag } from 'lucide-react';

export default function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        className="fixed top-[72px] left-0 right-0 z-40 px-4 py-2 flex items-center justify-center gap-3"
        style={{
          background: 'linear-gradient(90deg, #E5B80B, #F2CE4A, #E5B80B)',
          boxShadow: '0 4px 12px rgba(229,184,11,0.2)',
        }}
      >
        <Tag size={16} color="#1A1A1A" className="animate-pulse" />
        <p
          className="text-sm font-bold tracking-wide"
          style={{ color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}
        >
          Promo Hari Ini: Diskon 15% untuk semua pemesanan via WhatsApp! 🚀
        </p>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 p-1 hover:bg-black/10 rounded-full transition-colors"
        >
          <X size={16} color="#1A1A1A" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
