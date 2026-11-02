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
  'Brand Growth'
];

export default function MarqueeTicker({ reverse = false, className = '' }: MarqueeTickerProps) {
  // Create two identical halves (each containing 2 sets of items for ultra-wide screen coverage)
  // This guarantees a perfectly seamless, jitter-free 50% translation loop.
  const half = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  const displayItems = [...half, ...half];

  return (
    <div
      className={`overflow-hidden select-none py-3.5 border-y border-zinc-900 bg-black ${className}`}
      aria-label="Keahlian & Bidang Spesialisasi"
    >
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        {displayItems.map((item, index) => (
          <div key={index} className="flex items-center mx-5 sm:mx-6 gap-5 sm:gap-6 shrink-0">
            <span className="font-['Space_Grotesk'] text-xs sm:text-sm font-bold tracking-widest text-zinc-300 hover:text-white uppercase transition-colors">
              {item}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.7)] shrink-0"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
