import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATES, Certificate } from '../data/portfolioData';
import { Reveal, StaggerList, StaggerItem, MaskedHeading, TiltCard3D } from './Reveal';

interface CertificatesSectionProps {
  onSelectCertificate: (cert: Certificate) => void;
}

export default function CertificatesSection({ onSelectCertificate }: CertificatesSectionProps) {
  return (
    <section
      id="sertifikat"
      className="py-16 md:py-32 bg-[#0A0A0A]/75 text-white border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        {/* ALL CAPS Wide-Tracked Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-14 gap-4 md:gap-6">
          <MaskedHeading>
            <h2 className="font-display font-normal uppercase text-[22px] md:text-[clamp(1.85rem,3.6vw,3rem)] tracking-[0.04em] md:tracking-[0.06em] leading-[1.18] md:leading-[1.12] text-white">
              Sertifikat &amp; Akreditasi
            </h2>
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="text-[10px] md:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Dokumentasi sertifikasi kompetensi resmi BNSP, MarkPlus Institute, penghargaan juara film pendek, kejuaraan fotografi, dan uji kompetensi multimedia.
            </p>
          </Reveal>
        </div>

        {/* Horizontal snap slider on mobile (<768px), 3-column grid on desktop */}
        <StaggerList
          stagger={0.06}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-5 px-5 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
        >
          {CERTIFICATES.map((cert) => (
            <StaggerItem key={cert.id} className="w-[80vw] shrink-0 snap-center md:w-auto md:shrink">
              <TiltCard3D maxTilt={8}>
              <article
                onClick={() => onSelectCertificate(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCertificate(cert);
                  }
                }}
                className="mono-card group cursor-pointer h-full p-3 md:p-4 flex flex-col hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <div className="relative aspect-[4/3] rounded-xl bg-[#0A0A0A] overflow-hidden mb-3.5 md:mb-5 border border-white/[0.06]">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="px-1 space-y-2.5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[10px] md:text-xs text-[#A1A1AA]">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="font-mono text-[#71717A] tabular-nums shrink-0">{cert.year}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display font-medium uppercase text-[15px] md:text-[15px] tracking-[0.03em] text-white line-clamp-2 leading-snug">
                      {cert.title}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#71717A] shrink-0 mt-0.5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      strokeWidth={1.5}
                    />
                  </div>

                  <p className="hidden md:block text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                    {cert.description}
                  </p>

                  {cert.credentialId && (
                    <p className="pt-3 mt-auto border-t border-white/[0.07] text-[10px] md:text-[11px] font-mono text-[#71717A] truncate tabular-nums">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </article>
              </TiltCard3D>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
