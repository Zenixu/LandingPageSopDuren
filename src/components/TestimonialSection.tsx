import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Budi Santoso',
    role: 'Warga BSD',
    text: 'Sop duren paling enak di area Tangsel! Duriannya benar-benar terasa asli dan bukan esense. Creamy banget dan porsinya pas. Selalu order via WA kalau lagi pengen yang manis-manis.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=budi',
  },
  {
    name: 'Siti Aminah',
    role: 'Mahasiswa UIN Jakarta',
    text: 'Tempat favorit buat me-time atau nongkrong bareng temen. Kalau lagi mager keluar kost, pesan lewat WA juga cepet banget sampainya. Best seller mereka emang juara!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=siti',
  },
  {
    name: 'Reza Aditya',
    role: 'Karyawan Swasta, Bintaro',
    text: 'Baru pertama kali coba langsung ketagihan. Packingnya rapi dan aman walau dikirim jauh. Rasa durian medannya berasa premium banget. Gak nyesel order di sini.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=reza',
  },
];

const FadeInUp = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
};

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="py-24 md:py-32" style={{ backgroundColor: '#FDFCFB' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <FadeInUp>
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-[1px] w-8" style={{ backgroundColor: '#E5B80B' }} />
              <span
                className="text-xs tracking-[0.3em] uppercase font-bold"
                style={{ color: '#E5B80B', fontFamily: 'Inter, sans-serif' }}
              >
                Kata Mereka
              </span>
              <span className="h-[1px] w-8" style={{ backgroundColor: '#E5B80B' }} />
            </div>
            <h2
              className="font-display text-3xl md:text-5xl font-bold leading-[1.1] mb-6"
              style={{ color: '#1A1A1A' }}
            >
              Apa Kata Pecinta{' '}
              <em
                className="not-italic"
                style={{
                  background: 'linear-gradient(135deg, #E5B80B 0%, #B8920A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Durian?
              </em>
            </h2>
            <p
              className="text-base md:text-lg max-w-2xl"
              style={{ color: 'rgba(26,26,26,0.65)', fontFamily: 'Inter, sans-serif' }}
            >
              Ribuan pelanggan di Jakarta dan Tangerang Selatan telah membuktikan kelezatan Sop Duren Mat Jibrut. Sekarang giliran Anda!
            </p>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <FadeInUp key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
                className="p-8 rounded-3xl h-full flex flex-col justify-between"
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid rgba(26,26,26,0.06)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                }}
              >
                <div>
                  <Quote size={32} style={{ color: 'rgba(229,184,11,0.2)', marginBottom: '1rem' }} />
                  <div className="flex gap-1 mb-4" style={{ color: '#E5B80B' }}>
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p
                    className="text-base leading-relaxed mb-8 italic"
                    style={{ color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}
                  >
                    "{t.text}"
                  </p>
                </div>
                
                <div className="flex items-center gap-4 border-t pt-6" style={{ borderColor: 'rgba(26,26,26,0.06)' }}>
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-bold text-sm" style={{ color: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}>
                      {t.name}
                    </h4>
                    <p className="text-xs" style={{ color: 'rgba(26,26,26,0.5)', fontFamily: 'Inter, sans-serif' }}>
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
