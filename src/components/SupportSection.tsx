import { ASSETS } from '../data/assets';
import type { Lang } from '../data/catalog';
import { CONTACT, LIGHTBOX_INDEX } from '../data/config';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SupportSectionProps {
  lang: Lang;
  headerHeight: number;
  onOpenLightbox: (index: number) => void;
}

export function SupportSection({ lang, headerHeight, onOpenLightbox }: SupportSectionProps) {
  return (
    <section
      id="support"
      className="py-12 lg:py-16 bg-gradient-to-b from-[#FBBF24]/85 via-[#F59E0B]/80 to-[#D97706]/85 border-t border-[#062259]/20"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {/* About Me */}
        <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden shadow-md flex flex-col">
          <div className="px-5 sm:px-8 py-5 bg-primary text-on-primary border-b border-secondary/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-headline-md" aria-hidden="true">
                person
              </span>
              <h3 className="font-display text-headline-sm sm:text-headline-md font-bold text-on-primary">
                {lang === 'ta' ? 'என்னைப் பற்றி' : 'About Me'}
              </h3>
            </div>
            <span className="font-tamil text-label-md sm:text-title-md font-extrabold px-3.5 sm:px-4 py-1.5 rounded-full bg-secondary text-on-secondary tracking-normal text-center leading-snug">
              {lang === 'ta'
                ? 'LIC - குடும்ப நிதி மற்றும் காப்பீட்டுத் திட்டமிடுபவர்'
                : 'LIC — Family Financial & Insurance Planner'}
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(LIGHTBOX_INDEX['advisor-portrait'])}
                  aria-label="Enlarge M. Chandran portrait"
                  className="w-36 sm:w-44 aspect-[4/5] rounded-xl overflow-hidden border-2 border-accent shadow-md bg-surface-container-low shrink-0 cursor-zoom-in"
                >
                  <SafeImage
                    src={ASSETS.advisorPortrait}
                    alt="M. சந்திரன் — LIC காப்பீட்டு முகவர் & Star Health ஆலோசகர்"
                    className="w-full h-full object-cover object-top"
                  />
                </button>
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-display text-title-lg sm:text-headline-sm font-black text-primary leading-tight">
                    <strong>
                      {lang === 'ta'
                        ? 'M. சந்திரன், B.C.A., D.C.T.,'
                        : 'M. Chandran, B.C.A., D.C.T.,'}
                    </strong>
                  </h4>
                  <p className="font-label text-title-md sm:text-title-lg font-extrabold text-on-gold-tint leading-snug">
                    {lang === 'ta'
                      ? 'LIC காப்பீட்டு முகவர் • நிதி திட்டமிடுபவர் • Star Health ஆலோசகர்'
                      : 'LIC Insurance Agent • Financial Planner • Star Health Advisor'}
                  </p>
                  <p className="font-body text-title-md font-bold text-on-surface">
                    {lang === 'ta'
                      ? 'அபி ஃபின்டெக் - மஹால் கிளை, மதுரை-01'
                      : 'ABHI FINTECH — Mahal Branch, Madurai-01'}
                  </p>
                  <div className="font-body text-title-md font-bold text-on-surface">
                    {lang === 'ta'
                      ? 'அருண் லேப்டெக் - பொன்மேனி, மதுரை - 16'
                      : 'ARUN LAPTECH — Ponmeni, Madurai-16'}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-azure-tint text-on-azure-tint border border-azure/40 font-label text-title-lg font-extrabold tabular-nums hover:bg-azure hover:text-on-azure transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                  <span>
                    {lang === 'ta' ? `அழைக்க: ${CONTACT.phoneDisplay}` : `Call: ${CONTACT.phoneDisplay}`}
                  </span>
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-tint text-on-emerald-tint border border-emerald/40 font-label text-title-lg font-extrabold tabular-nums hover:bg-emerald hover:text-on-emerald transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0 fill-current" />
                  <span>
                    {lang === 'ta'
                      ? `வாட்ஸ்அப்: ${CONTACT.whatsappDisplay}`
                      : `WhatsApp: ${CONTACT.whatsappDisplay}`}
                  </span>
                </a>
              </div>

              <div className="p-5 rounded-xl bg-gold-tint text-on-gold-tint border-2 border-secondary/70 shadow-sm">
                <p className="font-title text-title-lg sm:text-headline-sm font-extrabold leading-snug">
                  <strong>
                    {lang === 'ta'
                      ? 'என் வாக்குறுதி: நேர்மையான வழிகாட்டுதல். தனிப்பட்ட கவனம். நீண்ட கால ஆதரவு.'
                      : 'My Promise: Honest guidance. Personal care. Lifelong policy support.'}
                  </strong>
                </p>
              </div>

              <div className="p-5 rounded-xl bg-surface-container-low border border-outline-variant shadow-sm flex flex-col gap-3">
                <div className="flex items-center gap-2 border-b border-outline-variant pb-2.5">
                  <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                    support_agent
                  </span>
                  <span className="font-tamil text-title-md font-extrabold text-primary">
                    {lang === 'ta'
                      ? 'LIC & நிதி வாடிக்கையாளர் சேவைகள்'
                      : 'LIC & Financial Customer Support'}
                  </span>
                </div>
                <ul className="flex flex-col gap-2 font-tamil text-body-md font-bold text-on-surface leading-snug">
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-emerald text-title-md shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      {lang === 'ta'
                        ? 'பிரீமியம் செலுத்துதல், பாலிசி புதுப்பித்தல் & கடன் உதவி'
                        : 'Premium payment, policy revival & policy loan support'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-emerald text-title-md shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      {lang === 'ta'
                        ? 'நாமினி மாற்றம், முகவரி திருத்தம் & முதிர்வு உரிமைகோரல்'
                        : 'Nominee update, address change & maturity claim assistance'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-emerald text-title-md shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      {lang === 'ta'
                        ? 'குடும்ப ஓய்வூதியம், வரி சேமிப்பு & Star Health வழிகாட்டுதல்'
                        : 'Family pension, tax saving & Star Health guidance'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="p-6 rounded-xl bg-navy-tint/60 border-l-4 border-primary flex flex-col gap-4 text-title-md sm:text-title-lg font-bold text-primary leading-relaxed">
                <p>
                  {lang === 'ta' ? (
                    <>
                      <strong>நல்ல நிதித் திட்டமிடல் உங்கள் குடும்பத்தின் இலக்குகளைக் கேட்பதிலிருந்தே தொடங்குகிறது</strong>
                      —அது உங்கள் குழந்தையின் உயர்கல்வி, வாழ்நாள் பாதுகாப்பு அல்லது நிம்மதியான ஓய்வுக்காலமாக இருக்கலாம்.
                    </>
                  ) : (
                    <>
                      <strong>Good financial planning begins with listening to your family&apos;s goals</strong>
                      —whether that is your child&apos;s higher education, lifelong family protection, or a peaceful retirement.
                    </>
                  )}
                </p>
                <p>
                  {lang === 'ta' ? (
                    <>
                      <strong>LIC மற்றும் Star Health திட்டங்களை எளிய, நேர்மையான வார்த்தைகளில் விளக்குகிறேன்</strong>
                      —அதனால் உங்கள் பட்ஜெட்டுக்குப் பொருந்தும் சிறந்த திட்டத்தை முழு நம்பிக்கையோடு தேர்வு செய்யலாம்.
                    </>
                  ) : (
                    <>
                      <strong>I explain LIC and Star Health plans in clear, simple terms</strong>
                      —so you can choose the right coverage for your budget with complete confidence.
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-col gap-3.5 pt-4 border-t border-outline-variant">
                <span className="font-label text-title-lg font-extrabold text-primary uppercase tracking-wider">
                  {lang === 'ta' ? 'என்ன எதிர்பார்க்கலாம்' : 'What to Expect'}
                </span>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-headline-sm shrink-0" aria-hidden="true">
                    hearing
                  </span>
                  <p className="font-body text-title-md sm:text-title-lg font-bold text-on-surface leading-snug">
                    {lang === 'ta'
                      ? 'உங்கள் குடும்பத்தின் முன்னுரிமைகளை மையமாகக் கொண்ட 15 நிமிட ஆலோசனை.'
                      : "A focused 15-minute consultation centered around your family's real priorities."}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-headline-sm shrink-0" aria-hidden="true">
                    fact_check
                  </span>
                  <p className="font-body text-title-md sm:text-title-lg font-bold text-on-surface leading-snug">
                    {lang === 'ta'
                      ? 'அழுத்தமற்ற, தெளிவான LIC மற்றும் Star Health திட்ட ஒப்பீடு.'
                      : 'Zero-pressure, side-by-side comparison of suitable LIC and Star Health plans.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(LIGHTBOX_INDEX['service-advisor'])}
                  className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm flex flex-col cursor-zoom-in text-left"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container">
                    <SafeImage
                      src={ASSETS.serviceAdvisor}
                      alt="குடும்ப நிதி ஆலோசனை"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-full px-3 py-2 text-center font-tamil text-label-md font-extrabold text-primary border-t border-outline-variant">
                    {lang === 'ta' ? 'குடும்ப ஆலோசனை' : 'Family Advisory'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(LIGHTBOX_INDEX['service-life'])}
                  className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm flex flex-col cursor-zoom-in text-left"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container">
                    <SafeImage
                      src={ASSETS.serviceLife}
                      alt="வாழ்நாள் பாதுகாப்பு"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-full px-3 py-2 text-center font-tamil text-label-md font-extrabold text-primary border-t border-outline-variant">
                    {lang === 'ta' ? 'வாழ்நாள் பாதுகாப்பு' : 'Life Protection'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(LIGHTBOX_INDEX['star-health-family'])}
                  className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm flex flex-col cursor-zoom-in text-left"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container">
                    <SafeImage
                      src={ASSETS.starHealthFamily}
                      alt="மருத்துவக் காப்பீடு"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-full px-3 py-2 text-center font-tamil text-label-md font-extrabold text-primary border-t border-outline-variant">
                    {lang === 'ta' ? 'மருத்துவக் காப்பீடு' : 'Health Cover'}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Guide */}
        <div className="bg-surface-container border border-outline-variant border-t-4 border-t-secondary rounded-xl p-6 sm:p-8 lg:p-10 shadow-md flex flex-col justify-between gap-7">
          <div className="flex flex-col gap-2 border-b border-outline-variant pb-5">
            <h3 className="font-headline text-headline-md sm:text-headline-lg font-extrabold text-primary text-balance">
              {lang === 'ta'
                ? 'உங்கள் குடும்பத்தின் எதிர்காலத்திற்கான எளிய வழிகாட்டி'
                : 'Simple, Clear Planning for Every Family Stage'}
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <div className="p-6 sm:p-7 rounded-xl bg-azure-tint/60 border border-azure/25 flex items-start gap-4">
              <span className="material-symbols-outlined text-azure text-headline-lg shrink-0 mt-0.5" aria-hidden="true">
                school
              </span>
              <div className="flex flex-col gap-2.5">
                <h4 className="font-title text-title-lg sm:text-headline-sm font-extrabold text-primary leading-snug">
                  {lang === 'ta' ? 'குழந்தைகளின் கல்வி & எதிர்காலம்' : 'Child Education & Future'}
                </h4>
                <p className="font-body text-title-md sm:text-title-lg font-bold text-on-surface leading-relaxed">
                  {lang === 'ta'
                    ? 'இன்றைய சிறிய சேமிப்பு, உங்கள் குழந்தைகளின் உயர்கல்வி மற்றும் திருமணக் கனவுகளுக்கு உறுதியான அடித்தளமாகும்.'
                    : "Small monthly savings today build a guaranteed fund for your child's college and marriage milestones."}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-xl bg-emerald-tint/60 border border-emerald/25 flex items-start gap-4">
              <span className="material-symbols-outlined text-emerald text-headline-lg shrink-0 mt-0.5" aria-hidden="true">
                verified_user
              </span>
              <div className="flex flex-col gap-2.5">
                <h4 className="font-title text-title-lg sm:text-headline-sm font-extrabold text-primary leading-snug">
                  {lang === 'ta' ? 'குடும்பப் பாதுகாப்பு & ஓய்வூதியம்' : 'Family Cover & Pension'}
                </h4>
                <p className="font-body text-title-md sm:text-title-lg font-bold text-on-surface leading-relaxed">
                  {lang === 'ta'
                    ? 'உங்கள் குடும்பத்தின் நிம்மதியும், ஓய்வுக்கால மாத வருமானமும் என்றும் பாதுகாப்பாக இருக்க எளிய LIC திட்டங்கள்.'
                    : 'Trusted LIC protection and lifelong pension plans to keep your family financially safe at every age.'}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-xl bg-indigo-tint/60 border border-indigo/25 flex items-start gap-4">
              <span className="material-symbols-outlined text-indigo text-headline-lg shrink-0 mt-0.5" aria-hidden="true">
                health_and_safety
              </span>
              <div className="flex flex-col gap-2.5">
                <h4 className="font-title text-title-lg sm:text-headline-sm font-extrabold text-primary leading-snug">
                  {lang === 'ta' ? 'மருத்துவக் காப்பீடு & நேரடி உதவி' : 'Star Health & Direct Support'}
                </h4>
                <p className="font-body text-title-md sm:text-title-lg font-bold text-on-surface leading-relaxed">
                  {lang === 'ta'
                    ? 'எதிர்பாராத மருத்துவச் செலவுகளிலிருந்து சேமிப்பைப் பாதுகாக்க Star Health காப்பீடு மற்றும் முழுமையான வழிகாட்டுதல்.'
                    : 'Cashless Star Health protection and honest, step-by-step guidance explained in plain words.'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-primary-container text-on-primary flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-title-lg sm:text-headline-sm font-extrabold text-secondary">
                {lang === 'ta' ? 'சந்திரனிடம் நேரடியாகப் பேசுங்கள்' : 'Talk Directly With Chandran'}
              </span>
              <span className="font-body text-title-md font-semibold text-on-primary/90">
                {lang === 'ta'
                  ? 'தமிழ் மற்றும் ஆங்கிலத்தில் இலவச ஆலோசனை • அழுத்தமற்ற வழிகாட்டுதல்'
                  : 'Free consultation in Tamil or English • Zero pressure'}
              </span>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary text-on-secondary font-label text-title-lg font-extrabold hover:bg-accent transition-colors tabular-nums shadow-sm"
              >
                <span className="material-symbols-outlined text-headline-sm shrink-0" aria-hidden="true">
                  call
                </span>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald text-on-emerald font-label text-title-lg font-extrabold hover:bg-success transition-colors tabular-nums shadow-sm"
              >
                <WhatsAppIcon className="w-6 h-6 shrink-0 fill-current" />
                <span>{CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Achievement */}
        <aside className="w-full flex flex-col gap-6">
          <div className="bg-surface-container border-2 border-secondary/70 rounded-xl overflow-hidden shadow-md flex flex-col">
            <div className="px-6 sm:px-8 py-5 bg-primary text-on-primary border-b border-secondary/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined material-symbols-filled text-secondary text-headline-md"
                  aria-hidden="true"
                >
                  emoji_events
                </span>
                <h3 className="font-display text-headline-sm sm:text-headline-md font-bold text-on-primary">
                  {lang === 'ta' ? 'சாதனை' : 'Achievement'}
                </h3>
              </div>
              <span className="font-label text-title-md font-extrabold px-4 py-1.5 rounded-full bg-secondary text-on-secondary uppercase tracking-wider">
                {lang === 'ta' ? 'LIC அங்கீகாரம்' : 'LIC Recognition'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(LIGHTBOX_INDEX['achievement-award'])}
              aria-label="Enlarge One Day Premium Millionaire LIC Recognition Award"
              className="p-6 sm:p-8 bg-surface-container-low cursor-zoom-in block w-full text-left"
            >
              <SafeImage
                src={ASSETS.award}
                alt="Achievement — Mr. M. Chandran One Day Premium Millionaire LIC Recognition Award"
                className="w-full h-auto rounded-xl object-contain shadow-sm"
              />
            </button>

            <div className="px-6 sm:px-8 py-4 bg-gold-tint text-on-gold-tint border-t border-secondary/30 flex items-center justify-between gap-3">
              <span className="font-label text-title-lg sm:text-headline-sm font-extrabold">
                {lang === 'ta'
                  ? 'ஒரு நாள் பிரீமியம் மில்லியனர் — திரு. M. சந்திரன்'
                  : 'One Day Premium Millionaire — Mr. M. Chandran'}
              </span>
              <span
                className="material-symbols-outlined material-symbols-filled text-headline-sm shrink-0"
                aria-hidden="true"
              >
                verified
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
