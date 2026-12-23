import { ASSETS } from '../data/assets';
import type { Lang } from '../data/catalog';
import { CONTACT, LIGHTBOX_INDEX } from '../data/config';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LapTechSectionProps {
  lang: Lang;
  headerHeight: number;
  onOpenLightbox: (index: number) => void;
}

export function LapTechSection({ lang, headerHeight, onOpenLightbox }: LapTechSectionProps) {
  return (
    <section
      id="arun-laptech"
      className="py-12 lg:py-16 bg-gradient-to-br from-[#06B6D4]/15 via-[#22D3EE]/20 to-[#0891B2]/15 backdrop-blur-sm border-t-4 border-[#06B6D4]/50"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-container border-2 border-azure/40 rounded-xl overflow-hidden shadow-md flex flex-col">
          <div className="px-6 sm:px-8 py-5 bg-primary text-on-primary border-b border-secondary/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <SafeImage
                src={ASSETS.laptechLogo}
                alt="அருண் லேப்டெக் சொல்யூஷன்ஸ் லோகோ"
                className="w-20 h-20 rounded-full object-cover border-2 border-secondary shadow-sm shrink-0"
              />
              <div className="flex flex-col gap-1">
                <h2 className="font-tamil text-headline-md sm:text-headline-lg font-black text-on-primary leading-tight">
                  <strong>
                    {lang === 'ta' ? 'அருண் லேப்டெக் சொல்யூஷன்ஸ்' : 'ARUN LAPTECH SOLUTIONS'}
                  </strong>
                </h2>
                <span className="font-tamil text-title-md font-extrabold text-secondary tracking-wide">
                  {lang === 'ta'
                    ? 'அக்கறை • பழுதுபார்ப்பு • விரைவான சேவை'
                    : 'CARE • REPAIR • FAST SERVICE'}
                </span>
              </div>
            </div>
            <span className="px-5 py-2 rounded-full bg-secondary text-on-secondary font-tamil text-title-md font-extrabold tracking-wide shadow-sm">
              {lang === 'ta' ? 'பொன்மேனி, மதுரை - 16' : 'Ponmeni, Madurai - 16'}
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-gradient-to-b from-surface-container to-azure-tint/30">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <button
                type="button"
                onClick={() => onOpenLightbox(LIGHTBOX_INDEX['laptech-service'])}
                aria-label="Enlarge Arun LapTech Solutions service photo"
                className="flex-1 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm cursor-zoom-in block w-full text-left"
              >
                <SafeImage
                  src={ASSETS.laptechService}
                  alt="அருண் லேப்டெக் சொல்யூஷன்ஸ் — கணினி, மடிக்கணினி பழுதுபார்ப்பு மற்றும் நெட்வொர்க்கிங் சேவை"
                  className="w-full h-full min-h-[260px] object-cover block"
                />
              </button>

              <blockquote className="flex items-center justify-center py-5 px-6 rounded-xl bg-gradient-to-r from-azure-tint via-indigo-tint to-gold-tint border-2 border-azure/40 shadow-sm text-center">
                <p className="font-tamil text-title-lg sm:text-headline-sm font-black text-primary leading-snug text-balance">
                  <strong>
                    {lang === 'ta'
                      ? '“உங்கள் அனைத்து கணினி தேவைகளையும் நாங்கள் நிறைவேற்றுகிறோம்.”'
                      : '“We fulfill all your computer & laptop needs.”'}
                  </strong>
                </p>
              </blockquote>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
                <div className="min-w-0 h-full min-h-[175px] p-4 sm:p-5 xl:p-7 rounded-xl bg-azure-tint border-2 border-azure/40 shadow-sm flex flex-col items-center justify-center gap-3">
                  <span className="w-16 h-16 rounded-xl bg-azure text-on-azure flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      desktop_windows
                    </span>
                  </span>
                  <span className="font-tamil text-title-md xl:text-title-lg font-extrabold text-on-azure-tint leading-snug">
                    {lang === 'ta' ? 'கணினிகள்' : 'Desktops'}
                  </span>
                  <span className="font-tamil text-title-sm xl:text-title-md font-bold text-on-azure-tint/90 leading-snug">
                    {lang === 'ta' ? 'விற்பனை & சேவை' : 'Sales & Service'}
                  </span>
                </div>

                <div className="min-w-0 h-full min-h-[175px] p-4 sm:p-5 xl:p-7 rounded-xl bg-indigo-tint border-2 border-indigo/40 shadow-sm flex flex-col items-center justify-center gap-3">
                  <span className="w-16 h-16 rounded-xl bg-indigo text-on-indigo flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      laptop_mac
                    </span>
                  </span>
                  <span className="font-tamil text-title-md xl:text-title-lg font-extrabold text-on-indigo-tint leading-snug">
                    {lang === 'ta' ? 'மடிக்கணினிகள்' : 'Laptops'}
                  </span>
                  <span className="font-tamil text-title-sm xl:text-title-md font-bold text-on-indigo-tint/90 leading-snug">
                    {lang === 'ta' ? 'சிப்-லெவல் சேவை' : 'Chip-Level Service'}
                  </span>
                </div>

                <div className="min-w-0 h-full min-h-[175px] p-4 sm:p-5 xl:p-7 rounded-xl bg-emerald-tint border-2 border-emerald/40 shadow-sm flex flex-col items-center justify-center gap-3">
                  <span className="w-16 h-16 rounded-xl bg-emerald text-on-emerald flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      router
                    </span>
                  </span>
                  <span className="font-tamil text-title-md xl:text-title-lg font-extrabold text-on-emerald-tint leading-snug">
                    {lang === 'ta' ? 'நெட்வொர்க்கிங்' : 'Networking'}
                  </span>
                  <span className="font-tamil text-title-sm xl:text-title-md font-bold text-on-emerald-tint/90 leading-snug">
                    {lang === 'ta' ? 'வைஃபை & ஆபீஸ் LAN' : 'Wi-Fi & Office LAN'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <span className="min-h-[64px] px-4 py-4 rounded-xl bg-coral-tint text-on-coral-tint border border-coral/30 font-tamil text-title-md font-extrabold flex items-center justify-center leading-snug">
                  {lang === 'ta' ? 'பழுதுபார்ப்பு & சேவை' : 'Repair & Service'}
                </span>
                <span className="min-h-[64px] px-4 py-4 rounded-xl bg-azure-tint text-on-azure-tint border border-azure/30 font-tamil text-title-md font-extrabold flex items-center justify-center leading-snug">
                  {lang === 'ta' ? 'SSD & RAM மேம்பாடு' : 'SSD & RAM Upgrade'}
                </span>
                <span className="min-h-[64px] px-4 py-4 rounded-xl bg-emerald-tint text-on-emerald-tint border border-emerald/30 font-tamil text-title-md font-extrabold flex items-center justify-center leading-snug">
                  {lang === 'ta' ? 'தரவு பாதுகாப்பு' : 'Data Recovery'}
                </span>
                <span className="min-h-[64px] px-4 py-4 rounded-xl bg-gold-tint text-on-gold-tint border border-accent/40 font-tamil text-title-md font-extrabold flex items-center justify-center leading-snug">
                  {lang === 'ta' ? 'LAN & WAN சேவை' : 'LAN & WAN Setup'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
                <a
                  href={CONTACT.phoneHref}
                  className="w-full min-h-[64px] inline-flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-azure text-on-azure font-tamil font-extrabold tabular-nums hover:bg-primary transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-[2rem] shrink-0" aria-hidden="true">
                    call
                  </span>
                  <span className="flex flex-col items-start leading-tight text-left">
                    <span className="text-label-md font-bold opacity-95">
                      {lang === 'ta' ? 'அழைக்கவும்:' : 'Call:'}
                    </span>
                    <span className="text-headline-sm xl:text-[1.65rem] font-black tracking-tight whitespace-nowrap">
                      {CONTACT.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[64px] inline-flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-emerald text-on-emerald font-tamil font-extrabold tabular-nums hover:bg-success transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-8 h-8 shrink-0 fill-current" />
                  <span className="flex flex-col items-start leading-tight text-left">
                    <span className="text-label-md font-bold opacity-95">
                      {lang === 'ta' ? 'வாட்ஸ்அப்:' : 'WhatsApp:'}
                    </span>
                    <span className="text-headline-sm xl:text-[1.65rem] font-black tracking-tight whitespace-nowrap">
                      {CONTACT.whatsappDisplay}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
