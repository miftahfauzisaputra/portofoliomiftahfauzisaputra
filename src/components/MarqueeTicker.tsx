import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';

interface MarqueeTickerProps {
  reverse?: boolean;
  className?: string;
}

export const MARQUEE_ITEMS = [
  'Digital Marketing',
  'Digital Advertising',
  'Creative Media Production',
  'Photography',
  'Videography',
  'Media Social Organik',
  'Content Strategy',
  'Brand Growth',
];

export default function MarqueeTicker({ reverse = false, className = '' }: MarqueeTickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Prominent scroll-scrubbed horizontal drift layered onto the continuous loop
  const scrollX = useTransform(
    smoothProgress,
    [0, 1],
    reverse ? [140, -140] : [-140, 140]
  );

  const half = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  const displayItems = [...half, ...half];

  return (
    <div
      ref={containerRef}
      className={`marquee-wrapper relative overflow-hidden select-none py-3 md:py-5 border-y border-white/[0.08] bg-[#0A0A0A]/80 backdrop-blur-[2px] ${className}`}
      aria-label="Keahlian & Bidang Spesialisasi"
    >
      <motion.div style={prefersReduced ? undefined : { x: scrollX }}>
        <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
          {displayItems.map((item, index) => (
            <div key={index} className="flex items-center gap-5 md:gap-10 pr-5 md:pr-10 shrink-0">
              <span className="font-display text-[10px] md:text-[clamp(1.25rem,2.6vw,2.25rem)] font-normal uppercase tracking-[0.12em] md:tracking-[0.14em] text-[#A1A1AA]/85 md:text-[#A1A1AA] hover:text-white transition-colors duration-300 whitespace-nowrap">
                {item}
              </span>
              <span
                className="text-[10px] md:text-[clamp(1rem,1.8vw,1.5rem)] text-white/15 md:text-white/20 font-light select-none shrink-0"
                aria-hidden="true"
              >
                /
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
