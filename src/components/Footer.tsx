import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvFile } from '../utils/downloadCv';
import { MaskedHeading, Magnetic } from './Reveal';

export default function Footer() {
  const [timeStr, setTimeStr] = useState('');
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ['28%', '0%']);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setTimeStr(now.toLocaleTimeString('id-ID', options) + ' WIB');
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#0A0A0A] border-t border-white/[0.08] pt-16 md:pt-24 pb-10 md:pb-12 text-[#A1A1AA]"
    >
      {/* Subtle monochrome ambient radial depth */}
      <motion.div
        style={prefersReduced ? undefined : { y: glowY }}
        className="pointer-events-none absolute inset-x-0 -top-24 h-72 md:h-96 opacity-45 md:opacity-100"
        aria-hidden="true"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 60% 60% at 50% 45%, rgba(255,255,255,0.055) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Subtle shooting streaks (desktop/tablet only) */}
      {!prefersReduced && (
        <div className="hidden md:block pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <span
            className="animate-streak absolute top-[14%] left-[12%] w-24 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
            style={{ animationDelay: '0s' }}
          />
          <span
            className="animate-streak absolute top-[22%] left-[58%] w-20 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            style={{ animationDelay: '3.4s' }}
          />
          <span
            className="animate-streak absolute top-[8%] left-[74%] w-16 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            style={{ animationDelay: '6.8s' }}
          />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        {/* Futuristic Monochrome CTA */}
        <div className="pb-12 md:pb-20 border-b border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10">
          <MaskedHeading>
            <h2 className="font-display font-normal uppercase text-[22px] md:text-[clamp(2rem,4.5vw,4rem)] tracking-[0.04em] md:tracking-[0.05em] leading-[1.16] md:leading-[1.08] text-white">
              Let&apos;s connect{' '}
              <span className="text-[#A1A1AA]">&amp; discuss</span>.
            </h2>
          </MaskedHeading>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-4 shrink-0">
            <Magnetic strength={0.22} className="w-full sm:w-auto">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] font-medium text-[10px] md:text-xs uppercase tracking-[0.08em] px-6 py-3 md:py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2} className="w-full sm:w-auto">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-white font-medium text-[10px] md:text-xs uppercase tracking-[0.08em] px-6 py-3 md:py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                <span>Kirim Email</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* 4-Column Monochrome Footer Grid */}
        <div className="py-10 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 border-b border-white/[0.08]">
          <div className="md:col-span-4 space-y-4">
            <a
              href="#beranda"
              className="font-display text-xl font-medium uppercase tracking-[0.08em] text-white inline-block"
            >
              Miftah.
            </a>
            <p className="text-[10px] md:text-sm text-[#A1A1AA] max-w-xs leading-relaxed">
              Portofolio pribadi Miftah Fauzi Saputra — Digital Marketing, Digital Advertising &amp; Creative Production.
            </p>
            <p className="pt-2 text-[10px] md:text-xs font-mono text-[#71717A] tabular-nums">
              Jakarta / Garut, ID · <span className="text-[#D4D4D8]">{timeStr || '12:00:00 WIB'}</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-[10px]">
              <li><a href="#portofolio" className="hover:text-white transition-colors">Portofolio &amp; Karya</a></li>
              <li><a href="#tentang" className="hover:text-white transition-colors">Tentang Profil</a></li>
              <li><a href="#layanan" className="hover:text-white transition-colors">Fokus &amp; Kapabilitas</a></li>
              <li><a href="#resume" className="hover:text-white transition-colors">Pengalaman &amp; Edukasi</a></li>
              <li><a href="#sertifikat" className="hover:text-white transition-colors">Sertifikasi BNSP</a></li>
              <li><a href="#kontak" className="hover:text-white transition-colors">Kontak Langsung</a></li>
              <li>
                <a
                  href={PERSONAL_INFO.cvUrl}
                  download={PERSONAL_INFO.cvFilename}
                  onClick={(e) => {
                    e.preventDefault();
                    downloadCvFile();
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-white hover:text-[#D4D4D8] transition-colors inline-flex items-center gap-1.5 font-medium cursor-pointer"
                >
                  <span>Unduh CV Resmi (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
              Spesialisasi &amp; Industri
            </h4>
            <ul className="space-y-2 text-[10px] text-[#A1A1AA]">
              <li>Meta Ads &amp; TikTok Ads</li>
              <li>Lead Generation Strategy</li>
              <li>Audience Retargeting &amp; Market Segmentation</li>
              <li>Pemasaran Furniture &amp; Interior Custom</li>
              <li>Commercial Videography &amp; Sinematografi</li>
              <li>Conversion Funnel Optimization</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h4 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
              Sosial Media
            </h4>
            <ul className="space-y-2 text-[10px]">
              {[
                { label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin },
                { label: 'Instagram', href: PERSONAL_INFO.socials.instagram },
                { label: 'Facebook', href: PERSONAL_INFO.socials.facebook },
                { label: 'WhatsApp', href: PERSONAL_INFO.whatsappUrl },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] md:text-xs text-[#71717A]">
          <p>&copy; {new Date().getFullYear()} Miftah Fauzi Saputra. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
}
