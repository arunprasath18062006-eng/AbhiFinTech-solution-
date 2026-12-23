import { ASSETS } from '../data/assets';
import type { Lang } from '../data/catalog';
import { LIGHTBOX_INDEX } from '../data/config';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Lang;
  headerHeight: number;
  onOpenLightbox: (index: number) => void;
}

export function HeroSection({ lang, headerHeight, onOpenLightbox }: HeroSectionProps) {
  return (
    <section
      id="home-hero"
      className="relative flex items-center py-11 lg:py-[60px] bg-gradient-to-br from-primary/95 via-azure/90 to-primary-container/95 text-on-primary border-b-2 border-secondary/60 overflow-hidden"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="absolute inset-0 opacity-[0.12] mix-blend-luminosity pointer-events-none overflow-hidden flex items-center justify-center">
        <SafeImage
          src={ASSETS.heroBg}
          alt="LIC Life Insurance Corporation family protection and financial planning banner"
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none hero-pattern" />
      <div className="absolute -top-28 -right-24 w-96 h-96 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-azure-tint/15 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1">
            <h1 className="font-body text-[1.65rem] sm:text-[2.15rem] lg:text-[2.5rem] xl:text-[2.95rem] font-black leading-[1.2] tracking-tight text-on-primary drop-shadow-sm">
              {lang === 'ta' ? (
                <>
                  இன்றைய சேமிப்பு <span className="text-on-primary">நாளைய பாதுகாப்பு!</span>
                </>
              ) : (
                <>
                  Today&apos;s Savings, <span className="text-on-primary">Tomorrow&apos;s Security!</span>
                </>
              )}
            </h1>

            <div className="flex-1 flex flex-col justify-center bg-primary/80 backdrop-blur-sm border border-on-primary/25 rounded-xl px-6 py-6 shadow-sm">
              <p className="font-body text-title-lg sm:text-[1.35rem] lg:text-[1.75rem] font-bold text-on-primary leading-[1.5]">
                {lang === 'ta' ? (
                  <>
                    தங்கள் குடும்பத்தை நேசிப்பவர்கள்{' '}
                    <span className="inline-block bg-secondary text-[#062259] font-black px-2.5 py-0.5 rounded-md shadow-sm">
                      LICயில்
                    </span>{' '}
                    பாலிசி வேண்டாம் என்று சொல்ல மாட்டார்கள்!
                  </>
                ) : (
                  <>
                    Those who love their family will never say no to an{' '}
                    <span className="inline-block bg-secondary text-[#062259] font-black px-2.5 py-0.5 rounded-md shadow-sm">
                      LIC
                    </span>{' '}
                    policy!
                  </>
                )}
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-center bg-primary/80 backdrop-blur-sm border border-on-primary/25 rounded-xl px-6 py-6 gap-4 shadow-sm">
              <p className="font-body text-title-md sm:text-title-lg lg:text-[1.55rem] font-extrabold text-on-primary leading-[1.45]">
                {lang === 'ta'
                  ? 'மழை நீரை சேமிக்க அணைகள் தேவை!'
                  : 'Dams are needed to save rainwater!'}
              </p>
              <p className="font-body text-title-md sm:text-title-lg lg:text-[1.55rem] font-black text-on-primary leading-[1.45]">
                {lang === 'ta' ? (
                  <>
                    கஷ்டப்பட்டு உழைத்து பெற்ற பணத்தை சேமிக்க{' '}
                    <span className="inline-block bg-secondary text-[#062259] font-black px-2.5 py-0.5 rounded-md shadow-sm">
                      LIC பாலிசிகள்
                    </span>{' '}
                    தேவை!
                  </>
                ) : (
                  <>
                    <span className="inline-block bg-secondary text-[#062259] font-black px-2.5 py-0.5 rounded-md shadow-sm">
                      LIC Policies
                    </span>{' '}
                    are needed to save your hard-earned money!
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end relative">
            <button
              type="button"
              onClick={() => onOpenLightbox(LIGHTBOX_INDEX['hero-growth-badge'])}
              aria-label="Enlarge ABHI FINTECH SOLUTIONS growth badge"
              className="w-80 h-80 sm:w-[440px] sm:h-[440px] lg:w-[520px] lg:h-[520px] xl:w-[560px] xl:h-[560px] rounded-full overflow-hidden border-4 border-surface-container ring-2 ring-secondary/70 shadow-xl bg-surface-container shrink-0 cursor-zoom-in focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary"
            >
              <SafeImage
                src={ASSETS.growthBadge}
                alt="ABHI FINTECH SOLUTIONS — M. Chandran Financial Planner LIC & Star Health Growth Badge"
                className="w-full h-full object-cover block"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
