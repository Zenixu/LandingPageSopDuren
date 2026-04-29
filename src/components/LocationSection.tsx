import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';

type DaySchedule = {
  day: string;
  dayNum: number[]; // 0=Sun,1=Mon,...,6=Sat
  open: string;
  close: string;
  crossMidnight?: boolean; // closes after midnight
};

const schedule: DaySchedule[] = [
  { day: 'Senin – Kamis', dayNum: [1, 2, 3, 4], open: '10:00', close: '00:00', crossMidnight: true },
  { day: 'Jumat', dayNum: [5], open: '12:30', close: '01:00', crossMidnight: true },
  { day: 'Sabtu', dayNum: [6], open: '10:00', close: '03:00', crossMidnight: true },
  { day: 'Minggu', dayNum: [0], open: '10:00', close: '01:00', crossMidnight: true },
];

function parseTime(str: string): number {
  const [h, m] = str.split(':').map(Number);
  return h * 60 + m;
}

function getStatus(): { isOpen: boolean; label: string; todaySchedule: DaySchedule | null } {
  const now = new Date();
  const currentDay = now.getDay(); // 0=Sun
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let todaySchedule: DaySchedule | null = null;
  let isOpen = false;

  for (const s of schedule) {
    if (s.dayNum.includes(currentDay)) {
      todaySchedule = s;
      const openMins = parseTime(s.open);
      const closeMins = parseTime(s.close);

      if (s.crossMidnight) {
        // e.g., open 10:00, close 00:00 or 01:00 or 03:00 (next day)
        // interpret close as next-day if < open
        if (closeMins < openMins) {
          // open from openMins today until midnight + closeMins tomorrow
          isOpen = currentMinutes >= openMins || currentMinutes < closeMins;
        } else {
          isOpen = currentMinutes >= openMins && currentMinutes < closeMins;
        }
      } else {
        isOpen = currentMinutes >= openMins && currentMinutes < closeMins;
      }
      break;
    }
  }

  // Also check if current time is in previous day's extended hours
  if (!isOpen && !todaySchedule) {
    const prevDay = (currentDay + 6) % 7;
    for (const s of schedule) {
      if (s.dayNum.includes(prevDay) && s.crossMidnight) {
        const closeMins = parseTime(s.close);
        if (closeMins < parseTime(s.open) && currentMinutes < closeMins) {
          isOpen = true;
          todaySchedule = s;
        }
      }
    }
  }

  const label = isOpen
    ? `Sedang Buka ${todaySchedule ? `· Tutup ${todaySchedule.close} WIB` : ''}`
    : `Tutup ${todaySchedule ? `· Buka ${todaySchedule.open} WIB` : 'Hari ini'}`;

  return { isOpen, label, todaySchedule };
}

const FadeInUp = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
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

