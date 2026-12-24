import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvFile } from '../utils/downloadCv';
import { EASE_EDITORIAL, Reveal, MaskedHeading, HeroWordReveal, Magnetic } from './Reveal';

interface HeroProps {
  onWatchFilm?: () => void;
}

export default function Hero({ onWatchFilm: _ }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.52], [1, 0.25]);
  const ghostX = useTransform(scrollYProgress, [0, 1], [-48, 64]);

  const scrollToExplora = () => {
    const el = document.getElementById('about-01');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="beranda"
      className="relative bg-[#0A0A0A]/55 text-white pt-0 md:pt-44 pb-16 md:pb-32 overflow-x-clip"
    >
      {/* Cinematic monochrome intro veil fading cleanly into the hero */}
      {!prefersReduced && (
        <motion.div
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 0, transitionEnd: { display: 'none' } }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="pointer-events-none fixed inset-0 z-50 bg-[#0A0A0A]"
          aria-hidden="true"
        />
      )}

      {/* Ultra-subtle matte monochrome radial depth drifting with scroll + intro bloom */}
      <motion.div
        style={prefersReduced ? undefined : { y: glowY }}
        className="absolute inset-x-0 top-0 h-[420px] md:h-[680px] pointer-events-none overflow-hidden opacity-45 md:opacity-100"
        aria-hidden="true"
      >
        <motion.div
          initial={prefersReduced ? undefined : { scale: 0.55, opacity: 0 }}
          animate={prefersReduced ? undefined : { scale: 1.12, opacity: 1 }}
          transition={{ duration: 1.5, ease: EASE_EDITORIAL }}
          className="w-full h-full will-change-[transform,opacity]"
          style={{
            background:
              'radial-gradient(ellipse 68% 52% at 50% 22%, rgba(255,255,255,0.065) 0%, rgba(18,18,18,0.2) 50%, rgba(10,10,10,0) 100%)',
          }}
        />
      </motion.div>

      {/* Part 1: Futuristic Centered Centerpiece */}
      <motion.div
        style={prefersReduced ? undefined : { y: titleY, opacity: titleOpacity }}
        className="relative max-w-7xl mx-auto px-5 md:px-8 lg:px-12 min-h-[100dvh] md:min-h-0 pt-16 pb-24 md:pt-0 md:pb-36 flex flex-col justify-center md:justify-start items-center text-center"
      >
        {/* Subtle concentric monochrome ripple rings behind centerpiece (desktop/tablet) */}
        {!prefersReduced && (
          <div
            className="hidden md:block pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] max-w-[92vw] max-h-[92vw]"
            aria-hidden="true"
          >
            <span
              className="animate-ripple absolute left-1/2 top-1/2 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full border border-white/[0.08]"
              style={{ animationDelay: '0s' }}
            />
            <span
              className="animate-ripple absolute left-1/2 top-1/2 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full border border-white/[0.055]"
              style={{ animationDelay: '3.2s' }}
            />
          </div>
        )}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="font-display text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-5 md:mb-8 font-normal"
        >
          Portfolio &nbsp;/&nbsp; Digital Marketing Specialist
        </motion.p>

        <h1 className="font-display font-normal uppercase text-[30px] md:text-[clamp(2.5rem,7vw,6.25rem)] tracking-[0.04em] md:tracking-[0.05em] text-white leading-tight md:leading-[1.06] max-w-5xl">
          <HeroWordReveal text="Miftah Fauzi Saputra." delayStart={0.28} stagger={0.09} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: EASE_EDITORIAL }}
          className="font-display text-[10px] md:text-xs uppercase tracking-[0.22em] text-[#A1A1AA] mt-4 md:mt-7 max-w-md font-normal"
        >
          Digital Marketing
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.34, ease: EASE_EDITORIAL }}
          onClick={scrollToExplora}
          className="group absolute bottom-10 left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:mt-24 inline-flex flex-col items-center gap-2.5 md:gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          aria-label="Scroll ke bagian bawah"
        >
          <span className="font-display text-[10px] uppercase tracking-[0.24em] text-[#71717A] group-hover:text-white transition-colors duration-200">
            Explora
          </span>
          <ArrowDown
            className="w-4 h-4 text-[#71717A] group-hover:text-white transition-all duration-300 group-hover:translate-y-1"
            strokeWidth={1.4}
          />
        </motion.button>
      </motion.div>

      {/* Part 2: Sleek Asymmetric Intro Split with subtle drifting decorative watermark */}
      <div
        id="about-01"
        className="relative max-w-7xl mx-auto px-5 md:px-8 lg:px-12 pt-14 md:pt-28 border-t border-white/[0.08] overflow-hidden"
      >
        <motion.span
          style={prefersReduced ? undefined : { x: ghostX }}
          className="hidden md:block pointer-events-none select-none absolute -top-6 right-0 font-display font-medium uppercase text-[clamp(4.5rem,12vw,11rem)] tracking-[0.12em] leading-none text-white/[0.018] whitespace-nowrap"
          aria-hidden="true"
        >
          MIFTAH
        </motion.span>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <MaskedHeading delay={0.05} duration={0.85}>
              <h2 className="font-display font-normal uppercase text-[21px] md:text-[clamp(1.85rem,3.8vw,3.5rem)] tracking-[0.04em] md:tracking-[0.05em] leading-[1.2] md:leading-[1.14] text-white">
                Digital advertising,{' '}
                <span className="text-[#A1A1AA]">e-commerce</span> &amp;{' '}
                <span className="text-[#A1A1AA]">brand</span> growth.
              </h2>
            </MaskedHeading>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5 space-y-3 md:space-y-4 lg:pt-1">
            <p className="text-[10px] md:text-[15px] text-[#D4D4D8] leading-relaxed md:leading-[1.7] font-normal max-w-[60ch]">
              Saya adalah spesialis digital advertising dengan pengalaman lebih dari 3 tahun di industri interior. Berpengalaman dalam Conversion Funnel Optimization, Lead Generation Strategy, Meta Ads, TikTok Ads, serta Audience Retargeting, sembari memadukan videografi, fotografi, dan analisis data dalam setiap kampanye.
            </p>

            <p className="text-[10px] md:text-sm text-[#A1A1AA] leading-relaxed md:leading-[1.7] font-normal max-w-[60ch]">
              Lulusan Politeknik LP3I Tasikmalaya program studi Digital Marketing. Fokus kerja saya meliputi perancangan kampanye periklanan terintegrasi, optimalisasi alur konversi, serta produksi visual kreatif yang mendukung tujuan pemasaran.
            </p>

            <div className="pt-2 md:pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-4">
              <Magnetic strength={0.22} className="w-full sm:w-auto">
                <a
                  href={PERSONAL_INFO.cvUrl}
                  download={PERSONAL_INFO.cvFilename}
                  onClick={(e) => {
                    e.preventDefault();
                    downloadCvFile();
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] text-[10px] md:text-xs font-medium uppercase tracking-[0.08em] px-5 py-3 md:py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
                  title="Unduh CV Miftah Fauzi Saputra (PDF)"
                >
                  <span>Resume (CV)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <a
                  href="#portofolio"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-white text-[10px] md:text-xs font-medium uppercase tracking-[0.08em] px-5 py-3 md:py-2.5 rounded-lg transition-colors duration-200"
                >
                  <span>Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
