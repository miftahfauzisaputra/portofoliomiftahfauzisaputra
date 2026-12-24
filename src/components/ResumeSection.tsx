import { useRef, useState, ReactNode } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Download, FileText, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';
import { EXPERIENCES, EDUCATION_LIST, PERSONAL_INFO } from '../data/portfolioData';
import { downloadCvFile } from '../utils/downloadCv';
import { Reveal, StaggerList, StaggerItem, MaskedHeading, Magnetic, EASE_EDITORIAL } from './Reveal';

interface ResumeSectionProps {
  onOpenCvModal: () => void;
}

const LANGUAGES = [
  { name: 'Bahasa Indonesia', level: 'Native / Penutur Asli', width: '100%', primary: true },
  { name: 'Bahasa Sunda', level: 'Native Kedaerahan', width: '100%', primary: false },
  { name: 'Bahasa Inggris (Digital & Marketing Terms)', level: 'Teknis & Komunikasi Bisnis', width: '75%', primary: false },
];

function TimelineTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 75%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className="relative sm:pl-8">
      {/* Hairline base rail */}
      <div
        className="hidden sm:block absolute left-[5px] top-3 bottom-3 w-px bg-white/[0.08]"
        aria-hidden="true"
      />
      {/* Scroll-linked animated white progress fill */}
      <motion.div
        style={
          prefersReduced
            ? { scaleY: 1, transformOrigin: '50% 0%' }
            : { scaleY, transformOrigin: '50% 0%' }
        }
        className="hidden sm:block absolute left-[5px] top-3 bottom-3 w-px bg-gradient-to-b from-white/40 via-white/85 to-white"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