export default function LocationSection() {
  const { isOpen, label } = getStatus();

  return (
    <section
      id="location"
      className="py-28 md:py-36 relative overflow-hidden"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      {/* Decorative gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 80% 50%, rgba(229,184,11,0.06) 0%, transparent 60%)',
        }}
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
              Lokasi & Jam Operasional
            </span>
          </div>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <h2
            className="font-display text-4xl md:text-5xl font-bold leading-[1.1] mb-16"
            style={{ color: '#FDFCFB' }}
          >
            Temukan{' '}
            <em
              className="not-italic"
              style={{
                background: 'linear-gradient(135deg, #E5B80B 0%, #B8920A 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Kami Di Sini.
            </em>
          </h2>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left — Info */}
          <div className="space-y-6">
            {/* Status badge */}
            <FadeInUp delay={0.15}>
              <div
                className="inline-flex items-center gap-3 px-5 py-3 rounded-full"
                style={{
                  backgroundColor: isOpen ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                  border: `1px solid ${isOpen ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)'}`,
                }}
              >
                <motion.div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: isOpen ? '#22c55e' : '#ef4444' }}
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span
                  className="text-sm font-medium"
                  style={{
                    color: isOpen ? '#22c55e' : '#ef4444',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {label}
                </span>
              </div>
            </FadeInUp>

            {/* Address Card */}
            <FadeInUp delay={0.2}>
              <div
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: 'rgba(253,252,251,0.04)',
                  border: '1px solid rgba(253,252,251,0.08)',
                }}
              >
                <div className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'rgba(229,184,11,0.12)' }}
                  >
                    <MapPin size={18} style={{ color: '#E5B80B' }} />
                  </div>
                  <div>
                    <p
                      className="text-xs tracking-[0.2em] uppercase mb-2"
                      style={{ color: 'rgba(229,184,11,0.7)', fontFamily: 'Inter, sans-serif' }}
                    >
                      Alamat Lengkap
                    </p>
                    <p
                      className="text-base leading-relaxed font-medium"
                      style={{ color: '#FDFCFB', fontFamily: 'Inter, sans-serif' }}
                    >
                      Jl. Aria Putra, RT.01/RW.05,
                      <br />
                      Serua Indah, Kec. Ciputat,
                      <br />
                      Kota Tangerang Selatan, Banten 15414
                    </p>
                    <a
                      href="https://www.google.com/maps/place/Sop+Duren+Mat+Jibrut+Ciputat/@-6.3111826,106.7209289,16z/data=!4m15!1m8!3m7!1s0x2e69e5af747b0ea7:0xabb647e106c1bdd9!2sSop+Duren+Mat+Jibrut+Ciputat!8m2!3d-6.3111826!4d106.7209289!10e9!16s%2Fg%2F11j0hhm9jd!3m5!1s0x2e69e5af747b0ea7:0xabb647e106c1bdd9!8m2!3d-6.3111826!4d106.7209289!16s%2Fg%2F11j0hhm9jd?entry=ttu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium transition-opacity duration-200 hover:opacity-70"
                      style={{ color: '#E5B80B', fontFamily: 'Inter, sans-serif' }}
                    >
                      Buka di Google Maps
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </FadeInUp>

            {/* Contact */}
            <FadeInUp delay={0.25}>
              <div
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: 'rgba(253,252,251,0.04)',
                  border: '1px solid rgba(253,252,251,0.08)',
                }}
              >
                <div className="flex gap-4 items-center">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(229,184,11,0.12)' }}
                  >
                    <Phone size={18} style={{ color: '#E5B80B' }} />
                  </div>
                  <div>
                    <p
                      className="text-xs tracking-[0.2em] uppercase mb-1"
                      style={{ color: 'rgba(229,184,11,0.7)', fontFamily: 'Inter, sans-serif' }}
                    >
                      Hubungi Kami
                    </p>
                    <a
                      href="https://wa.me/6287776279772?text=Halo%20Sop%20Duren%20Mat%20Jibrut%2C%20saya%20ingin%20memesan%20Sop%20Duren."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold transition-opacity duration-200 hover:opacity-70"
                      style={{ color: '#FDFCFB', fontFamily: 'Inter, sans-serif' }}
                    >
                      0877-7627-9772
                    </a>
                  </div>
                </div>
              </div>
            </FadeInUp>

            {/* Schedule */}
            <FadeInUp delay={0.3}>
              <div
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: 'rgba(253,252,251,0.04)',
                  border: '1px solid rgba(253,252,251,0.08)',
                }}
              >
                <div className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'rgba(229,184,11,0.12)' }}
                  >
                    <Clock size={18} style={{ color: '#E5B80B' }} />
                  </div>
                  <div className="w-full">
                    <p
                      className="text-xs tracking-[0.2em] uppercase mb-4"
                      style={{ color: 'rgba(229,184,11,0.7)', fontFamily: 'Inter, sans-serif' }}
                    >
                      Jam Operasional
                    </p>
                    <div className="space-y-3">
                      {schedule.map((s) => {
                        const today = new Date().getDay();
                        const isToday = s.dayNum.includes(today);
                        return (
                          <div key={s.day} className="flex justify-between items-center">
                            <span
                              className="text-sm"
                              style={{
                                color: isToday ? '#E5B80B' : 'rgba(253,252,251,0.55)',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: isToday ? 600 : 400,
                              }}
                            >
                              {s.day}
                              {isToday && (
                                <span
                                  className="ml-2 text-[10px] px-2 py-0.5 rounded-full"
                                  style={{
                                    backgroundColor: 'rgba(229,184,11,0.15)',
                                    color: '#E5B80B',
                                  }}
                                >
                                  Hari ini
                                </span>
                              )}
                            </span>
                            <span
                              className="text-sm font-medium"
                              style={{
                                color: isToday ? '#FDFCFB' : 'rgba(253,252,251,0.4)',
                                fontFamily: 'Inter, sans-serif',
                              }}
                            >
                              {s.open} – {s.close} WIB
                              {s.day === 'Sabtu' && (
                                <span
                                  className="ml-2 text-[9px] px-1.5 py-0.5 rounded-full"
                                  style={{ backgroundColor: 'rgba(229,184,11,0.15)', color: '#E5B80B' }}
                                >
                                  Late Night
                                </span>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </FadeInUp>

            {/* GrabFood CTA */}
            <FadeInUp delay={0.35}>
              <motion.a
                href="https://www.grab.com/id/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-semibold text-base transition-all duration-300"
                style={{
                  backgroundColor: '#E5B80B',
                  color: '#1A1A1A',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#1A1A1A" opacity="0.15" />
                  <path d="M7 12l3 3 7-7" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Pesan via GrabFood Sekarang
              </motion.a>
            </FadeInUp>
          </div>

          {/* Right — Map */}
          <FadeInUp delay={0.3} className="h-full">
            <div
              className="rounded-2xl overflow-hidden w-full"
              style={{
                minHeight: '480px',
                border: '1px solid rgba(253,252,251,0.08)',
                filter: 'contrast(1.05) saturate(0.85)',
              }}
            >
              <iframe
                title="Lokasi Sop Duren Mat Jibrut Ciputat"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7931.276210344405!2d106.7209289!3d-6.3111826!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69e5af747b0ea7%3A0xabb647e106c1bdd9!2sSop%20Duren%20Mat%20Jibrut%20Ciputat!5e0!3m2!1sid!2sid!4v1777438341908!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '480px', display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
