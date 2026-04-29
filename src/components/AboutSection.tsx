import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Users, Moon, Star } from 'lucide-react';

const vibes = [
  {
    icon: Heart,
    title: 'Me Time Yang Sempurna',
    desc: 'Nikmati momen tenang dengan semangkuk Sop Duren hangat — sempurna untuk refleksi diri dan ketenangan jiwa.',
  },
  {
    icon: Users,
    title: 'Ruang Komunal Hangat',
    desc: 'Dari kumpul mahasiswa hingga arisan keluarga, suasana kami menyambut semua kalangan dengan tangan terbuka.',
  },
  {
    icon: Moon,
    title: 'Surga Larut Malam',
    desc: 'Ketika kota mulai sepi, kami tetap menyala. Temukan oase kenyamanan di tengah malam Ciputat.',
  },
  {
    icon: Star,
    title: 'Inklusif & Aksesibel',
    desc: 'Dirancang untuk semua — kursi roda, anak-anak, hingga lansia. Semua orang berhak menikmati kebahagiaan rasa durian.',
  },
];

const FadeInUp = ({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imgInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ backgroundColor: '#FDFCFB' }}
    >
      {/* Decorative background text */}
      <div
        className="absolute top-0 right-0 font-display text-[180px] md:text-[260px] font-bold leading-none pointer-events-none select-none opacity-[0.025] overflow-hidden"
        style={{ color: '#E5B80B' }}
      >
        Duren
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <FadeInUp>
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[1px] w-8" style={{ backgroundColor: '#E5B80B' }} />
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: '#E5B80B', fontFamily: 'Inter, sans-serif' }}
            >
              Tentang Kami
            </span>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Text */}
          <div>
            <FadeInUp delay={0.1}>
              <h2
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-8"
                style={{ color: '#1A1A1A' }}
              >
                Lebih dari Sekadar{' '}
                <em
                  className="not-italic"
                  style={{
                    background: 'linear-gradient(135deg, #E5B80B 0%, #B8920A 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Pencuci Mulut.
                </em>
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p
                className="text-base md:text-lg leading-relaxed mb-6"
                style={{ color: 'rgba(26,26,26,0.65)', fontFamily: 'Inter, sans-serif' }}
              >
                Di Sop Duren Mat Jibrut, kami percaya bahwa makanan terbaik lahir dari
                ketulusan. Setiap mangkuk Sop Duren kami adalah perpaduan harmonis antara
                durian pilihan berkualitas premium dengan kuah santan yang kaya dan lembut —
                diracik dengan resep yang telah teruji dan dicintai pelanggan setia kami.
              </p>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <p
                className="text-base md:text-lg leading-relaxed mb-10"
                style={{ color: 'rgba(26,26,26,0.65)', fontFamily: 'Inter, sans-serif' }}
              >
                Berlokasi di jantung Ciputat, kami hadir sebagai ruang ketiga yang nyaman —
                bukan sekadar tempat makan, melainkan ruang komunal di mana kenangan indah
                tercipta bersama orang-orang yang Anda sayangi, atau bahkan dalam kesendirian
                yang bermakna.
              </p>
            </FadeInUp>

            {/* Stats row */}
            <FadeInUp delay={0.35}>
              <div className="grid grid-cols-3 gap-6 mb-10">
                {[
                  { value: '10+', label: 'Varian Menu' },
                  { value: '⭐ 4.8', label: 'Rating Pelanggan' },
                  { value: 'Buka', label: 'Hingga Dini Hari' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div
                      className="font-display text-2xl md:text-3xl font-bold mb-1"
                      style={{ color: '#E5B80B' }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs tracking-wide"
                      style={{ color: 'rgba(26,26,26,0.5)', fontFamily: 'Inter, sans-serif' }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>

          {/* Right — Image + Vibe cards */}
          <div ref={sectionRef}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={imgInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl overflow-hidden mb-8"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src="/images/about-ambiance.png"
                alt="Suasana nyaman Sop Duren Mat Jibrut Ciputat"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Gold overlay badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={imgInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-5 left-5 right-5 rounded-2xl px-5 py-4"
                style={{
                  backgroundColor: 'rgba(26,26,26,0.75)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(229,184,11,0.2)',
                }}
              >
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'rgba(253,252,251,0.85)', fontFamily: 'Inter, sans-serif' }}
                >
                  "Nyaman, Santai, Tenang, Trendi — dan selalu menyambut siapa pun."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Vibe Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {vibes.map((vibe, i) => {
            const Icon = vibe.icon;
            return (
              <FadeInUp key={vibe.title} delay={0.1 + i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(229,184,11,0.12)' }}
                  className="rounded-2xl p-7 transition-all duration-300"
                  style={{
                    backgroundColor: '#fff',
                    border: '1px solid rgba(26,26,26,0.06)',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: 'rgba(229,184,11,0.1)' }}
                  >
                    <Icon size={20} style={{ color: '#E5B80B' }} />
                  </div>
                  <h3
                    className="font-display text-lg font-semibold mb-3"
                    style={{ color: '#1A1A1A' }}
                  >
                    {vibe.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'rgba(26,26,26,0.55)', fontFamily: 'Inter, sans-serif' }}
                  >
                    {vibe.desc}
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
