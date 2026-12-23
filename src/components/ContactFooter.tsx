import type { Lang } from '../data/catalog';
import { CONTACT } from '../data/config';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactFooterProps {
  lang: Lang;
  headerHeight: number;
}

export function ContactFooter({ lang, headerHeight }: ContactFooterProps) {
  return (
    <footer
      id="contact-footer"
      className="bg-gradient-to-br from-[#B91C1C] via-[#DC2626] to-[#991B1B] text-white pt-14 pb-10 border-t-4 border-[#991B1B] font-tamil"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-6 pb-10 border-b border-white/25">
          <div className="w-full bg-white rounded-2xl px-6 py-4 shadow-md border-2 border-[#B91C1C] flex items-center justify-center text-center">
            <p className="font-outfit text-title-md sm:text-title-lg lg:text-[1.35rem] xl:text-[1.45rem] font-black tracking-[0.02em] leading-snug text-primary uppercase">
              {lang === 'ta' ? (
                <>
                  <span className="text-[#B91C1C]">M. சந்திரன்</span>, B.C.A., D.C.T., - நிதி திட்டமிடுபவர் -{' '}
                  <span className="text-[#B91C1C]">LIC OF INDIA</span>, CBO2, மதுரை - 625 001.
                </>
              ) : (
                <>
                  <span className="text-[#B91C1C]">M. CHANDRAN</span>, B.C.A., D.C.T., - FINANCIAL PLANNER -{' '}
                  <span className="text-[#B91C1C]">LIC OF INDIA</span>, CBO2, MADURAI - 625 001.
                </>
              )}
            </p>
          </div>

          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            <div className="flex flex-col items-center justify-center text-center gap-3.5 bg-white rounded-2xl p-6 shadow-md border-2 border-[#B91C1C]">
              <h2 className="w-full font-outfit text-headline-sm sm:text-headline-md lg:text-[2.15rem] xl:text-[2.4rem] font-black uppercase tracking-[0.04em] leading-none text-primary">
                <strong>
                  {lang === 'ta' ? (
                    <>
                      அபி ஃபின்டெக் <span className="text-[#B91C1C]">சொல்யூஷன்ஸ்</span>
                    </>
                  ) : (
                    <>
                      ABHI FINTECH <span className="text-[#B91C1C]">SOLUTIONS</span>
                    </>
                  )}
                </strong>
              </h2>
              <p className="inline-flex items-start justify-center gap-2 font-tamil text-title-md sm:text-title-lg font-extrabold text-primary leading-relaxed">
                <span className="material-symbols-outlined text-[#B91C1C] text-title-lg shrink-0 mt-1" aria-hidden="true">
                  location_on
                </span>
                <span>
                  {lang === 'ta'
                    ? 'வீட்டு முகவரி: 103, ஜீவா தெரு கடைசி, போடி ரயில்வே லைன், பசும்பொன் நகர், மதுரை-03'
                    : 'Home Address: 103, Jeeva Street Last, Bodi Railway Line, Pasumpon Nagar, Madurai-03'}
                </span>
              </p>
              <a
                href={`mailto:${CONTACT.abhiEmail}`}
                className="inline-flex items-center justify-center gap-2 font-outfit text-body-md sm:text-title-lg font-extrabold text-primary hover:text-[#B91C1C] transition-colors min-w-0 break-all"
              >
                <span className="material-symbols-outlined text-[#B91C1C] text-title-lg shrink-0" aria-hidden="true">
                  mail
                </span>
                <span>Email: {CONTACT.abhiEmail}</span>
              </a>
            </div>

            <div className="flex flex-col items-center justify-center text-center gap-3.5 bg-white rounded-2xl p-6 shadow-md border-2 border-[#B91C1C]">
              <h2 className="w-full font-outfit text-headline-sm sm:text-headline-md lg:text-[2.15rem] xl:text-[2.4rem] font-black uppercase tracking-[0.04em] leading-none text-primary">
                <strong>
                  {lang === 'ta' ? (
                    <>
                      அருண் லேப்டெக் <span className="text-[#B91C1C]">சொல்யூஷன்ஸ்</span>
                    </>
                  ) : (
                    <>
                      ARUN LAPTECH <span className="text-[#B91C1C]">SOLUTIONS</span>
                    </>
                  )}
                </strong>
              </h2>
              <p className="inline-flex items-start justify-center gap-2 font-tamil text-title-md sm:text-title-lg font-extrabold text-primary leading-relaxed">
                <span className="material-symbols-outlined text-[#B91C1C] text-title-lg shrink-0 mt-1" aria-hidden="true">
                  location_on
                </span>
                <span>
                  {lang === 'ta'
                    ? 'அலுவலகம்: PNR காம்ப்ளக்ஸ், EMS நகர், பொன்மேனி, பைபாஸ் ரோடு, மதுரை-16'
                    : 'Office Address: PNR Complex, EMS Nagar, Ponmeni, Bypass Road, Madurai-16'}
                </span>
              </p>
              <a
                href={`mailto:${CONTACT.laptechEmail}`}
                className="inline-flex items-center justify-center gap-2 font-outfit text-body-md sm:text-title-lg font-extrabold text-primary hover:text-[#B91C1C] transition-colors min-w-0 break-all"
              >
                <span className="material-symbols-outlined text-[#B91C1C] text-title-lg shrink-0" aria-hidden="true">
                  mail
                </span>
                <span>Email: {CONTACT.laptechEmail}</span>
              </a>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch pt-2">
            <a
              href={CONTACT.phoneHref}
              className="w-full inline-flex items-center justify-center gap-3 sm:gap-4 px-5 py-4 sm:py-5 rounded-2xl bg-white text-primary border-2 border-[#B91C1C] shadow-md font-outfit text-[clamp(1.75rem,4.6vw,3.75rem)] font-black tracking-[0.03em] leading-none tabular-nums whitespace-nowrap hover:bg-secondary hover:text-on-secondary transition-colors"
            >
              <svg
                className="w-[0.95em] h-[0.95em] shrink-0 text-primary"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="11" fill="currentColor" />
                <path
                  d="M16.95 14.79l-2.18-.94a.95.95 0 00-1.08.27l-.96 1.17a.47.47 0 01-.58.12 8.76 8.76 0 01-3.57-3.57.47.47 0 01.12-.58l1.17-.96a.95.95 0 00.27-1.08l-.94-2.18a.96.96 0 00-1.09-.56l-1.9.44a.95.95 0 00-.74.93c0 5.42 4.39 9.81 9.81 9.81a.95.95 0 00.93-.74l.44-1.9a.96.96 0 00-.56-1.09z"
                  fill="#FFFFFF"
                />
              </svg>
              <span>
                <strong>{CONTACT.phoneDisplay}</strong>
              </span>
            </a>

            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 sm:gap-4 px-5 py-4 sm:py-5 rounded-2xl bg-white text-[#065F46] border-2 border-[#B91C1C] shadow-md font-outfit text-[clamp(1.75rem,4.6vw,3.75rem)] font-black tracking-[0.03em] leading-none tabular-nums whitespace-nowrap hover:bg-emerald hover:text-on-emerald transition-colors"
            >
              <WhatsAppIcon className="w-[0.95em] h-[0.95em] shrink-0 fill-current text-[#059669]" />
              <span>
                <strong>{CONTACT.whatsappDisplay}</strong>
              </span>
            </a>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-title-md font-semibold text-white/95">
          <p className="text-white font-extrabold">
            <strong>
              {lang === 'ta'
                ? '© 2026 அபி ஃபின்டெக் சொல்யூஷன்ஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
                : '© 2026 ABHI FINTECH SOLUTIONS. All Rights Reserved.'}
            </strong>
          </p>
          <p className="text-white font-extrabold">
            <strong>
              {lang === 'ta'
                ? 'உருவாக்கம், வடிவமைப்பு & மேம்பாடு: C. அருண் பிரஸாத் B.Sc., (DS), Master Fullstack'
                : 'Designed & Developed by: C. Arunprasath B.Sc., (DS), Master Fullstack'}
            </strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
