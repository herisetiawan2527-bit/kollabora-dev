import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { PACKAGES, WHATSAPP_URL } from '../data/kollaboraData';
import FormattedText from './FormattedText';

export default function PricingSection() {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]" id="paket">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[720px] mb-12">
          <span className="inline-block text-xs font-bold tracking-wide text-[#2563EB] mb-2.5">
            Skema Kerja Sama &amp; Implementasi
          </span>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-[#0A1628] leading-[1.2] mb-3.5">
            Pilih cakupan sistem sesuai kebutuhan klinik atau instansi Anda
          </h2>
          <p className="text-[1rem] text-[#334155] leading-[1.7]">
            Setiap paket dirancang untuk kemudahan penerapan RME multi-poli, tata kelola gudang dan kasir anti bocor, hingga{' '}
            <em className="italic">accounting</em> terintegrasi dengan pendampingan langsung tim teknis kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-150 ${
                pkg.featured
                  ? 'bg-gradient-to-br from-[#0A1628] via-[#0F2140] to-[#162E57] text-white border border-[#2563EB]/60 shadow-[0_22px_45px_-16px_rgba(10,22,40,0.45)]'
                  : 'bg-[#F8FAFC] text-[#0A1628] border border-[#E2E8F0] hover:border-[#93C5FD]'
              }`}
            >
              {pkg.ribbon && (
                <span className="inline-block self-start font-display text-[0.72rem] font-extrabold uppercase tracking-wider px-3 py-1 rounded-md bg-gradient-to-r from-[#A3E635] to-[#84CC16] text-[#0A1628] mb-4">
                  {pkg.ribbon}
                </span>
              )}

              <div>
                <div
                  className={`font-display text-[0.78rem] font-bold uppercase tracking-wide mb-1.5 ${
                    pkg.featured ? 'text-[#A3E635]' : 'text-[#2563EB]'
                  }`}
                >
                  {pkg.scopeBadge}
                </div>
                <h3
                  className={`text-[1.25rem] font-extrabold mb-2 leading-snug ${
                    pkg.featured ? 'text-white' : 'text-[#0A1628]'
                  }`}
                >
                  <FormattedText text={pkg.name} />
                </h3>
                <p
                  className={`text-[0.87rem] leading-relaxed mb-4 ${
                    pkg.featured ? 'text-[#CBD5E1]' : 'text-[#475569]'
                  }`}
                >
                  <FormattedText text={pkg.subtitle} />
                </p>

                <div
                  className={`text-[0.8rem] font-semibold px-3 py-2 rounded-lg mb-5 ${
                    pkg.featured
                      ? 'bg-white/10 text-[#F1F5F9] border border-white/12'
                      : 'bg-white text-[#1E293B] border border-[#E2E8F0]'
                  }`}
                >
                  <FormattedText text={pkg.term} />
                </div>

                <ul className="space-y-2.5 mb-7">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-[0.85rem] leading-relaxed ${
                        pkg.featured ? 'text-[#E2E8F0]' : 'text-[#334155]'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-1 ${
                          pkg.featured ? 'text-[#A3E635]' : 'text-[#2563EB]'
                        }`}
                      />
                      <span>
                        <FormattedText text={feat} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 font-display font-extrabold text-[0.9rem] px-5 py-3 rounded-xl transition-all duration-150 hover:-translate-y-0.5 ${
                  pkg.featured
                    ? 'bg-gradient-to-r from-[#A3E635] to-[#84CC16] hover:from-[#BEF264] hover:to-[#A3E635] text-[#0A1628] shadow-[0_8px_22px_-6px_rgba(163,230,53,0.45)]'
                    : 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.35)]'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                {pkg.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
