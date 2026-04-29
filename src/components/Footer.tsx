import { motion } from 'framer-motion';
import { Phone, MapPin, MessageCircle } from 'lucide-react';

const footerLinks = [
  { label: 'Tentang', href: '#about' },
  { label: 'Fasilitas', href: '#features' },
  { label: 'Menu', href: '#menu' },
  { label: 'Lokasi', href: '#location' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{ backgroundColor: '#111010' }}
    >
      {/* Top border */}
      <div
        className="w-full h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(229,184,11,0.4), transparent)' }}
      />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-1">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="inline-block mb-5"
            >
              <div
                className="font-display text-3xl font-bold"
                style={{ color: '#E5B80B' }}
              >
                Mat Jibrut
              </div>
              <div
                className="text-xs tracking-[0.25em] uppercase mt-1"
                style={{ color: 'rgba(253,252,251,0.35)', fontFamily: 'Inter, sans-serif' }}
              >
                Sop Duren · Ciputat
              </div>
            </motion.div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: 'rgba(253,252,251,0.4)', fontFamily: 'Inter, sans-serif', maxWidth: 280 }}
            >
              Pencuci mulut durian premium di jantung Ciputat.
              Hadir untuk setiap momen — dari sore hari hingga dini hari.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: MessageCircle, label: 'Instagram', href: '#' },
                { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/6287776279772' },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.1, backgroundColor: '#E5B80B' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    backgroundColor: 'rgba(253,252,251,0.06)',
                    border: '1px solid rgba(253,252,251,0.08)',
                    color: 'rgba(253,252,251,0.5)',
                  }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p
              className="text-xs tracking-[0.25em] uppercase mb-5"
              style={{ color: 'rgba(229,184,11,0.6)', fontFamily: 'Inter, sans-serif' }}
            >
              Navigasi
            </p>
            <div className="space-y-3">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="block text-sm transition-colors duration-200 hover:text-yellow-400 text-left"
                  style={{ color: 'rgba(253,252,251,0.45)', fontFamily: 'Inter, sans-serif' }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & CTA */}
          <div>
            <p
              className="text-xs tracking-[0.25em] uppercase mb-5"
              style={{ color: 'rgba(229,184,11,0.6)', fontFamily: 'Inter, sans-serif' }}
            >
              Kontak
            </p>
            <div className="space-y-4 mb-8">
              <a
                href="https://wa.me/6287776279772?text=Halo%20Sop%20Duren%20Mat%20Jibrut%2C%20saya%20ingin%20memesan%20Sop%20Duren."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-opacity duration-200 hover:opacity-70"
                style={{ color: 'rgba(253,252,251,0.55)', fontFamily: 'Inter, sans-serif' }}
              >
                <Phone size={14} style={{ color: '#E5B80B', flexShrink: 0 }} />
                0877-7627-9772
              </a>
              <div
                className="flex items-start gap-3 text-sm"
                style={{ color: 'rgba(253,252,251,0.55)', fontFamily: 'Inter, sans-serif' }}
              >
                <MapPin size={14} style={{ color: '#E5B80B', flexShrink: 0, marginTop: 2 }} />
                <span>Jl. Aria Putra, RT.01/RW.05,<br />Serua Indah, Ciputat, Tangsel</span>
              </div>
            </div>

            {/* GrabFood Button */}
            <motion.a
              href="https://www.grab.com/id/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #E5B80B 0%, #B8920A 100%)',
                color: '#1A1A1A',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              🛵 Pesan via GrabFood
            </motion.a>

            {/* WhatsApp button */}
            <motion.a
              href="https://wa.me/6287776279772"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm mt-3 transition-all duration-200"
              style={{
                backgroundColor: 'rgba(37,211,102,0.12)',
                color: '#25D366',
                border: '1px solid rgba(37,211,102,0.2)',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              💬 Chat WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(253,252,251,0.06)' }}
        >
          <p
            className="text-xs text-center sm:text-left"
            style={{ color: 'rgba(253,252,251,0.25)', fontFamily: 'Inter, sans-serif' }}
          >
            © 2024 Sop Duren Mat Jibrut Ciputat. Dibuat dengan ❤️ di Tangerang Selatan.
          </p>
          <p
            className="text-xs"
            style={{ color: 'rgba(253,252,251,0.2)', fontFamily: 'Inter, sans-serif' }}
          >
            #SopDurenCiputat · #MatJibrut · #TempetNongkrongCiputat
          </p>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(229,184,11,0.2), transparent)' }}
      />
    </footer>
  );
}
