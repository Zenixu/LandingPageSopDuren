import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Utensils,
  Wifi,
  Accessibility,
  CreditCard,
  ShoppingBag,
  Volume2,
  ParkingSquare,
  Users,
} from 'lucide-react';

const features = [
  {
    icon: Utensils,
    category: 'Layanan',
    title: 'Layanan Fleksibel',
    desc: 'Makan di tempat, bawa pulang, atau pesan langsung di meja — kami menyesuaikan dengan kebutuhan Anda.',
    highlight: false,
  },
  {
    icon: Wifi,
    category: 'Kenyamanan',
    title: 'Kenyamanan Total',
    desc: 'Wi-Fi gratis berkecepatan tinggi, area duduk terbuka yang lega, dan toilet netral gender.',
    highlight: true,
  },
  {
    icon: Accessibility,
    category: 'Aksesibilitas',
    title: 'Akses Penuh Kursi Roda',
    desc: 'Pintu masuk ramah kursi roda, kursi khusus, dan jalur aksesibilitas yang tersedia di seluruh area.',
    highlight: false,
  },
  {
    icon: CreditCard,
    category: 'Pembayaran',
    title: 'Pembayaran NFC Modern',
    desc: 'Dukung berbagai metode pembayaran digital termasuk GoPay, OVO, DANA, dan tap-to-pay NFC.',
    highlight: false,
  },
  {
    icon: ShoppingBag,
    category: 'Pesan Antar',
    title: 'GrabFood & GoFood',
    desc: 'Pesan favorit Anda dari kenyamanan rumah. Kami aktif di platform pengiriman makanan terpopuler.',
    highlight: false,
  },
  {
    icon: Volume2,
    category: 'Aksesibilitas',
    title: 'Dukungan Bantu Dengar',
    desc: 'Instalasi sistem loop induksi tersedia untuk mendukung tamu pengguna alat bantu dengar.',
    highlight: false,
  },
  {
    icon: ParkingSquare,
    category: 'Fasilitas',
    title: 'Parkir Luas & Aman',
    desc: 'Area parkir yang memadai untuk kendaraan roda dua dan empat, termasuk slot parkir disabilitas.',
    highlight: false,
  },
  {
    icon: Users,
    category: 'Komunitas',
    title: 'Ramah Semua Kalangan',
    desc: 'Dari anak-anak hingga lansia, dari mahasiswa hingga keluarga — semua disambut dengan hangat.',
    highlight: false,
  },
];

const FadeInUp = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-28 md:py-36"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <FadeInUp>
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[1px] w-8" style={{ backgroundColor: '#E5B80B' }} />
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: '#E5B80B', fontFamily: 'Inter, sans-serif' }}
            >
              Fasilitas & Layanan
            </span>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-16">
          <FadeInUp delay={0.1}>
            <h2
              className="font-display text-4xl md:text-5xl font-bold leading-[1.1]"
              style={{ color: '#FDFCFB' }}
            >
              Dirancang untuk{' '}
              <em
                className="not-italic"
                style={{
                  background: 'linear-gradient(135deg, #E5B80B 0%, #B8920A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Kenyamanan Anda.
              </em>
            </h2>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <p
              className="text-base md:text-lg leading-relaxed"
              style={{ color: 'rgba(253,252,251,0.5)', fontFamily: 'Inter, sans-serif' }}
            >
              Setiap detail kami pikirkan matang-matang — karena Anda layak mendapatkan
              pengalaman terbaik, bukan hanya makanan yang lezat.
            </p>
          </FadeInUp>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <FadeInUp key={feature.title} delay={0.05 * i}>
                <motion.div
                  whileHover={{
                    y: -4,
                    borderColor: 'rgba(229,184,11,0.4)',
                    backgroundColor: feature.highlight
                      ? '#E5B80B'
                      : 'rgba(253,252,251,0.06)',
                  }}
                  className="rounded-2xl p-6 h-full transition-all duration-300 cursor-default"
                  style={{
                    backgroundColor: feature.highlight
                      ? '#E5B80B'
                      : 'rgba(253,252,251,0.04)',
                    border: feature.highlight
                      ? 'none'
                      : '1px solid rgba(253,252,251,0.08)',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: feature.highlight
                        ? 'rgba(26,26,26,0.15)'
                        : 'rgba(229,184,11,0.12)',
                    }}
                  >
                    <Icon
                      size={18}
                      style={{ color: feature.highlight ? '#1A1A1A' : '#E5B80B' }}
                    />
                  </div>
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase mb-2 block"
                    style={{
                      color: feature.highlight
                        ? 'rgba(26,26,26,0.6)'
                        : 'rgba(229,184,11,0.6)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {feature.category}
                  </span>
                  <h3
                    className="font-display text-base font-bold mb-3"
                    style={{
                      color: feature.highlight ? '#1A1A1A' : '#FDFCFB',
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: feature.highlight
                        ? 'rgba(26,26,26,0.65)'
                        : 'rgba(253,252,251,0.45)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {feature.desc}
                  </p>
                </motion.div>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
