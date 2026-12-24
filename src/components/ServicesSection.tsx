import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { TrendingUp, Video, ShoppingBag, BarChart3 } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal, StaggerList, StaggerItem, MaskedHeading, EASE_EDITORIAL } from './Reveal';

const SERVICE_ICONS = [TrendingUp, Video, ShoppingBag, BarChart3];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      id="layanan"
      className="py-16 md:py-32 bg-[#0A0A0A]/72 text-white border-t border-white/[0.08]"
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
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  onFocus={() => setActiveStep(idx)}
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

        {/* Horizontal snap slider on mobile (<768px), 3-column grid on desktop */}
        <StaggerList className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-5 px-5 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index] || TrendingUp;
            const isFullWidth = index === 3;

            return (
              <StaggerItem
                key={service.id}
                className={`w-[84vw] shrink-0 snap-center md:w-auto md:shrink ${
                  isFullWidth ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <article
                  onMouseEnter={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  className={`mono-card group h-full p-5 md:p-8 flex flex-col hover:-translate-y-0.5 ${
                    activeStep === index ? 'card-active-glow' : ''
                  } ${
                    isFullWidth ? 'lg:flex-row lg:items-start lg:gap-10' : 'text-center items-center'
                  }`}
                >
                  {/* Circular Monochrome Icon */}
                  <div
                    className={`flex flex-col items-center shrink-0 ${
                      isFullWidth ? 'lg:items-start lg:max-w-md' : 'w-full'
                    }`}
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/[0.14] bg-white/[0.03] group-hover:border-white/35 group-hover:bg-white/[0.08] flex items-center justify-center text-white transition-all duration-300 group-hover:scale-105 mb-3.5 md:mb-5">
                      <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                    </div>

                    <motion.span
                      initial={prefersReduced ? undefined : { opacity: 0.45 }}
                      whileInView={{ opacity: 1, color: '#FFFFFF' }}
                      viewport={{ once: false, amount: 0.4 }}
                      transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                      className="font-mono text-[10px] md:text-[11px] text-[#71717A] tracking-[0.14em] tabular-nums mb-1.5 md:mb-2"
                    >
                      {service.number}
                    </motion.span>

                    <h3 className="font-display font-medium uppercase text-[15px] md:text-lg tracking-[0.04em] md:tracking-[0.05em] leading-[1.3] text-white mb-2 md:mb-3">
                      {service.title}
                    </h3>

                    <p className="text-[10px] md:text-sm text-[#D4D4D8] leading-relaxed mb-0 md:mb-2">
                      {service.headline}
                    </p>

                    <p className="hidden md:block text-xs text-[#A1A1AA] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Capabilities */}
                  <div
                    className={`w-full pt-4 mt-4 md:pt-5 md:mt-6 border-t border-white/[0.08] ${
                      isFullWidth ? 'lg:pt-0 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-10 lg:flex-1 lg:self-center' : ''
                    }`}
                  >
                    <p
                      className={`text-[10px] md:text-[11px] font-medium uppercase tracking-[0.12em] text-[#71717A] mb-3 ${
                        isFullWidth ? 'text-left' : 'text-center'
                      }`}
                    >
                      Fokus Utama
                    </p>
                    <ul
                      className={`grid gap-2 text-[10px] md:text-xs text-[#D4D4D8] ${
                        isFullWidth ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 text-left gap-x-6 gap-y-2' : 'grid-cols-1 text-center'
                      }`}
                    >
                      {service.capabilities.map((cap, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
