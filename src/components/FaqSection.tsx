import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/kollaboraData';
import FormattedText from './FormattedText';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0]?.id ?? '');

  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]" id="faq">
      <div className="max-w-[920px] mx-auto px-6">
        <div className="text-center max-w-[660px] mx-auto mb-11">
          <span className="inline-block text-xs font-bold tracking-wide text-[#2563EB] mb-2.5">
            Pertanyaan Umum
          </span>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-[#0A1628] leading-[1.2] mb-3">
            Hal yang sering ditanyakan sebelum memulai proyek
          </h2>
          <p className="text-[0.98rem] text-[#475569] leading-[1.7]">
            Informasi lengkap seputar layanan multi-poli RME Kolla Medica, pengaturan{' '}
            <em className="italic">role</em> pengguna, pilihan <em className="italic">server</em> klien maupun{' '}
            <em className="italic">server cloud</em> kami, kasir anti bocor, hingga standar akuntansi ISAK 35 dan PSAK.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-150 ${
                  isOpen
                    ? 'bg-white border-[#2563EB]/60 shadow-[0_12px_28px_-14px_rgba(37,99,235,0.22)]'
                    : 'bg-white border-[#E2E8F0] hover:border-[#93C5FD]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md text-[0.72rem] font-display font-bold shrink-0 tabular-nums ${
                        isOpen
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-bold text-[1rem] text-[#0A1628] leading-snug">
                      <FormattedText text={item.question} />
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-[0.92rem] text-[#334155] leading-relaxed border-t border-[#F1F5F9]">
                    <p className="pt-3.5">
                      <FormattedText text={item.answer} />
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
