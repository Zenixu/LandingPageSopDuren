import { motion } from 'framer-motion';

const items = [
  '✧ Pencuci Mulut Premium',
  '✧ Buka Sampai Dini Hari',
  '✧ Free Wi-Fi',
  '✧ Akses Ramah Kursi Roda',
  '✧ Tempat Nongkrong Asik',
  '✧ Sop Duren Terbaik Ciputat',
  '✧ Pembayaran NFC',
  '✧ Cocok untuk Me Time',
  '✧ Ramah Keluarga',
];

export default function MarqueeBar() {
  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <div
      className="w-full overflow-hidden py-4 relative"
      style={{ backgroundColor: '#E5B80B' }}
    >
      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #E5B80B, transparent)' }}
      />
      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #E5B80B, transparent)' }}
      />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {allItems.map((item, i) => (
          <span
            key={i}
            className="inline-block px-6 text-sm font-semibold tracking-[0.12em] uppercase"
            style={{
              color: '#1A1A1A',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
