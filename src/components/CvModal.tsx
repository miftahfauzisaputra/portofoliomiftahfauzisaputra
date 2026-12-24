import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION_LIST, SKILLS_CATEGORIES, CERTIFICATES } from '../data/portfolioData';
import { downloadCvFile } from '../utils/downloadCv';
import { EASE_EDITORIAL } from './Reveal';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'web'>('pdf');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-4xl rounded-2xl bg-[#121212] border border-white/[0.1] overflow-hidden my-6 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-5 border-b border-white/[0.08] bg-[#121212] gap-4">
              <div>
                <h3 className="font-display text-sm sm:text-base font-medium uppercase tracking-[0.06em] text-white">
                  Curriculum Vitae — {PERSONAL_INFO.name}
                </h3>
                <p className="text-[10px] md:text-xs text-[#71717A] mt-0.5">Berkas Dokumen Resmi 2026</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center rounded-lg border border-white/[0.1] bg-[#0A0A0A] p-0.5">
                  <button
                    onClick={() => setViewMode('pdf')}
                    className={`px-3 py-1.5 rounded-md text-[10px] md:text-[11px] uppercase tracking-[0.06em] font-medium transition-colors cursor-pointer ${
                      viewMode === 'pdf'
                        ? 'bg-white text-[#0A0A0A]'
                        : 'text-[#71717A] hover:text-[#D4D4D8]'
                    }`}
                  >
                    PDF Asli
                  </button>
                  <button
                    onClick={() => setViewMode('web')}
                    className={`px-3 py-1.5 rounded-md text-[10px] md:text-[11px] uppercase tracking-[0.06em] font-medium transition-colors cursor-pointer ${
                      viewMode === 'web'
                        ? 'bg-white text-[#0A0A0A]'
                        : 'text-[#71717A] hover:text-[#D4D4D8]'
                    }`}
                  >
                    Format Web
                  </button>
                </div>

                <a
                  href={PERSONAL_INFO.cvUrl}
                  download={PERSONAL_INFO.cvFilename}
                  onClick={(e) => {
                    e.preventDefault();
                    downloadCvFile();
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] font-medium text-[10px] md:text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
                  title="Unduh CV Resmi Miftah Fauzi Saputra (PDF)"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh PDF</span>
                </a>

                {viewMode === 'web' && (
                  <button
                    onClick={handlePrint}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-white font-medium text-[10px] md:text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
                    title="Cetak CV"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak</span>
                  </button>
                )}

                <button
                  onClick={onClose}
                  className="p-2 rounded-full text-[#A1A1AA] hover:text-white border border-transparent hover:border-white/[0.14] transition-colors cursor-pointer"
                  aria-label="Tutup modal CV"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {viewMode === 'pdf' ? (
              <div className="flex-1 min-h-[480px] max-h-[72vh] p-5 sm:p-6 bg-[#0A0A0A] flex flex-col overflow-y-auto gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] md:text-xs text-[#A1A1AA] pb-4 border-b border-white/[0.08]">
                  <span>
                    Berkas PDF Resmi: <strong className="text-white font-medium">{PERSONAL_INFO.cvFilename}</strong>
                  </span>
                  <div className="flex items-center gap-5">
                    <button
                      onClick={() => downloadCvFile()}
                      className="text-white hover:text-[#D4D4D8] inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh File Sekarang</span>
                    </button>
                    <a
                      href={PERSONAL_INFO.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A1A1AA] hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Buka di tab baru</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex justify-center items-start">
                  <img
                    src={PERSONAL_INFO.cvPreviewImage}
                    alt="Dokumen Resmi Curriculum Vitae Miftah Fauzi Saputra"
                    className="w-full max-w-2xl h-auto rounded-xl border border-white/[0.08]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-10 overflow-y-auto space-y-9 bg-[#0A0A0A] text-[#D4D4D8]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-7 border-b border-white/[0.08]">
                  <div>
                    <h1 className="font-display text-2xl sm:text-3xl font-normal uppercase tracking-[0.05em] text-white">
                      {PERSONAL_INFO.name}.
                    </h1>
                    <p className="text-[10px] md:text-sm text-[#A1A1AA] mt-1 leading-relaxed">
                      {PERSONAL_INFO.title}
                    </p>
                    <p className="text-[10px] md:text-xs text-[#71717A] mt-3 leading-relaxed">
                      {PERSONAL_INFO.email} · {PERSONAL_INFO.phoneDisplay} · Garut &amp; Jakarta, Indonesia
                    </p>
                  </div>

                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={PERSONAL_INFO.name}
                    className="w-20 h-20 rounded-xl object-cover object-top grayscale border border-white/[0.1] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
                    Ringkasan Profil
                  </h2>
                  <p className="text-[10px] md:text-sm text-[#D4D4D8] leading-relaxed md:leading-[1.7] max-w-[65ch]">
                    {PERSONAL_INFO.bioFull}
                  </p>
                </div>

                <div className="space-y-5">
                  <h2 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A] pb-2 border-b border-white/[0.08]">
                    Pengalaman Kerja
                  </h2>
                  <div className="divide-y divide-white/[0.06]">
                    {EXPERIENCES.map((exp, idx) => (
                      <div key={idx} className="py-4 first:pt-0 space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold text-white">
                            {exp.role} — <span className="text-[#A1A1AA] font-normal">{exp.company}</span>
                          </h3>
                          <span className="text-[10px] md:text-xs font-mono text-[#71717A] tabular-nums">{exp.period}</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-[#71717A]">{exp.location} · {exp.type}</p>
                        <ul className="pt-2 space-y-1.5 md:space-y-1">
                          {exp.highlights.map((h, i) => (
                            <li
                              key={i}
                              className="text-[10px] md:text-xs text-[#D4D4D8] leading-relaxed pl-3.5 relative before:content-[''] before:absolute before:left-0 before:top-[0.45rem] md:before:top-[0.55rem] before:w-1.5 before:h-[1px] before:bg-white/30"
                            >
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A] pb-2 border-b border-white/[0.08]">
                    Pendidikan
                  </h2>
                  <div className="space-y-4">
                    {EDUCATION_LIST.map((edu, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold text-white">
                            {edu.school} — <span className="text-[#A1A1AA] font-normal">{edu.degree} ({edu.major})</span>
                          </h3>
                          <span className="text-[10px] md:text-xs font-mono text-[#71717A] tabular-nums">{edu.period}</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-[#71717A]">{edu.location}</p>
                        <p className="text-[10px] md:text-xs text-[#D4D4D8] leading-relaxed">{edu.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A] pb-2 border-b border-white/[0.08]">
                    Keahlian &amp; Software
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {SKILLS_CATEGORIES.map((cat, idx) => (
                      <div key={idx} className="space-y-1">
                        <h4 className="text-xs font-medium text-white">{cat.category}</h4>
                        <p className="text-[10px] md:text-xs text-[#A1A1AA] leading-relaxed">{cat.items.join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A] pb-2 border-b border-white/[0.08]">
                    Sertifikasi
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] md:text-xs leading-relaxed">
                    {CERTIFICATES.slice(0, 6).map((c, i) => (
                      <div key={i} className="space-y-0.5">
                        <p className="text-white font-medium">{c.title}</p>
                        <p className="text-[#71717A]">{c.issuer} · {c.year}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="px-6 py-4 border-t border-white/[0.08] bg-[#121212] flex flex-wrap items-center justify-between gap-3">
              <p className="text-[10px] md:text-xs text-[#71717A]">
                Dokumen resmi Portofolio Miftah Fauzi Saputra (CV 2026)
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.cvUrl}
                  download={PERSONAL_INFO.cvFilename}
                  onClick={(e) => {
                    e.preventDefault();
                    downloadCvFile();
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] font-medium text-[10px] md:text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh File PDF</span>
                </a>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-[10px] md:text-[11px] uppercase tracking-[0.08em] font-medium text-white transition-colors cursor-pointer"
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
