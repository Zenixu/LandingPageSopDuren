import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ChevronDown, Star, MessageCircle } from 'lucide-react';

export default function HeroSection() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 700);
  };

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center scale-[1.02]"
        >
          <source src="/video/Sop_Durian_bowl.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: 'linear-gradient(160deg, rgba(26,26,26,0.72) 0%, rgba(26,26,26,0.45) 50%, rgba(26,26,26,0.80) 100%)',
        }}
      />

      {/* Film grain effect */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
          opacity: 0.5,
        }}
      />

      {/* Hero Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="h-[1px] w-12" style={{ backgroundColor: '#E5B80B' }} />
          <span
            className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold px-4 py-1.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 shadow-sm"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            🔥 Promo Terbatas Hari Ini!
          </span>
          <span className="h-[1px] w-12" style={{ backgroundColor: '#E5B80B' }} />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
          style={{ color: '#FDFCFB' }}
        >
          Sop Durian Premium No.1 di{' '}
          <em
            className="not-italic block mt-2"
            style={{
              background: 'linear-gradient(135deg, #E5B80B 0%, #F2CE4A 50%, #B8920A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Ciputat & Tangsel
          </em>
        </motion.h1>

        {/* Trust Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col items-center justify-center gap-2 mb-6"
        >
          <div className="flex gap-1" style={{ color: '#E5B80B' }}>
            <Star size={24} fill="currentColor" />
            <Star size={24} fill="currentColor" />
            <Star size={24} fill="currentColor" />
            <Star size={24} fill="currentColor" />
            <Star size={24} fill="currentColor" />
          </div>
          <p className="text-base md:text-lg font-bold" style={{ color: '#FDFCFB', fontFamily: 'Inter, sans-serif' }}>
            ⭐ 4.8 dari 200+ pelanggan | Sudah Terjual 5000+ Porsi
          </p>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-lg md:text-xl tracking-wide max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
          style={{
            color: 'rgba(253,252,251,0.9)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Creamy, Asli, Tanpa Ribet. Durian asli Medan, tanpa pengawet. Order sekarang, siap dinikmati dalam 15 menit!
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA - Magnetic WhatsApp */}
          <motion.a
            href="https://wa.me/6287776279772?text=Halo%20Sop%20Duren%20Mat%20Jibrut%2C%20saya%20ingin%20pesan%20sekarang."
            target="_blank"
            rel="noopener noreferrer"
            ref={buttonRef as any}
            onMouseMove={handleMouseMove as any}
            onMouseLeave={handleMouseLeave}
            style={{
              x: springX,
              y: springY,
              backgroundColor: '#25D366', // WhatsApp Green
              color: '#FDFCFB',
              boxShadow: '0 8px 32px rgba(37,211,102,0.4)',
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden px-8 py-5 rounded-full font-bold text-lg md:text-xl tracking-wide transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto"
            aria-label="Pesan Sekarang via WhatsApp"
          >
            <MessageCircle size={26} />
            <span className="relative z-10" style={{ fontFamily: 'Inter, sans-serif' }}>
              Pesan Sekarang via WhatsApp <span className="text-sm block font-normal opacity-90">(Respon Cepat ⚡)</span>
            </span>
          </motion.a>

          {/* Secondary CTA */}
          <motion.button
            onClick={scrollToMenu}
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(253,252,251,0.12)' }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-5 rounded-full text-lg font-semibold tracking-wide border transition-all duration-300 w-full sm:w-auto"
            style={{
              color: '#FDFCFB',
              borderColor: 'rgba(253,252,251,0.3)',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Lihat Menu & Harga
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} style={{ color: 'rgba(229,184,11,0.7)' }} />
        </motion.div>
      </motion.div>

      {/* Ripple keyframes */}
      <style>{`
        @keyframes ripple {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(4); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
