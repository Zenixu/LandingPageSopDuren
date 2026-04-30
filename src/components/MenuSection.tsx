import { useState, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, MessageCircle } from 'lucide-react';
import menuData from '../../public/menu.json';

type MenuItem = {
  name: string;
  price: number;
  category: string;
  remote_url: string;
  local_image: string;
  desc?: string; // We can add descriptions or badges later
  badge?: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

// Group items by category from JSON
const categories: Category[] = Object.values(
  (menuData as MenuItem[]).reduce((acc: Record<string, Category>, item, index) => {
    const catId = item.category.toLowerCase().replace(/\s+/g, '-');
    if (!acc[catId]) {
      acc[catId] = {
        id: catId,
        label: item.category,
        items: [],
      };
    }
    
    // Assign specific badges for conversion
    let dynamicBadge = item.badge;
    if (!dynamicBadge) {
      if (index === 0 || index === 2) dynamicBadge = '🔥 Best Seller';
      else if (index === 1 || index === 4) dynamicBadge = '⭐ Favorit';
      else if (item.price > 30000) dynamicBadge = 'Premium';
    }

    // Add a persuasive default description if missing
    acc[catId].items.push({
      ...item,
      desc: item.desc || `Sajian ${item.name} premium yang creamy, manisnya legit, dan full durian asli. Cocok buat naikin mood hari ini!`,
      badge: dynamicBadge
    });
    return acc;
  }, {})
);

// Flatten all items for lightbox navigation
const allItems = categories.flatMap((c) => c.items);

const FadeInUp = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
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

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState('sop-duren');
  const [lightbox, setLightbox] = useState<{ item: MenuItem; globalIdx: number } | null>(null);

  const activeCategory = categories.find((c) => c.id === activeTab)!;

  const openLightbox = (item: MenuItem) => {
    const globalIdx = allItems.findIndex((a) => a.name === item.name);
    setLightbox({ item, globalIdx });
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      if (!lightbox) return;
      const newIdx = (lightbox.globalIdx + dir + allItems.length) % allItems.length;
      setLightbox({ item: allItems[newIdx], globalIdx: newIdx });
    },
    [lightbox]
  );

  return (
    <section
      id="menu"
      className="py-28 md:py-36 relative overflow-hidden"
      style={{ backgroundColor: '#FDFCFB' }}
    >
      {/* Decorative element */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, transparent, #E5B80B, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <FadeInUp>
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[1px] w-8" style={{ backgroundColor: '#E5B80B' }} />
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: '#E5B80B', fontFamily: 'Inter, sans-serif' }}
            >
              Galeri Menu
            </span>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-12">
          <FadeInUp delay={0.1}>
            <h2
              className="font-display text-4xl md:text-5xl font-bold leading-[1.1]"
              style={{ color: '#1A1A1A' }}
            >
              Pilihan yang{' '}
              <em
                className="not-italic"
                style={{
                  background: 'linear-gradient(135deg, #E5B80B 0%, #B8920A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Menggugah Selera.
              </em>
            </h2>
          </FadeInUp>
          <FadeInUp delay={0.2}>
            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: 'rgba(26,26,26,0.55)', fontFamily: 'Inter, sans-serif' }}
            >
              Setiap hidangan dibuat fresh, menggunakan durian pilihan grade premium.
              Klik gambar untuk melihat detail lebih dekat.
            </p>
          </FadeInUp>
        </div>

        {/* Tabs */}
        <FadeInUp delay={0.2}>
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                whileTap={{ scale: 0.97 }}
                className="relative px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 overflow-hidden"
                style={{
                  backgroundColor: activeTab === cat.id ? '#E5B80B' : 'rgba(26,26,26,0.06)',
                  color: activeTab === cat.id ? '#1A1A1A' : 'rgba(26,26,26,0.6)',
                  fontFamily: 'Inter, sans-serif',
                  border: activeTab === cat.id ? 'none' : '1px solid rgba(26,26,26,0.1)',
                }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </FadeInUp>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {activeCategory.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl overflow-hidden cursor-pointer"
                style={{
                  boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                  border: '1px solid rgba(26,26,26,0.06)',
                  backgroundColor: '#fff',
                }}
                onClick={() => openLightbox(item)}
                role="button"
                aria-label={`Lihat detail ${item.name}`}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={item.local_image || item.remote_url}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: 'rgba(26,26,26,0.45)' }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: '#E5B80B' }}
                    >
                      <ZoomIn size={20} color="#1A1A1A" />
                    </div>
                  </div>
                  {/* Badge */}
                  {item.badge && (
                    <div
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor: '#E5B80B',
                        color: '#1A1A1A',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {item.badge}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-lg font-bold" style={{ color: '#1A1A1A' }}>
                      {item.name}
                    </h3>
                    <span className="text-sm font-semibold" style={{ color: '#E5B80B' }}>
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: 'rgba(26,26,26,0.55)', fontFamily: 'Inter, sans-serif' }}
                  >
                    {item.desc}
                  </p>
                  
                  <a
                    href={`https://wa.me/6287776279772?text=Halo%20Sop%20Duren%20Mat%20Jibrut%2C%20saya%20ingin%20memesan%20${encodeURIComponent(item.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-[1.02]"
                    style={{
                      backgroundColor: '#25D366',
                      color: '#FFFFFF',
                      fontFamily: 'Inter, sans-serif',
                      boxShadow: '0 4px 12px rgba(37,211,102,0.2)'
                    }}
                  >
                    Pesan Sekarang via WA
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            style={{ backgroundColor: 'rgba(26,26,26,0.92)', backdropFilter: 'blur(8px)' }}
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden"
              style={{ backgroundColor: '#FDFCFB' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative" style={{ aspectRatio: '16/10' }}>
                <img
                  src={lightbox.item.local_image || lightbox.item.remote_url}
                  alt={lightbox.item.name}
                  className="w-full h-full object-cover"
                />
                {lightbox.item.badge && (
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: '#E5B80B', color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}
                  >
                    {lightbox.item.badge}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-7">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-2xl font-bold" style={{ color: '#1A1A1A' }}>
                    {lightbox.item.name}
                  </h3>
                  <span className="text-xl font-bold" style={{ color: '#E5B80B' }}>
                    Rp {lightbox.item.price.toLocaleString('id-ID')}
                  </span>
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(26,26,26,0.6)', fontFamily: 'Inter, sans-serif' }}>
                  {lightbox.item.desc}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/6287776279772?text=Halo%20Sop%20Duren%20Mat%20Jibrut%2C%20saya%20ingin%20memesan%20${encodeURIComponent(lightbox.item.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold transition-all duration-200 hover:scale-[1.02] w-full sm:w-auto shadow-lg"
                    style={{ backgroundColor: '#25D366', color: '#FFFFFF', fontFamily: 'Inter, sans-serif', boxShadow: '0 4px 16px rgba(37,211,102,0.3)' }}
                  >
                    <MessageCircle size={20} /> Pesan Sekarang via WA
                  </a>
                  <a
                    href="https://www.grab.com/id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 w-full sm:w-auto"
                    style={{ backgroundColor: 'rgba(26,26,26,0.06)', color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}
                  >
                    Atau via GrabFood
                  </a>
                </div>
              </div>

              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: 'rgba(26,26,26,0.6)', color: '#FDFCFB' }}
                aria-label="Tutup"
              >
                <X size={18} />
              </button>

              {/* Nav arrows */}
              <button
                onClick={() => navigate(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: 'rgba(26,26,26,0.5)', color: '#FDFCFB' }}
                aria-label="Sebelumnya"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => navigate(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: 'rgba(26,26,26,0.5)', color: '#FDFCFB' }}
                aria-label="Berikutnya"
              >
                <ChevronRight size={20} />
              </button>

              {/* Counter */}
              <div
                className="absolute bottom-4 right-4 text-xs px-3 py-1 rounded-full"
                style={{ backgroundColor: 'rgba(26,26,26,0.15)', color: 'rgba(26,26,26,0.5)', fontFamily: 'Inter, sans-serif' }}
              >
                {lightbox.globalIdx + 1} / {allItems.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
