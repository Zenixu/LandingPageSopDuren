import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 2800;
    const interval = 30;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      // Ease-out progress feel
      const raw = currentStep / steps;
      const eased = 1 - Math.pow(1 - raw, 2);
      setProgress(Math.min(Math.floor(eased * 100), 100));

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 600);
        }, 300);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: '#1A1A1A' }}
        >
          {/* Background subtle texture */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, #E5B80B 0%, transparent 70%)`,
            }}
          />

          {/* Logo / Icon */}
          <div className="relative mb-10 flex items-center justify-center">
            {/* Pulse rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-yellow-400"
                style={{ width: 80 + i * 30, height: 80 + i * 30 }}
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Bowl icon SVG */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-16 h-16 flex items-center justify-center"
            >
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Bowl */}
                <ellipse cx="32" cy="44" rx="26" ry="8" fill="#E5B80B" opacity="0.3" />
                <path d="M8 30 Q8 52 32 52 Q56 52 56 30 Z" fill="#E5B80B" opacity="0.9" />
                <ellipse cx="32" cy="30" rx="24" ry="6" fill="#F2CE4A" />
                {/* Steam lines */}
                <motion.path
                  d="M22 24 Q24 20 22 16 Q20 12 22 8"
                  stroke="#E5B80B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ opacity: [0, 1, 0], y: [0, -4, -8] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                />
                <motion.path
                  d="M32 22 Q34 18 32 14 Q30 10 32 6"
                  stroke="#E5B80B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ opacity: [0, 1, 0], y: [0, -4, -8] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                />
                <motion.path
                  d="M42 24 Q44 20 42 16 Q40 12 42 8"
                  stroke="#E5B80B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ opacity: [0, 1, 0], y: [0, -4, -8] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
                />
              </svg>
            </motion.div>
          </div>

          {/* Brand name */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-2xl font-bold mb-2"
            style={{ color: '#E5B80B' }}
          >
            Mat Jibrut
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-sm tracking-[0.3em] uppercase mb-12"
            style={{ color: '#FDFCFB', fontFamily: 'Inter, sans-serif' }}
          >
            Menyiapkan Sajian Terbaik...
          </motion.p>

          {/* Progress bar */}
          <div className="w-64 md:w-80">
            {/* Track */}
            <div
              className="h-[1px] w-full mb-3 overflow-hidden"
              style={{ backgroundColor: 'rgba(253,252,251,0.15)' }}
            >
              <motion.div
                className="h-full"
                style={{
                  width: `${progress}%`,
                  backgroundColor: '#E5B80B',
                  boxShadow: '0 0 8px rgba(229,184,11,0.6)',
                  transition: 'width 0.03s linear',
                }}
              />
            </div>
            <div className="flex justify-between items-center">
              <span
                className="text-xs tracking-widest"
                style={{ color: 'rgba(253,252,251,0.4)', fontFamily: 'Inter, sans-serif' }}
              >
                LOADING
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: '#E5B80B', fontFamily: 'Inter, sans-serif' }}
              >
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
