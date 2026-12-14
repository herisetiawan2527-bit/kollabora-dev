import { CAPABILITIES } from '../data/kollaboraData';
import FormattedText from './FormattedText';

export default function CapabilitiesSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[720px] mb-11">
          <span className="inline-block text-xs font-bold tracking-wide text-[#2563EB] mb-2.5">
            Fondasi Arsitektur &amp; Keamanan
          </span>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-[#0A1628] leading-[1.2] mb-3.5">
            Standar keandalan &amp; akuntansi terintegrasi dari hulu ke hilir
          </h2>
          <p className="text-[1rem] text-[#334155] leading-[1.7]">
            Dibangun untuk menjamin operasional klinis tetap berjalan mulus setiap hari, menjaga keamanan akses data sesuai peran pengguna, dan menyajikan laporan keuangan sesuai standar ISAK 35 maupun PSAK.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.num}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:border-[#2563EB]/60 hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.22)] transition-all duration-150"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] border border-[#BFDBFE] font-display text-[0.8rem] font-extrabold text-[#1D4ED8] tabular-nums mb-4">
                {cap.num}
              </span>
              <h3 className="text-[1.06rem] font-extrabold text-[#0A1628] mb-2 leading-snug">
                <FormattedText text={cap.title} />
              </h3>
              <p className="text-[0.87rem] text-[#475569] leading-relaxed">
                <FormattedText text={cap.description} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
