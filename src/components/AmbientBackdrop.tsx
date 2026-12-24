import { useEffect, useRef, CSSProperties } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

const DUST_PARTICLES = [
  { left: '8%', top: '76%', size: 2, dur: '13s', delay: '0s', opacity: 0.24, dx: '18px' },
  { left: '19%', top: '42%', size: 1.5, dur: '16s', delay: '2.5s', opacity: 0.18, dx: '-14px' },
  { left: '28%', top: '84%', size: 2, dur: '14s', delay: '5s', opacity: 0.22, dx: '12px' },
  { left: '39%', top: '58%', size: 1.5, dur: '18s', delay: '1.2s', opacity: 0.16, dx: '-10px' },
  { left: '51%', top: '72%', size: 2, dur: '15s', delay: '3.8s', opacity: 0.2, dx: '16px' },
  { left: '63%', top: '38%', size: 1.5, dur: '17s', delay: '6.1s', opacity: 0.15, dx: '-18px' },
  { left: '72%', top: '81%', size: 2, dur: '13.5s', delay: '4.4s', opacity: 0.24, dx: '10px' },
  { left: '84%', top: '52%', size: 1.5, dur: '16.5s', delay: '0.8s', opacity: 0.18, dx: '-12px' },
  { left: '92%', top: '69%', size: 2, dur: '14.5s', delay: '7.2s', opacity: 0.22, dx: '-16px' },
  { left: '14%', top: '28%', size: 1.5, dur: '19s', delay: '8.5s', opacity: 0.14, dx: '14px' },
  { left: '46%', top: '24%', size: 2, dur: '17.5s', delay: '5.5s', opacity: 0.17, dx: '10px' },
  { left: '77%', top: '29%', size: 1.5, dur: '15.5s', delay: '2s', opacity: 0.16, dx: '-14px' },
];

/**
 * Global ambient monochrome backdrop & card spotlight controller.
 * - Faint architectural grid + traveling hairline beams with scroll parallax.
 * - Gentle floating silver dust particles (video 00:01–00:04 & 00:45–00:48).
 * - Soft silver radial ambient glow following pointer movement via rAF (zero React re-renders).
 * - Updates CSS variables (--mx, --my, --spot-opacity) on all .mono-card elements for spotlight borders.
 */
