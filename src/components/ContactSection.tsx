import { useState } from 'react';
import { Send, Check, Copy, ArrowUpRight, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal, MaskedHeading, Magnetic } from './Reveal';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: 'Meta & TikTok Ads',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) return;
    setIsSubmitted(true);
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section
      id="kontak"
      className="py-16 md:py-32 bg-[#0A0A0A]/75 text-white border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading + Stacked Contact Cards */}
          <div className="lg:col-span-5 space-y-5 md:space-y-6">
            <div>
              <MaskedHeading>
                <h2 className="font-display font-normal uppercase text-[22px] md:text-[clamp(1.85rem,3.4vw,2.85rem)] tracking-[0.04em] md:tracking-[0.06em] leading-[1.18] md:leading-[1.15] text-white">
                  Hubungi Saya
                </h2>
              </MaskedHeading>
              <Reveal delay={0.08}>
                <p className="text-[10px] md:text-sm text-[#A1A1AA] mt-3 md:mt-4 leading-relaxed max-w-sm">
                  Terbuka untuk diskusi profesional, peluang karier, atau bertukar pikiran seputar digital marketing dan produksi kreatif.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="space-y-3 md:space-y-4">
              {/* WhatsApp Card */}
              <div className="mono-card p-4 md:p-6 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-display text-[10px] md:text-[11px] font-medium uppercase tracking-[0.12em] text-[#A1A1AA]">
                    WhatsApp · Respon Cepat
                  </p>
                  <div className="w-9 h-9 rounded-full border border-white/[0.12] bg-white/[0.03] flex items-center justify-center text-white shrink-0">
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </div>
                <p className="text-[10px] md:text-sm text-[#A1A1AA] leading-relaxed">
                  Silakan hubungi saya melalui WhatsApp untuk berdiskusi mengenai pengalaman, portofolio, atau peluang kerja sama profesional.
                </p>
                <Magnetic strength={0.18} className="w-full">
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 w-full bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] text-[10px] md:text-[11px] font-medium uppercase tracking-[0.08em] py-3 rounded-lg transition-colors duration-200 mt-1"
                  >
                    <span>Buka WhatsApp ({PERSONAL_INFO.phoneDisplay})</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>
              </div>

              {/* Email Card */}
              <div className="mono-card p-4 md:p-5 flex items-start justify-between gap-3 md:gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-full border border-white/[0.12] bg-white/[0.03] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-display text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                      Email Resmi
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block text-[10px] md:text-sm font-medium text-white hover:text-[#D4D4D8] transition-colors break-all leading-relaxed"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    <p className="text-[10px] md:text-xs text-[#71717A] leading-relaxed">
                      Terbuka untuk diskusi &amp; peluang karier
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  className="p-2 text-[#71717A] hover:text-white border border-white/[0.08] hover:border-white/25 rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  title="Salin Email"
                  aria-label="Salin alamat email"
                >
                  {copiedType === 'email' ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="mono-card p-4 md:p-5 flex items-start justify-between gap-3 md:gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-white/[0.12] bg-white/[0.03] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-display text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                      Telepon / Kontak
                    </p>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="block text-[10px] md:text-sm font-medium text-white hover:text-[#D4D4D8] transition-colors font-mono tabular-nums leading-relaxed"
                    >
                      {PERSONAL_INFO.phoneDisplay}
                    </a>
                    <p className="text-[10px] md:text-xs text-[#71717A] leading-relaxed">
                      Senin - Sabtu (08:00 - 18:00 WIB)
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  className="p-2 text-[#71717A] hover:text-white border border-white/[0.08] hover:border-white/25 rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  title="Salin Nomor"
                  aria-label="Salin nomor telepon"
                >
                  {copiedType === 'phone' ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Address Card */}
              <div className="mono-card p-4 md:p-5 flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-full border border-white/[0.12] bg-white/[0.03] flex items-center justify-center text-white shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="space-y-1">
                  <p className="font-display text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                    Alamat Domisili
                  </p>
                  <p className="text-[10px] md:text-sm text-[#D4D4D8] leading-relaxed">
                    {PERSONAL_INFO.address}
                  </p>
                  <p className="text-[10px] md:text-xs text-[#71717A] leading-relaxed">
                    Jawa Barat, Indonesia · Fleksibel Remote &amp; On-Site Jabodetabek / Priangan Timur
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Monochrome Dark Form Card */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="mono-card p-5 md:p-10 space-y-5 md:space-y-8">
              <div>
                <h3 className="font-display font-normal uppercase text-[15px] md:text-2xl tracking-[0.04em] md:tracking-[0.05em] text-white">
                  Kirim Pesan Langsung
                </h3>
                <p className="text-[10px] md:text-sm text-[#A1A1AA] mt-2 leading-relaxed max-w-lg">
                  Gunakan formulir di bawah ini untuk mengirim pesan atau berdiskusi mengenai peluang kerja dan portofolio saya.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-10 border-t border-white/[0.08] space-y-5">
                  <div className="inline-flex items-center gap-2 text-white text-[10px] md:text-xs font-medium uppercase tracking-[0.12em]">
                    <Check className="w-4 h-4" />
                    <span>Pesan Tercatat</span>
                  </div>
                  <h4 className="font-display font-normal uppercase text-xl tracking-[0.04em] text-white">
                    Terima Kasih atas Pesan Anda
                  </h4>
                  <p className="text-[10px] md:text-sm text-[#A1A1AA] max-w-md leading-relaxed">
                    Pesan Anda dari <span className="text-white font-medium">{formData.firstName}</span> telah tercatat. Miftah Fauzi Saputra akan segera menghubungi Anda kembali via email atau WhatsApp.
                  </p>
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={`https://wa.me/6285523831120?text=Halo%20Miftah,%20saya%20${encodeURIComponent(formData.firstName)}.%20Saya%20ingin%20berdiskusi%20mengenai%20topik%20${encodeURIComponent(formData.service)}:%20${encodeURIComponent(formData.message)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] font-medium text-[10px] md:text-[11px] uppercase tracking-[0.08em] px-5 py-3 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Lanjutkan ke WhatsApp</span>
                    </a>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          service: 'Meta & TikTok Ads',
                          message: '',
                        });
                      }}
                      className="px-5 py-3 border border-white/20 hover:bg-white hover:text-[#0A0A0A] text-[10px] md:text-[11px] font-medium uppercase tracking-[0.08em] text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 border-t border-white/[0.08] pt-5 md:pt-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label htmlFor="contact-first-name" className="block text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA] mb-2">
                        Nama Depan *
                      </label>
                      <input
                        id="contact-first-name"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        placeholder="Miftah"
                        className="w-full px-4 py-3 rounded-lg bg-[#0A0A0A] border border-white/[0.1] text-white placeholder-[#52525B] placeholder:text-[10px] md:placeholder:text-sm focus:outline-none focus:border-white/40 text-[10px] md:text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-last-name" className="block text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA] mb-2">
                        Nama Belakang
                      </label>
                      <input
                        id="contact-last-name"
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        placeholder="Saputra"
                        className="w-full px-4 py-3 rounded-lg bg-[#0A0A0A] border border-white/[0.1] text-white placeholder-[#52525B] placeholder:text-[10px] md:placeholder:text-sm focus:outline-none focus:border-white/40 text-[10px] md:text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label htmlFor="contact-email" className="block text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA] mb-2">
                        Alamat Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nama@perusahaan.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#0A0A0A] border border-white/[0.1] text-white placeholder-[#52525B] placeholder:text-[10px] md:placeholder:text-sm focus:outline-none focus:border-white/40 text-[10px] md:text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-service" className="block text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA] mb-2">
                        Topik Diskusi
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-[#0A0A0A] border border-white/[0.1] text-white focus:outline-none focus:border-white/40 text-[10px] md:text-sm transition-colors"
                      >
                        <option value="Meta & TikTok Ads">Meta Ads &amp; TikTok Ads</option>
                        <option value="Pemasaran Industri Interior">Pemasaran Industri Interior</option>
                        <option value="Media Sosial Organik & Konten">Media Sosial Organik &amp; Konten</option>
                        <option value="Produksi Film & Videografi">Produksi Film &amp; Videografi</option>
                        <option value="Peluang Karier / Diskusi Umum">Peluang Karier / Diskusi Umum</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA] mb-2">
                      Pesan *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tulis pesan, pertanyaan, atau topik yang ingin Anda diskusikan..."
                      className="w-full px-4 py-3 rounded-lg bg-[#0A0A0A] border border-white/[0.1] text-white placeholder-[#52525B] placeholder:text-[10px] md:placeholder:text-sm focus:outline-none focus:border-white/40 text-[10px] md:text-sm resize-none transition-colors leading-relaxed"
                    />
                  </div>

                  <div className="pt-1">
                    <Magnetic strength={0.2} className="w-full sm:w-auto">
                      <button
                        type="submit"
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#E4E4E7] text-[#0A0A0A] font-medium text-[10px] md:text-xs uppercase tracking-[0.08em] px-8 py-3.5 rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span>Kirim Pesan</span>
                      </button>
                    </Magnetic>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
