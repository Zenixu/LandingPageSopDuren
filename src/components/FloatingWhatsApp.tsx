import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="bg-white px-4 py-2 rounded-2xl shadow-lg border border-gray-100 relative before:content-[''] before:absolute before:-bottom-2 before:right-6 before:border-t-8 before:border-t-white before:border-l-8 before:border-l-transparent before:border-r-8 before:border-r-transparent"
      >
        <p className="text-sm font-semibold" style={{ color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}>
          Mau pesan? Chat di sini! 👇
        </p>
      </motion.div>

      <motion.a
        href="https://wa.me/6287776279772?text=Halo%20Sop%20Duren%20Mat%20Jibrut%2C%20saya%20ingin%20pesan%20sekarang."
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-16 h-16 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(37,211,102,0.4)]"
        style={{
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
        }}
      >
        <MessageCircle size={32} color="#FFFFFF" />
      </motion.a>
    </motion.div>
  );
}
