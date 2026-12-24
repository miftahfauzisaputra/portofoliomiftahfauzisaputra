import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { EASE_EDITORIAL } from './Reveal';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-3xl rounded-2xl bg-[#121212] border border-white/[0.1] overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#0A0A0A]/85 hover:bg-white text-white hover:text-[#0A0A0A] border border-white/[0.14] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              aria-label="Tutup jendela proyek"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full bg-[#0A0A0A] aspect-video overflow-hidden border-b border-white/[0.08]">
              {project.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                  title={project.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-[#141414] flex flex-col items-center justify-center p-8 text-center">
                  <p className="font-display text-[10px] md:text-xs uppercase tracking-[0.14em] text-[#A1A1AA] mb-2">
                    {project.categoryLabel}
                  </p>
                  <h4 className="font-display text-xl sm:text-2xl font-normal uppercase tracking-[0.04em] text-white max-w-md">
                    {project.title}
                  </h4>
                  <p className="text-[10px] md:text-xs text-[#71717A] mt-3 font-mono tabular-nums">
                    {project.client} · {project.year}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-10 space-y-7">
              <div className="space-y-3">
                <p className="text-[10px] md:text-xs text-[#A1A1AA]">
                  <span className="text-white font-medium">{project.categoryLabel}</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                  <span>{project.client}</span>
                </p>

                <h3 className="font-display font-medium uppercase text-xl sm:text-2xl tracking-[0.04em] text-white leading-snug">
                  {project.title}
                </h3>
              </div>

              {project.metrics && (
                <p className="py-3 border-y border-white/[0.08] text-[10px] md:text-sm text-[#D4D4D8] leading-relaxed">
                  {project.metrics}
                </p>
              )}

              <div className="space-y-2">
                <h4 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
                  Ringkasan Proyek
                </h4>
                <p className="text-[10px] md:text-sm text-[#D4D4D8] leading-relaxed md:leading-[1.7]">
                  {project.description}
                </p>
              </div>

              {project.deliverables && project.deliverables.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
                    Peran &amp; Hasil Utama
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[10px] md:text-sm text-[#A1A1AA] leading-relaxed">
                    {project.deliverables.map((deliv, idx) => (
                      <li
                        key={idx}
                        className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.45rem] md:before:top-[0.65rem] before:w-1.5 before:h-[1px] before:bg-white/30"
                      >
                        {deliv}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
                <span className="text-[10px] md:text-xs text-[#71717A]">
                  Miftah Fauzi Saputra Portfolio
                </span>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-lg border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-[10px] md:text-xs uppercase tracking-[0.08em] font-medium text-white transition-colors duration-200 cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
