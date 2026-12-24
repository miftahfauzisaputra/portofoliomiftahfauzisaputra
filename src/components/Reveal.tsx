import { ReactNode, useRef, MouseEvent, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Calm editorial scroll-reveal wrapper using compositor-only transform & opacity.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  duration = 0.72,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedHeadingProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: 'div' | 'span';
  immediate?: boolean;
  direction?: 'wipe' | 'rise';
}

/**
 * Signature kinetic clip-path reveal matching the reference video:
 * - 'wipe' (default): smooth left-to-right horizontal wipe mask (00:05, 00:18, 00:36, 00:49, 01:02, 01:15).
 * - 'rise': vertical bottom-to-top mask rise with micro scale settle.
 */
export function MaskedHeading({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  as = 'div',
  immediate = false,
  direction = 'wipe',
}: MaskedHeadingProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return as === 'span' ? (
      <span className={className}>{children}</span>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  const Wrapper = as === 'span' ? motion.span : motion.div;
  const hiddenState =
    direction === 'wipe'
      ? { x: -16, opacity: 0.1, clipPath: 'inset(-8% 100% -14% 0%)' }
      : { y: '28%', scale: 1.03, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' };
  const visibleState =
    direction === 'wipe'
      ? { x: 0, opacity: 1, clipPath: 'inset(-8% -4% -14% 0%)' }
      : { y: '0%', scale: 1, opacity: 1, clipPath: 'inset(0% 0% -14% 0%)' };

  const innerProps = immediate
    ? { initial: hiddenState, animate: visibleState }
    : {
        initial: hiddenState,
        whileInView: visibleState,
        viewport: { once: true, amount: 0.22 },
      };

  return (
    <Wrapper
      {...innerProps}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={`will-change-[transform,opacity,clip-path] ${className}`}
    >
      {children}
    </Wrapper>
  );
}

interface HeroWordRevealProps {
  text: string;
  className?: string;
  delayStart?: number;
  stagger?: number;
}

/**
 * Word-by-word masked arrival with subtle scale settle matching the video hero (00:01–00:02).
 */
export function HeroWordReveal({
  text,
  className = '',
  delayStart = 0.25,
  stagger = 0.09,
}: HeroWordRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-[0.06em] -my-[0.06em]">
          <motion.span
            className="inline-block will-change-[transform,opacity]"
            initial={{ y: '108%', opacity: 0, scale: 1.04 }}
            animate={{ y: '0%', opacity: 1, scale: 1 }}
            transition={{
              duration: 0.88,
              delay: delayStart + idx * stagger,
              ease: EASE_EDITORIAL,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  sheen?: boolean;
}

/**
 * 3D floating perspective tilt card with diagonal glass sheen (matches video 00:26–00:29).
 * Auto-disabled on touch devices and reduced motion.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 7,
  sheen = true,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawSheenX = useMotionValue(50);
  const rawSheenY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22, mass: 0.6 });
  const sheenX = useSpring(rawSheenX, { stiffness: 200, damping: 24 });
  const sheenY = useSpring(rawSheenY, { stiffness: 200, damping: 24 });

  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([sx, sy]) =>
      `radial-gradient(360px circle at ${sx}% ${sy}%, rgba(255,255,255,0.085), transparent 62%)`
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawSheenX.set(px * 100);
    rawSheenY.set(py * 100);
  };

  const handleMouseEnter = () => {
    if (prefersReduced) return;
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawSheenX.set(50);
    rawSheenY.set(50);
  };

  return (
    <div style={{ perspective: '1100px' }} className={`h-full ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative h-full will-change-transform"
      >
        {children}
        {sheen && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 rounded-2xl z-20"
          />
        )}
      </motion.div>
    </div>
  );
}

interface ScrollFlatten3DProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-linked 3D elevation that un-tilts flat into focus as you scroll into it (matches video 01:21–01:24).
 */
export function ScrollFlatten3D({ children, className = '' }: ScrollFlatten3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'center 62%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smooth, [0, 1], [11, 0]);
  const scale = useTransform(smooth, [0, 1], [0.955, 1]);
  const opacity = useTransform(smooth, [0, 0.35, 1], [0.45, 0.9, 1]);

  return (
    <div ref={ref} style={{ perspective: '1200px' }} className={className}>
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                scale,
                opacity,
                transformOrigin: '50% 80%',
              }
        }
        className="will-change-[transform,opacity]"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StaggerListProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Staggered reveal container with ~0.09s pacing between editorial items.
 */
export function StaggerList({
  children,
  className = '',
  delay = 0,
  stagger = 0.09,
}: StaggerListProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({ children, className = '', y = 20 }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.68,
            ease: EASE_EDITORIAL,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor pull wrapper for primary CTAs and key buttons.
 * Uses GPU-only transforms and stays inert on reduced motion / touch devices.
 */
export function Magnetic({ children, className = '', strength = 0.22 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-6, Math.min(6, dx * strength)));
    y.set(Math.max(-5, Math.min(5, dy * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
  xOffset?: number;
}

/**
 * Scroll-linked parallax drift for subtle decorative elements and background typography.
 */
export function ScrollParallax({
  children,
  className = '',
  yOffset = 32,
  xOffset = 0,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-yOffset, yOffset]);
  const x = useTransform(scrollYProgress, [0, 1], [-xOffset, xOffset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y, x }}>
        {children}
      </motion.div>
    </div>
  );
}