export default function AmbientBackdrop() {
  const prefersReduced = useReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);
  const glowPulseRef = useRef<HTMLDivElement>(null);
  const rippleLayerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  // Desktop cursor-following glow + card spotlight + click pulse reaction
  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let currentX = targetX;
    let currentY = targetY;
    let pulse = 0;
    let rafId = 0;
    let lastCardsUpdate = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;

      const now = performance.now();
      if (now - lastCardsUpdate < 16) return;
      lastCardsUpdate = now;

      const cards = document.querySelectorAll<HTMLElement>('.mono-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

        const pad = 160;
        const near =
          e.clientX >= rect.left - pad &&
          e.clientX <= rect.right + pad &&
          e.clientY >= rect.top - pad &&
          e.clientY <= rect.bottom + pad;

        if (near) {
          card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
          card.style.setProperty('--my', `${e.clientY - rect.top}px`);
          card.style.setProperty('--spot-opacity', '1');
        } else if (card.style.getPropertyValue('--spot-opacity') === '1') {
          card.style.setProperty('--spot-opacity', '0');
        }
      });
    };

    const handleClickPulse = (e: MouseEvent) => {
      if (e.detail === 0) return;
      pulse = 1;
    };

    const handlePointerLeave = () => {
      const cards = document.querySelectorAll<HTMLElement>('.mono-card');
      cards.forEach((card) => card.style.setProperty('--spot-opacity', '0'));
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      pulse *= 0.9;
      if (pulse < 0.002) pulse = 0;

      const scale = 1 + pulse * 0.16;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 360}px, ${currentY - 360}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (glowPulseRef.current) {
        glowPulseRef.current.style.opacity = `${(pulse * 0.85).toFixed(3)}`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('click', handleClickPulse, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('click', handleClickPulse);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  // Global click & touch concentric water ripple (zero React re-renders, auto DOM cleanup)
  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined') return;

    const layer = rippleLayerRef.current;
    if (!layer) return;

    const TAP_MOVE_THRESHOLD = 8;
    const timeouts = new Set<number>();

    let touchActive = false;
    let touchMoved = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchRippleAt = 0;

    const spawnRipple = (x: number, y: number) => {
      const isMobile = window.innerWidth < 768;
      const maxActive = isMobile ? 4 : 8;

      if (layer.childElementCount >= maxActive) {
        layer.firstElementChild?.remove();
      }

      const anchor = document.createElement('div');
      anchor.className = 'water-ripple-anchor';
      anchor.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      const core = document.createElement('span');
      core.className = 'water-ripple-core';

      const ringInner = document.createElement('span');
      ringInner.className = 'water-ripple-ring water-ripple-ring--inner';

      let lastAnimatedEl: HTMLElement = ringInner;

      if (isMobile) {
        // Lighter single-ring ripple on mobile (<768px) for smooth scrolling & GPU perf
        anchor.append(core, ringInner);
      } else {
        const ringMid = document.createElement('span');
        ringMid.className = 'water-ripple-ring water-ripple-ring--mid';

        const ringOuter = document.createElement('span');
        ringOuter.className = 'water-ripple-ring water-ripple-ring--outer';

        anchor.append(core, ringInner, ringMid, ringOuter);
        lastAnimatedEl = ringOuter;
      }

      let cleaned = false;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        anchor.remove();
      };

      const timeoutId = window.setTimeout(() => {
        timeouts.delete(timeoutId);
        cleanup();
      }, isMobile ? 900 : 1150);
      timeouts.add(timeoutId);

      lastAnimatedEl.addEventListener(
        'animationend',
        () => {
          window.clearTimeout(timeoutId);
          timeouts.delete(timeoutId);
          cleanup();
        },
        { once: true }
      );

      layer.appendChild(anchor);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchActive = false;
        touchMoved = true;
        return;
      }
      const touch = e.touches[0];
      touchActive = true;
      touchMoved = false;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchActive || touchMoved) return;
      if (e.touches.length !== 1) {
        touchMoved = true;
        return;
      }
      const touch = e.touches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      if (dx * dx + dy * dy > TAP_MOVE_THRESHOLD * TAP_MOVE_THRESHOLD) {
        touchMoved = true;
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchActive || touchMoved || e.changedTouches.length !== 1) {
        touchActive = false;
        return;
      }
      const touch = e.changedTouches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      touchActive = false;

      if (dx * dx + dy * dy > TAP_MOVE_THRESHOLD * TAP_MOVE_THRESHOLD) {
        return;
      }

      lastTouchRippleAt = performance.now();
      spawnRipple(touch.clientX, touch.clientY);
    };

    const handleTouchCancel = () => {
      touchActive = false;
      touchMoved = true;
    };

    const handleClick = (e: MouseEvent) => {
      // Skip synthetic click fired right after a valid touch tap
      if (performance.now() - lastTouchRippleAt < 500) return;
      // Ignore keyboard-triggered clicks with no pointer coordinates
      if (e.detail === 0 && e.clientX === 0 && e.clientY === 0) return;
      if (e.button !== 0) return;
      spawnRipple(e.clientX, e.clientY);
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchCancel, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchCancel);
      window.removeEventListener('click', handleClick);
      timeouts.forEach((id) => window.clearTimeout(id));
      timeouts.clear();
      layer.innerHTML = '';
    };
  }, [prefersReduced]);

  return (
    <>
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
      {/* Subtle monochrome hairline grid with slow vertical scroll parallax (desktop/tablet) */}
      <motion.div
        style={prefersReduced ? undefined : { y: gridY }}
        className="hidden md:block ambient-grid absolute -inset-x-8 -top-12 h-[125vh] opacity-85"
      />

      {/* Gentle floating monochrome ambient dust particles (desktop/tablet) */}
      {!prefersReduced && (
        <div className="hidden md:block">
          {DUST_PARTICLES.map((p, idx) => {
            const style: CSSProperties = {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              ['--dust-dur' as string]: p.dur,
              ['--dust-opacity' as string]: String(p.opacity),
              ['--dust-dx' as string]: p.dx,
            };
            return (
              <span
                key={idx}
                style={style}
                className="animate-dust absolute rounded-full bg-white"
              />
            );
          })}
        </div>
      )}

      {/* Faint traveling horizontal & vertical hairline light traces (desktop/tablet) */}
      {!prefersReduced && (
        <div className="hidden md:block">
          <div
            className="animate-beam-x absolute top-[26%] left-0 h-px w-44"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)',
            }}
          />
          <div
            className="animate-beam-x absolute top-[68%] left-0 h-px w-56"
            style={{
              animationDelay: '7s',
              animationDuration: '19s',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)',
            }}
          />
          <div
            className="animate-beam-y absolute top-0 left-[22%] w-px h-40"
            style={{
              animationDelay: '3s',
              background:
                'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)',
            }}
          />
          <div
            className="animate-beam-y absolute top-0 right-[18%] w-px h-48"
            style={{
              animationDelay: '11s',
              animationDuration: '25s',
              background:
                'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.14) 50%, transparent 100%)',
            }}
          />
        </div>
      )}

      {/* Soft cursor-following ambient silver glow (desktop pointers only) */}
      <div
        ref={glowRef}
        className="hidden md:block absolute top-0 left-0 w-[720px] h-[720px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.042) 0%, rgba(255,255,255,0.014) 42%, transparent 68%)',
        }}
      >
        {/* Subtle click-synced pulse highlight inside the cursor follower */}
        <div
          ref={glowPulseRef}
          className="absolute inset-0 rounded-full opacity-0 will-change-[opacity]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.02) 38%, transparent 66%)',
          }}
        />
      </div>
      </div>

      {/* Dedicated non-blocking overlay for global click & touch water ripples */}
      <div
        ref={rippleLayerRef}
        className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden contain-layout"
        aria-hidden="true"
      />
    </>
  );
}
