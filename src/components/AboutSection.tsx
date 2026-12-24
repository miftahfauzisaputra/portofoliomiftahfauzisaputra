import { Download, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, SKILLS_CATEGORIES } from '../data/portfolioData';
import { downloadCvFile } from '../utils/downloadCv';
import {
  Reveal,
  StaggerList,
  StaggerItem,
  MaskedHeading,
  Magnetic,
  TiltCard3D,
  ScrollFlatten3D,
} from './Reveal';

const PILLARS = [
  {
    index: '01',
    title: 'Spesialis Industri Interior',
    description: 'Berpengalaman 3+ tahun menangani interior custom, furniture, & home living.',
  },
  {
    index: '02',
    title: 'Visual & Sinematografi',
    description: 'Fondasi kuat di videografi, pencahayaan komersial, dan Adobe Creative Suite.',
  },
  {
    index: '03',
    title: 'Pendidikan Terarah',
    description: 'D3 Digital Marketing (LP3I) & Multimedia Audio-Visual (SMKN 7 Garut).',
  },
  {
    index: '04',
    title: 'Sertifikasi BNSP & MarkPlus',
    description: 'Tersertifikasi resmi standar nasional BNSP, MarkPlus Institute, dan kejuaraan karya.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="py-16 md:py-32 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0E0E0E]/75 to-[#0A0A0A]/80 text-white"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 space-y-8 md:space-y-12">
        {/* Centered Futuristic ALL CAPS Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <MaskedHeading>
            <h2 className="font-display font-normal uppercase text-[22px] md:text-[clamp(1.85rem,3.6vw,3rem)] tracking-[0.04em] md:tracking-[0.06em] leading-[1.18] md:leading-[1.12] text-white">
              Tentang Saya
            </h2>
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="text-[10px] md:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Menjembatani visual sinematik dengan analisis data kampanye digital untuk menghasilkan komunikasi merek dan pertumbuhan yang terukur.
            </p>
          </Reveal>
        </div>

        {/* 3-Zone Split Card Showcase: Left Pillars / Center Monochrome Portrait / Right Narrative & Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
          {/* Left Column: Short Info & Pillars List */}
          <Reveal className="lg:col-span-4 mono-card p-4 md:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-[11px] md:text-xs font-medium uppercase tracking-[0.12em] text-[#A1A1AA] pb-4 border-b border-white/[0.08]">
                Filosofi &amp; Pendekatan Kerja
              </h3>

              <div className="divide-y divide-white/[0.07]">
                {PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-3 md:py-4 last:pb-0 space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[10px] md:text-[11px] text-[#71717A] tabular-nums">
                        {pillar.index}
                      </span>
                      <h4 className="text-[13px] md:text-sm font-medium text-white">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-[10px] md:text-xs text-[#A1A1AA] leading-relaxed pl-6">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 md:pt-5 md:mt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[10px] md:text-xs text-[#A1A1AA]">
              <span>Garut / Bandung, Jawa Barat</span>
              <span className="font-mono text-[10px] md:text-[11px] text-[#71717A] tabular-nums">LP3I Tasikmalaya</span>
            </div>
          </Reveal>

          {/* Center Column: High-Contrast Monochrome Portrait Card */}
          <Reveal delay={0.08} className="lg:col-span-4 flex flex-col">
            <TiltCard3D maxTilt={6}>
              <figure className="mono-card p-2.5 md:p-3 flex-1 h-full flex flex-col overflow-hidden group">
                <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 min-h-[280px] md:min-h-[340px] w-full rounded-xl overflow-hidden bg-[#0A0A0A]">
                  <img
                    src="/assets/aistudio/pas_foto_2e000cfb.jpeg"
                    alt="Foto Profil Miftah Fauzi Saputra (Miftah Fauzi) - Digital Marketing & Advertising Specialist"
                    className="w-full h-full object-cover object-[center_28%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <figcaption className="px-2 pt-4 pb-1 space-y-1 text-center">
                  <p className="font-display text-[10px] md:text-xs font-medium uppercase tracking-[0.06em] text-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-[10px] md:text-xs text-[#A1A1AA] leading-relaxed">
                    Digital Advertising &amp; Marketing Specialist · 3+ Thn Exp · Interior &amp; Retail
                  </p>
                </figcaption>
              </figure>
            </TiltCard3D>
          </Reveal>

          {/* Right Column: Narrative Block & Minimal Action Buttons */}
          <Reveal delay={0.14} className="lg:col-span-4 mono-card p-4 md:p-7 flex flex-col justify-between gap-5 md:gap-6">
            <div className="space-y-3 md:space-y-4">
              <h3 className="font-display font-normal uppercase text-[15px] md:text-xl tracking-[0.04em] md:tracking-[0.05em] leading-[1.3] text-white">
                Dedikasi pada Performa Iklan &amp; Pertumbuhan Bisnis
              </h3>

              <p className="text-[10px] md:text-sm text-[#A1A1AA] leading-relaxed md:leading-[1.7]">
                {PERSONAL_INFO.bioFull}
              </p>

              <div className="pt-3 md:pt-4 border-t border-white/[0.08] space-y-1">
                <p className="text-[10px] md:text-xs font-medium text-white">
                  Interiorlab — Digital Marketing
                </p>
                <p className="text-[10px] md:text-xs text-[#A1A1AA] leading-relaxed">
                  Strategi iklan berbayar, produksi kreatif &amp; optimasi konversi
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 md:pt-2">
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
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] text-[10px] md:text-[11px] font-medium uppercase tracking-[0.08em] px-4 py-3 md:py-2.5 rounded-lg transition-colors duration-200 cursor-pointer w-full sm:w-auto"
                  title="Unduh file CV Miftah Fauzi Saputra (PDF)"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh CV (PDF)</span>
                </a>
              </Magnetic>

              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-1.5 border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-white text-[10px] md:text-[11px] font-medium uppercase tracking-[0.08em] px-4 py-3 md:py-2.5 rounded-lg transition-colors duration-200 w-full sm:w-auto"
                >
                  <span>Hubungi Saya</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        {/* Sleek Monochrome Blockquote Card */}
        <ScrollFlatten3D>
          <blockquote className="mono-card p-5 md:p-12 text-center">
            <p className="font-display font-light text-[10px] md:text-[clamp(1.1rem,2.2vw,1.6rem)] leading-relaxed md:leading-[1.5] text-white tracking-[0.01em] max-w-3xl mx-auto">
              &ldquo;Iklan terbaik bukan hanya yang menarik mata, melainkan yang sanggup menggerakkan audiens untuk mengambil keputusan dan menghasilkan return on investment yang nyata.&rdquo;
            </p>
            <footer className="mt-4 md:mt-5 font-display text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Miftah Fauzi Saputra
            </footer>
          </blockquote>
        </ScrollFlatten3D>

        {/* Skills & Toolsets — Monochrome Dark Card Grid */}
        <div className="space-y-4 md:space-y-6 pt-2 md:pt-4">
          <MaskedHeading>
            <h3 className="font-display font-normal uppercase text-[16px] md:text-2xl tracking-[0.05em] md:tracking-[0.06em] text-white">
              Keahlian &amp; Penguasaan Alat
            </h3>
          </MaskedHeading>

          <StaggerList className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
            {SKILLS_CATEGORIES.map((cat, i) => (
              <StaggerItem key={i}>
                <div className="mono-card p-4 md:p-6 h-full space-y-2 md:space-y-3 hover:-translate-y-0.5">
                  <h4 className="font-display text-[11px] md:text-xs uppercase tracking-[0.1em] text-white font-medium">
                    {cat.category}
                  </h4>
                  <p className="text-[10px] md:text-xs text-[#A1A1AA] leading-relaxed">
                    {cat.items.join('  ·  ')}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </div>
    </section>
  );
}
