import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { Certificate } from '../data/portfolioData';
import { EASE_EDITORIAL } from './Reveal';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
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
            className="relative w-full max-w-2xl rounded-2xl bg-[#121212] border border-white/[0.1] overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#0A0A0A]/85 hover:bg-white text-white hover:text-[#0A0A0A] border border-white/[0.14] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              aria-label="Tutup jendela sertifikat"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full bg-[#0A0A0A] aspect-[4/3] flex items-center justify-center p-4 sm:p-6 overflow-hidden border-b border-white/[0.08]">
              <img
                src={certificate.image}
                alt={certificate.title}
                className="max-h-full max-w-full object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-[10px] md:text-xs text-[#A1A1AA]">
                <span className="text-white font-medium">{certificate.issuer}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="font-mono tabular-nums">{certificate.year}</span>
              </div>

              <h3 className="font-display font-medium uppercase text-xl tracking-[0.04em] text-white leading-snug">
                {certificate.title}
              </h3>

              <p className="text-[10px] md:text-sm text-[#D4D4D8] leading-relaxed md:leading-[1.7]">
                {certificate.description}
              </p>

              {certificate.credentialId && (
                <div className="py-3 border-y border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[10px] md:text-xs">
                  <span className="text-[#71717A]">Nomor Kredensial</span>
                  <span className="font-mono text-white tabular-nums">{certificate.credentialId}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group editorial-link-underline text-[10px] md:text-xs font-medium text-[#D4D4D8] hover:text-white"
                >
                  <span>Buka Gambar Asli Resolusi Penuh</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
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
