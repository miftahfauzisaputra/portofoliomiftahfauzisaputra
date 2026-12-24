import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvFile } from '../utils/downloadCv';
import { EASE_EDITORIAL, Magnetic } from './Reveal';

interface NavbarProps {
  onOpenCvModal: () => void;
}

export default function Navbar({ onOpenCvModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ['beranda', 'tentang', 'layanan', 'resume', 'sertifikat', 'portofolio', 'kontak'];
      const scrollPosition = window.scrollY + 140;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Tentang', href: '#tentang', id: 'tentang' },
    { label: 'Fokus Kerja', href: '#layanan', id: 'layanan' },
    { label: 'Resume', href: '#resume', id: 'resume' },
    { label: 'Sertifikat', href: '#sertifikat', id: 'sertifikat' },
    { label: 'Portofolio', href: '#portofolio', id: 'portofolio' },
    { label: 'Kontak', href: '#kontak', id: 'kontak' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/[0.08] py-3 md:py-4'
          : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Brand Wordmark */}
          <a
            href="#beranda"
            className="font-display text-lg sm:text-xl font-medium uppercase tracking-[0.08em] text-white hover:text-[#D4D4D8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            Miftah.
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 relative py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="absolute bottom-0 left-0 right-0 h-px bg-white"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <Magnetic strength={0.2}>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] font-medium text-[11px] uppercase tracking-[0.08em] px-4 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-[#D4D4D8] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="md:hidden mt-4 pt-4 pb-5 px-5 rounded-2xl border border-white/[0.08] bg-[#121212]"
            >
              <nav className="flex flex-col divide-y divide-white/[0.06]" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-[10px] uppercase tracking-[0.06em] py-2.5 flex items-center justify-between transition-colors ${
                      activeSection === link.id
                        ? 'text-white font-medium'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {activeSection === link.id && (
                      <span className="w-4 h-px bg-white" aria-hidden="true" />
                    )}
                  </a>
                ))}
              </nav>

              <div className="pt-4 mt-2 border-t border-white/[0.08] flex flex-col gap-2.5">
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2 py-2.5 text-[10px] uppercase tracking-[0.08em] font-medium text-[#0A0A0A] bg-white hover:bg-[#E4E4E7] rounded-lg transition-colors"
                >
                  <span>Hubungi Saya</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PERSONAL_INFO.cvUrl}
                    download={PERSONAL_INFO.cvFilename}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      downloadCvFile();
                    }}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 text-[10px] uppercase tracking-[0.08em] font-medium text-white border border-white/20 hover:bg-white hover:text-[#0A0A0A] rounded-lg transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh CV</span>
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCvModal();
                    }}
                    className="py-2.5 text-[10px] uppercase tracking-[0.08em] font-medium text-[#A1A1AA] hover:text-white border border-white/[0.08] hover:border-white/25 rounded-lg transition-colors cursor-pointer"
                  >
                    Pratinjau CV
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      {!prefersReduced && (
        <motion.div
          style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
          className={`absolute bottom-0 left-0 right-0 h-px bg-white/35 transition-opacity duration-300 ${
            isScrolled ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
