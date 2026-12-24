import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ArrowUpRight, FolderOpen } from 'lucide-react';
import { PROJECTS, Project, PHOTOGRAPHY_COLLECTION } from '../data/portfolioData';
import { EASE_EDITORIAL, Reveal, MaskedHeading, TiltCard3D, ScrollFlatten3D } from './Reveal';

interface PortfolioSectionProps {
  onSelectProject: (project: Project) => void;
  onOpenPhotoFolder?: () => void;
}

export default function PortfolioSection({
  onSelectProject,
  onOpenPhotoFolder,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'Semua Karya' },
    { id: 'branding', label: 'Social Media & Brand' },
    { id: 'folder', label: 'Folder Fotografi' },
    { id: 'film', label: 'Karya Film' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => {
          if (activeFilter === 'folder') return p.isFolder;
          return p.category === activeFilter;
        });

  const handleCardClick = (project: Project) => {
    if (project.isFolder && onOpenPhotoFolder) {
      onOpenPhotoFolder();
    } else {
      onSelectProject(project);
    }
  };

  const getGridSpan = (index: number, total: number) => {
    if (activeFilter !== 'all' || total < 4) {
      return 'md:col-span-6';
    }
    if (index === 0) return 'md:col-span-7';
    if (index === 1) return 'md:col-span-5';
    if (index === 2) return 'md:col-span-5';
    if (index === 3) return 'md:col-span-7';
    return 'md:col-span-12';
  };

  return (
    <section
      id="portofolio"
      className="py-16 md:py-32 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0E0E0E]/75 to-[#0A0A0A]/80 text-white border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        {/* ALL CAPS Wide-Tracked Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4 md:gap-6">
          <MaskedHeading>
            <h2 className="font-display font-normal uppercase text-[22px] md:text-[clamp(1.85rem,3.6vw,3rem)] tracking-[0.04em] md:tracking-[0.06em] leading-[1.18] md:leading-[1.12] text-white">
              Portofolio Karya &amp; Dokumentasi
            </h2>
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="text-[10px] md:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Kumpulan bukti pengelolaan media sosial organik di industri interior, arsip folder fotografi komersial, dan karya sinematografi orisinal.
            </p>
          </Reveal>
        </div>

        {/* Minimal Monochrome Filter Tabs */}
        <div
          className="flex items-center gap-5 md:gap-9 overflow-x-auto border-b border-white/[0.08] mb-8 md:mb-12 no-scrollbar"
          role="tablist"
          aria-label="Filter portofolio"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative pb-3.5 text-[10px] md:text-xs font-medium uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                  isActive ? 'text-white' : 'text-[#71717A] hover:text-[#D4D4D8]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-indicator"
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="absolute bottom-[-1px] left-0 right-0 h-px bg-white"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Sleek Dark Rounded Card Grid with Smooth Filter Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-5 px-5 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-12 md:gap-6"
          >
            {filteredProjects.map((project, index) => {
              const spanClass = getGridSpan(index, filteredProjects.length);
              const isWideHero = activeFilter === 'all' && index === 4;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.65, delay: index * 0.08, ease: EASE_EDITORIAL }}
                  className={`w-[86vw] shrink-0 snap-center md:w-auto md:shrink ${spanClass}`}
                >
                {(() => {
                  const cardNode = (
                <article
                  onClick={() => handleCardClick(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(project);
                    }
                  }}
                  className="mono-card group cursor-pointer h-full p-3.5 md:p-5 flex flex-col hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  {project.isFolder ? (
                    <div className="relative aspect-[16/10] rounded-xl bg-[#0D0D0D] border border-white/[0.06] overflow-hidden p-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] md:text-xs text-[#A1A1AA]">
                        <span className="inline-flex items-center gap-2 text-white font-medium">
                          <FolderOpen className="w-4 h-4 text-[#A1A1AA]" strokeWidth={1.5} />
                          <span>Arsip Fotografi · 5 Foto</span>
                        </span>
                        <span className="font-mono text-[10px] md:text-[11px] text-[#71717A] tabular-nums">
                          {project.year}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 my-3">
                        {PHOTOGRAPHY_COLLECTION.slice(0, 3).map((photo, i) => (
                          <div
                            key={photo.id}
                            className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#0A0A0A] border border-white/[0.06]"
                          >
                            <img
                              src={photo.image}
                              alt={photo.title}
                              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                              loading="lazy"
                              referrerPolicy="no-referrer"
                            />
                            {i === 2 && (
                              <div className="absolute inset-0 bg-black/65 flex items-center justify-center font-mono text-[10px] md:text-xs text-white">
                                +4 Foto
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[10px] md:text-xs pt-2 border-t border-white/[0.06]">
                        <span className="text-[#71717A]">Interior, Produk &amp; Staging</span>
                        <span className="inline-flex items-center gap-1.5 text-white font-medium">
                          <span>Buka Folder</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  ) : project.image ? (
                    <div className="relative aspect-[16/10] rounded-xl bg-[#0A0A0A] border border-white/[0.06] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : project.youtubeId ? (
                    <div
                      className={`relative rounded-xl bg-[#0D0D0D] border border-white/[0.06] overflow-hidden p-4 md:p-10 flex flex-col justify-between ${
                        isWideHero ? 'aspect-[16/10] md:aspect-[21/9] min-h-[200px] md:min-h-[250px]' : 'aspect-[16/10]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] md:text-xs text-[#A1A1AA]">
                        <span>Karya Film Orisinal</span>
                        <span className="font-mono text-[10px] md:text-[11px] text-[#71717A] tabular-nums">
                          YouTube Premiere · {project.year}
                        </span>
                      </div>

                      <div className="my-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-4">
                        <div className="max-w-xl space-y-2">
                          <p className="font-display font-normal uppercase text-base md:text-3xl tracking-[0.04em] text-white">
                            Sinematografi &amp; Narrative Direction
                          </p>
                          <p className="text-[10px] md:text-sm text-[#A1A1AA]">
                            Director of Photography · Editing · Color Grading
                          </p>
                        </div>

                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/25 group-hover:bg-white group-hover:text-[#0A0A0A] text-white flex items-center justify-center shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] md:text-xs pt-3 border-t border-white/[0.06]">
                        <span className="text-[#71717A]">Putar Video Sinematik</span>
                        <span className="inline-flex items-center gap-1.5 text-white font-medium">
                          <span>Tonton Film</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  ) : null}

                  <div className="px-1 pt-5 pb-1 space-y-2 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] md:text-xs text-[#A1A1AA]">
                      <span className="truncate">
                        {project.categoryLabel}
                        <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                        {project.client}
                      </span>
                      <span className="font-mono text-[#71717A] tabular-nums shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display font-medium uppercase text-[15px] md:text-lg tracking-[0.03em] leading-snug text-white">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#71717A] shrink-0 mt-1 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                        strokeWidth={1.5}
                      />
                    </div>

                    <p className="hidden md:block text-sm text-[#A1A1AA] line-clamp-2 leading-relaxed max-w-[65ch]">
                      {project.description}
                    </p>

                    {project.metrics && (
                      <p className="pt-3 mt-auto border-t border-white/[0.07] text-[10px] md:text-xs text-[#71717A]">
                        {project.metrics}
                      </p>
                    )}
                  </div>
                </article>
                  );
                  return isWideHero ? (
                    <ScrollFlatten3D className="h-full">{cardNode}</ScrollFlatten3D>
                  ) : (
                    <TiltCard3D maxTilt={5}>{cardNode}</TiltCard3D>
                  );
                })()}
              </motion.div>
            );
          })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
