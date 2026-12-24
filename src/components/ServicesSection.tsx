import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { TrendingUp, Video, ShoppingBag, BarChart3 } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal, StaggerList, StaggerItem, MaskedHeading, EASE_EDITORIAL } from './Reveal';

const SERVICE_ICONS = [TrendingUp, Video, ShoppingBag, BarChart3];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollRafRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleSliderScroll = () => {
    if (!isMobile || !sliderRef.current) return;
    if (scrollRafRef.current !== null) return;

    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const el = sliderRef.current;
      if (!el) return;

      const viewportCenter = el.scrollLeft + el.clientWidth / 2;
      let nearestIdx = 0;
      let minDist = Infinity;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(viewportCenter - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = idx;
        }
      });

      setActiveStep((prev) => (prev === nearestIdx ? prev : nearestIdx));
    });
  };

  const handleStepSelect = (idx: number) => {
    setActiveStep(idx);
    if (isMobile && sliderRef.current) {
      const card = cardRefs.current[idx];
      if (card) {
        const targetLeft =
          card.offsetLeft - (sliderRef.current.clientWidth - card.offsetWidth) / 2;
        sliderRef.current.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    }
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const renderCardContent = (service: (typeof SERVICES)[number], index: number) => {
    const Icon = SERVICE_ICONS[index] || TrendingUp;
    const isFullWidth = index === 3;

    return (
      <article
        onMouseEnter={isMobile ? undefined : () => setActiveStep(index)}
        onFocus={isMobile ? undefined : () => setActiveStep(index)}
        className={`mono-card group h-full w-full max-w-full min-w-0 box-border px-5 py-6 md:p-8 flex flex-col ${
          isMobile ? '' : 'hover:-translate-y-0.5'
        } ${
          !isMobile && activeStep === index ? 'card-active-glow' : ''
        } ${
          isFullWidth ? 'lg:flex-row lg:items-start lg:gap-10' : 'text-center items-center'
        }`}
      >
        {/* Circular Monochrome Icon */}
        <div
          className={`flex flex-col items-center w-full min-w-0 max-w-full shrink-0 ${
            isFullWidth ? 'lg:items-start lg:max-w-md' : ''
          }`}
        >
          <div
            className={`w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/[0.14] bg-white/[0.03] flex items-center justify-center text-white mb-3.5 md:mb-5 ${
              isMobile
                ? ''
                : 'group-hover:border-white/35 group-hover:bg-white/[0.08] transition-all duration-300 group-hover:scale-105'
            }`}
          >
            <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
          </div>

          {isMobile ? (
            <span className="font-mono text-[10px] md:text-[11px] text-white tracking-[0.14em] tabular-nums mb-1.5 md:mb-2">
              {service.number}
            </span>
          ) : (
            <motion.span
              initial={prefersReduced ? undefined : { opacity: 0.45 }}
              whileInView={{ opacity: 1, color: '#FFFFFF' }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="font-mono text-[10px] md:text-[11px] text-[#71717A] tracking-[0.14em] tabular-nums mb-1.5 md:mb-2"
            >
              {service.number}
            </motion.span>
          )}

          <h3 className="font-display font-medium uppercase text-[15px] md:text-lg tracking-[0.04em] md:tracking-[0.05em] leading-[1.3] text-white mb-2 md:mb-3 max-w-full whitespace-normal break-words">
            {service.title}
          </h3>

          <p className="text-[10px] md:text-sm text-[#D4D4D8] leading-relaxed mb-0 md:mb-2 max-w-full whitespace-normal break-words">
            {service.headline}
          </p>

          <p className="hidden md:block text-xs text-[#A1A1AA] leading-relaxed max-w-full whitespace-normal break-words">
            {service.description}
          </p>
        </div>

        {/* Capabilities */}
        <div
          className={`w-full min-w-0 max-w-full pt-4 mt-4 md:pt-5 md:mt-6 border-t border-white/[0.08] ${
            isFullWidth ? 'lg:pt-0 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-10 lg:flex-1 lg:self-center' : ''
          }`}
        >
          <p
            className={`text-[10px] md:text-[11px] font-medium uppercase tracking-[0.12em] text-[#71717A] mb-3 whitespace-normal break-words ${
              isFullWidth ? 'text-left' : 'text-center'
            }`}
          >
            Fokus Utama
          </p>
          <ul
            className={`grid gap-2 text-[10px] md:text-xs text-[#D4D4D8] max-w-full ${
              isFullWidth ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 text-left gap-x-6 gap-y-2' : 'grid-cols-1 text-center'
            }`}
          >
            {service.capabilities.map((cap, idx) => (
              <li key={idx} className="leading-relaxed whitespace-normal break-words max-w-full">
                {cap}
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="layanan"
      className="py-16 md:py-32 bg-[#0A0A0A]/72 text-white border-t border-white/[0.08] overflow-x-hidden md:overflow-x-visible"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        {/* Centered Futuristic ALL CAPS Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4 md:gap-6">
          <MaskedHeading>
            <h2 className="font-display font-normal uppercase text-[22px] md:text-[clamp(1.85rem,3.6vw,3rem)] tracking-[0.04em] md:tracking-[0.06em] leading-[1.18] md:leading-[1.12] text-white">
              Fokus &amp; Kapabilitas
            </h2>
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="text-[10px] md:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Kompetensi utama yang saya bangun dan terapkan dalam mengelola kampanye digital serta produksi kreatif.
            </p>
          </Reveal>
        </div>

        {/* Scroll-linked Progress Hairline & Interactive Step Indicators (01–04) */}
        <div className="relative mb-6 md:mb-10 pt-2">
          <div className="h-px w-full bg-white/[0.08] overflow-hidden relative" aria-hidden="true">
            <motion.div
              style={
                prefersReduced
                  ? { scaleX: 1, transformOrigin: '0% 50%' }
                  : { scaleX: lineScaleX, transformOrigin: '0% 50%' }
              }
              className="h-full w-full bg-gradient-to-r from-white/30 via-white/80 to-white"
            />
          </div>

          <div className="grid grid-cols-4 gap-2 -mt-[4.5px]">
            {SERVICES.map((service, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleStepSelect(idx)}
                  onMouseEnter={isMobile ? undefined : () => setActiveStep(idx)}
                  onFocus={isMobile ? undefined : () => setActiveStep(idx)}
                  aria-pressed={isActive}
                  aria-label={`Sorot ${service.number} ${service.title}`}
                  className="group relative flex items-center gap-2 pt-0 pb-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60 rounded-sm"
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'bg-white node-active-glow scale-125'
                        : 'bg-white/35 group-hover:bg-white/75'
                    }`}
                  />
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] tabular-nums hidden sm:inline transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-[#71717A] group-hover:text-[#D4D4D8]'
                    }`}
                  >
                    {service.number}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="service-active-step"
                      transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                      className="pointer-events-none absolute bottom-0 left-0 right-4 h-px bg-white/80"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Native CSS Scroll-Snap Carousel on mobile (<768px), unchanged StaggerList grid on md+ desktop */}
        {isMobile ? (
          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            className="services-mobile-slider relative flex items-stretch w-full max-w-full box-border overflow-x-auto snap-x snap-mandatory gap-4 pb-4 touch-pan-x touch-pan-y no-scrollbar"
          >
            {SERVICES.map((service, index) => (
              <div
                key={service.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="w-full max-w-full min-w-0 shrink-0 snap-center box-border flex flex-col"
              >
                {renderCardContent(service, index)}
              </div>
            ))}
          </div>
        ) : (
          <StaggerList className="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {SERVICES.map((service, index) => {
              const isFullWidth = index === 3;
              return (
                <StaggerItem
                  key={service.id}
                  className={isFullWidth ? 'md:col-span-2 lg:col-span-3' : ''}
                >
                  {renderCardContent(service, index)}
                </StaggerItem>
              );
            })}
          </StaggerList>
        )}
      </div>
    </section>
  );
}
