import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PHOTOGRAPHY_COLLECTION, PhotographyItem } from '../data/portfolioData';
import { EASE_EDITORIAL } from './Reveal';

interface PhotoFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPhotoId?: string;
}

export default function PhotoFolderModal({
  isOpen,
  onClose,
  initialPhotoId,
}: PhotoFolderModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (initialPhotoId) {
      const idx = PHOTOGRAPHY_COLLECTION.findIndex((p) => p.id === initialPhotoId);
      if (idx !== -1) {
        setLightboxIndex(idx);
      }
    } else {
      setLightboxIndex(null);
    }
  }, [initialPhotoId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight' && lightboxIndex !== null) {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % PHOTOGRAPHY_COLLECTION.length : null
        );
      } else if (e.key === 'ArrowLeft' && lightboxIndex !== null) {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + PHOTOGRAPHY_COLLECTION.length) % PHOTOGRAPHY_COLLECTION.length
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, lightboxIndex, onClose]);

  const currentLightboxPhoto: PhotographyItem | null =
    lightboxIndex !== null ? PHOTOGRAPHY_COLLECTION[lightboxIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-5xl rounded-2xl bg-[#121212] border border-white/[0.1] overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.08] bg-[#121212] shrink-0">
              <div>
                <p className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.12em] text-[#71717A] mb-1 tabular-nums">
                  Arsip Fotografi · {PHOTOGRAPHY_COLLECTION.length} Foto Resolusi Tinggi
                </p>
                <h2 className="font-display font-medium uppercase text-lg sm:text-xl text-white tracking-[0.05em]">
                  Folder: Hasil Fotografi Saya
                </h2>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full text-[#A1A1AA] hover:text-[#0A0A0A] hover:bg-white border border-white/[0.14] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                aria-label="Tutup folder"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto bg-[#0A0A0A]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {PHOTOGRAPHY_COLLECTION.map((photo, index) => (
                  <button
                    key={photo.id}
                    onClick={() => setLightboxIndex(index)}
                    className="group relative rounded-xl bg-[#141414] border border-white/[0.08] hover:border-white/25 overflow-hidden cursor-pointer transition-colors duration-300 aspect-[4/3] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                    aria-label={`Lihat karya fotografi ${index + 1}`}
                  >
                    <img
                      src={photo.image}
                      alt={`Karya Fotografi ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {currentLightboxPhoto && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="fixed inset-0 z-60 bg-[#0A0A0A]/97 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
                  onClick={() => setLightboxIndex(null)}
                >
                  <div
                    className="flex items-center justify-between max-w-6xl mx-auto w-full z-10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[10px] md:text-xs font-mono text-[#A1A1AA] tabular-nums">
                      {(lightboxIndex ?? 0) + 1} / {PHOTOGRAPHY_COLLECTION.length}
                    </span>

                    <div className="flex items-center gap-4">
                      <a
                        href={currentLightboxPhoto.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] md:text-xs text-[#A1A1AA] hover:text-white inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Buka Ukuran Penuh</span>
                      </a>
                      <button
                        onClick={() => setLightboxIndex(null)}
                        className="p-2 rounded-full text-white hover:bg-white hover:text-[#0A0A0A] border border-white/[0.14] transition-colors cursor-pointer"
                        aria-label="Tutup tampilan pembesar"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div
                    className="relative max-w-5xl mx-auto w-full my-auto flex items-center justify-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev !== null
                            ? (prev - 1 + PHOTOGRAPHY_COLLECTION.length) % PHOTOGRAPHY_COLLECTION.length
                            : null
                        )
                      }
                      className="absolute left-2 sm:-left-14 z-10 p-2.5 rounded-full bg-[#121212]/85 hover:bg-white text-white hover:text-[#0A0A0A] border border-white/[0.14] transition-colors cursor-pointer"
                      aria-label="Foto sebelumnya"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="max-h-[82vh] rounded-xl overflow-hidden border border-white/[0.1] bg-[#0A0A0A]">
                      <img
                        src={currentLightboxPhoto.image}
                        alt="Karya Fotografi"
                        className="max-h-[82vh] w-auto max-w-full object-contain mx-auto"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <button
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev !== null ? (prev + 1) % PHOTOGRAPHY_COLLECTION.length : null
                        )
                      }
                      className="absolute right-2 sm:-right-14 z-10 p-2.5 rounded-full bg-[#121212]/85 hover:bg-white text-white hover:text-[#0A0A0A] border border-white/[0.14] transition-colors cursor-pointer"
                      aria-label="Foto selanjutnya"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