export default function ResumeSection({ onOpenCvModal }: ResumeSectionProps) {
  const prefersReduced = useReducedMotion();
  const [expandedExp, setExpandedExp] = useState<number | null>(null);

  return (
    <section
      id="resume"
      className="relative overflow-x-clip py-16 md:py-32 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0E0E0E]/75 to-[#0A0A0A]/80 text-white"
    >
      {/* Subtle 3D perspective wireframe grid horizon behind timeline (desktop/tablet) */}
      <div
        className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-[560px] overflow-hidden"
        aria-hidden="true"
      >
        <div className="perspective-grid-plane" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        {/* Asymmetric 2-Column Layout: Sticky Left Header, Stacked Horizontal Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-start">
          {/* Narrower Sticky Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-4 md:space-y-6">
            <MaskedHeading>
              <h2 className="font-display font-normal uppercase text-[22px] md:text-[clamp(1.85rem,3.4vw,2.85rem)] tracking-[0.04em] md:tracking-[0.06em] leading-[1.18] md:leading-[1.15] text-white">
                Pengalaman &amp; Pendidikan
              </h2>
            </MaskedHeading>
            <Reveal delay={0.08}>
              <p className="text-[10px] md:text-sm text-[#A1A1AA] leading-relaxed max-w-xs">
                Rekam jejak profesional di industri interior, periklanan digital, produksi kreatif, serta latar belakang pendidikan formal.
              </p>

              <div className="mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Magnetic strength={0.2} className="w-full sm:w-auto">
                  <a
                    href={PERSONAL_INFO.cvUrl}
                    download={PERSONAL_INFO.cvFilename}
                    onClick={(e) => {
                      e.preventDefault();
                      downloadCvFile();
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] font-medium text-[10px] md:text-xs uppercase tracking-[0.08em] px-5 py-3 md:py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh CV (PDF)</span>
                  </a>
                </Magnetic>
                <Magnetic strength={0.2} className="w-full sm:w-auto">
                  <button
                    onClick={onOpenCvModal}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-white font-medium text-[10px] md:text-xs uppercase tracking-[0.08em] px-4 py-3 md:py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Pratinjau CV</span>
                  </button>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Stacked Horizontal Dark Cards with Scroll-Linked Timeline Rail */}
          <div className="lg:col-span-8 space-y-8 md:space-y-12">
            {/* Work Experience */}
            <div className="space-y-5">
              <Reveal>
                <h3 className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#A1A1AA]">
                  Pengalaman Kerja
                </h3>
              </Reveal>

              <TimelineTrack>
                <StaggerList className="space-y-4">
                  {EXPERIENCES.map((exp, index) => (
                    <StaggerItem key={index} className="relative">
                      {/* Active timeline node dot */}
                      <motion.span
                        initial={prefersReduced ? undefined : { scale: 0.7, opacity: 0.3 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: false, amount: 0.45 }}
                        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                        className="hidden sm:block absolute -left-[31px] top-8 w-[11px] h-[11px] rounded-full bg-white border-2 border-[#0A0A0A] node-active-glow z-10"
                        aria-hidden="true"
                      />

                      <motion.div
                        initial={prefersReduced ? undefined : { opacity: 0.48 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false, amount: 0.35 }}
                        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                      >
                      <article className="mono-card group p-4 md:p-7 hover:-translate-y-0.5">
                        <div className="flex items-start justify-between gap-4 md:gap-5">
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] md:text-xs">
                              <span className="font-mono text-white tabular-nums">
                                {exp.period}
                              </span>
                              <span aria-hidden="true" className="text-white/25">·</span>
                              <span className="text-[#71717A]">{exp.type}</span>
                            </div>

                            <h4 className="font-display font-medium uppercase text-[15px] md:text-lg tracking-[0.03em] md:tracking-[0.04em] text-white leading-snug">
                              {exp.role}
                            </h4>

                            <p className="text-[10px] md:text-sm text-[#A1A1AA]">
                              <span className="text-[#E4E4E7] font-medium">{exp.company}</span>
                              <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                              <span>{exp.location}</span>
                            </p>
                          </div>

                          {/* Circular Monochrome Icon */}
                          <div className="w-9 h-9 md:w-11 md:h-11 rounded-full border border-white/[0.12] bg-white/[0.03] group-hover:border-white/30 group-hover:bg-white/[0.06] flex items-center justify-center text-[#D4D4D8] shrink-0 transition-all duration-300 group-hover:scale-105">
                            <Briefcase className="w-4 h-4" strokeWidth={1.5} />
                          </div>
                        </div>

                        {/* Mobile-only accordion trigger for compact experience cards */}
                        <button
                          type="button"
                          onClick={() => setExpandedExp(expandedExp === index ? null : index)}
                          aria-expanded={expandedExp === index}
                          className="md:hidden mt-3 pt-3 border-t border-white/[0.07] w-full flex items-center justify-between text-[10px] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                        >
                          <span>{expandedExp === index ? 'Tutup Detail' : 'Lihat Detail'}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              expandedExp === index ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <ul
                          className={`${
                            expandedExp === index ? 'block' : 'hidden'
                          } md:block mt-3 md:mt-5 pt-3 md:pt-5 border-t border-white/[0.07] space-y-2`}
                        >
                          {exp.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="text-[10px] md:text-sm text-[#A1A1AA] leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.48rem] md:before:top-[0.65rem] before:w-1.5 before:h-[1px] before:bg-white/30"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </article>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerList>
              </TimelineTrack>
            </div>

            {/* Education */}
            <div className="space-y-5">
              <Reveal>
                <h3 className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#A1A1AA]">
                  Pendidikan
                </h3>
              </Reveal>

              <TimelineTrack>
                <StaggerList className="space-y-4">
                  {EDUCATION_LIST.map((edu, index) => (
                    <StaggerItem key={index} className="relative">
                      <motion.span
                        initial={prefersReduced ? undefined : { scale: 0.7, opacity: 0.3 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: false, amount: 0.45 }}
                        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                        className="hidden sm:block absolute -left-[31px] top-8 w-[11px] h-[11px] rounded-full bg-white border-2 border-[#0A0A0A] node-active-glow z-10"
                        aria-hidden="true"
                      />

                      <motion.div
                        initial={prefersReduced ? undefined : { opacity: 0.48 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false, amount: 0.35 }}
                        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                      >
                      <article className="mono-card group p-4 md:p-7 hover:-translate-y-0.5">
                        <div className="flex items-start justify-between gap-4 md:gap-5">
                          <div className="space-y-1.5 min-w-0">
                            <p className="font-mono text-[10px] md:text-xs text-white tabular-nums">
                              {edu.period}
                            </p>
                            <h4 className="font-display font-medium uppercase text-[15px] md:text-lg tracking-[0.03em] md:tracking-[0.04em] text-white">
                              {edu.school}
                            </h4>
                            <p className="text-[10px] md:text-sm text-[#A1A1AA]">
                              <span className="text-[#E4E4E7] font-medium">
                                {edu.degree} · {edu.major}
                              </span>
                              <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                              <span>{edu.location}</span>
                            </p>
                          </div>

                          <div className="w-9 h-9 md:w-11 md:h-11 rounded-full border border-white/[0.12] bg-white/[0.03] group-hover:border-white/30 group-hover:bg-white/[0.06] flex items-center justify-center text-[#D4D4D8] shrink-0 transition-all duration-300 group-hover:scale-105">
                            <GraduationCap className="w-4 h-4" strokeWidth={1.5} />
                          </div>
                        </div>

                        <p className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-white/[0.07] text-[10px] md:text-sm text-[#A1A1AA] leading-relaxed line-clamp-2 md:line-clamp-none">
                          {edu.description}
                        </p>
                      </article>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerList>
              </TimelineTrack>
            </div>

            {/* Languages with animated fill bars */}
            <Reveal>
              <div className="mono-card p-4 md:p-7 space-y-5 md:space-y-6">
                <h3 className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#A1A1AA]">
                  Penguasaan Bahasa
                </h3>
                <div className="space-y-4">
                  {LANGUAGES.map((lang, idx) => (
                    <div key={lang.name} className="space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[10px] md:text-sm">
                        <span className="text-white font-medium">{lang.name}</span>
                        <span className="text-[10px] md:text-xs text-[#A1A1AA]">{lang.level}</span>
                      </div>
                      <div className="w-full h-[2px] rounded-full bg-white/[0.08] overflow-hidden">
                        <motion.div
                          initial={prefersReduced ? { width: lang.width } : { width: 0 }}
                          whileInView={{ width: lang.width }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.9, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                          className={`h-full rounded-full ${lang.primary ? 'bg-white' : 'bg-[#71717A]'}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
