import { useState, type MouseEvent, type RefObject } from 'react';
import { ASSETS } from '../data/assets';
import type { Lang } from '../data/catalog';
import { CONTACT, NAV_ITEMS } from '../data/config';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  activeSection: string;
  onNavigate: (href: string) => void;
  headerRef: RefObject<HTMLElement | null>;
}

export function Header({
  lang,
  onChangeLang,
  activeSection,
  onNavigate,
  headerRef,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setDrawerOpen(false);
      onNavigate(href);
    }
  };

  return (
    <>
      <header
        id="site-header"
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-primary-container via-primary to-primary-container backdrop-blur-md border-4 border-primary-container ring-1 ring-inset ring-accent/45 shadow-lg text-on-primary"
      >
        <div className="h-1 w-full bg-gradient-to-r from-primary-container via-accent/60 to-primary-container" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-1.5 pb-1.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-4 lg:gap-5">
            <a
              href="#home-hero"
              onClick={(e) => handleLinkClick(e, '#home-hero')}
              className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-full"
            >
              <SafeImage
                src={ASSETS.logo}
                alt="ABHI FINTECH SOLUTIONS logo"
                className="w-20 h-20 sm:w-24 sm:h-24 lg:w-24 lg:h-24 xl:w-[104px] xl:h-[104px] rounded-full bg-surface-container p-1 object-contain border-[3px] border-primary ring-2 ring-secondary/75 ring-offset-2 ring-offset-primary-container shadow-lg shrink-0"
              />
            </a>

            <div className="flex-1 min-w-0 flex flex-col justify-center gap-2.5 py-0.5">
              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4">
                <a
                  href="#home-hero"
                  onClick={(e) => handleLinkClick(e, '#home-hero')}
                  className="min-w-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                >
                  <span className="font-tamil text-[1.15rem] sm:text-[1.65rem] lg:text-[1.85rem] xl:text-[2.15rem] font-black text-on-primary tracking-normal leading-[1.15] lg:whitespace-nowrap wordmark-shadow">
                    {lang === 'ta' ? (
                      <strong>
                        அபி ஃபின்டெக்{' '}
                        <span className="text-[0.72em] text-secondary wordmark-accent-shadow">
                          சொல்யூஷன்ஸ்
                        </span>
                      </strong>
                    ) : (
                      <strong>
                        ABHI FINTECH{' '}
                        <span className="text-[0.72em] text-secondary wordmark-accent-shadow">
                          SOLUTIONS
                        </span>
                      </strong>
                    )}
                  </span>
                </a>

                <div className="self-end sm:self-auto flex items-center gap-2 sm:gap-2.5 shrink-0">
                  {/* Language Toggle (Tamil / English) */}
                  <div
                    className="inline-flex items-center rounded-full bg-primary-container/95 border-2 border-secondary/75 p-0.5 shadow-sm"
                    role="group"
                    aria-label="Language selection"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeLang('ta')}
                      aria-pressed={lang === 'ta'}
                      className={`px-2.5 sm:px-3 py-1 rounded-full font-tamil text-label-sm sm:text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                        lang === 'ta'
                          ? 'bg-secondary text-on-secondary font-extrabold'
                          : 'text-on-primary/90 hover:text-secondary font-bold'
                      }`}
                    >
                      தமிழ்
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeLang('en')}
                      aria-pressed={lang === 'en'}
                      className={`px-2.5 sm:px-3 py-1 rounded-full font-label text-label-sm sm:text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                        lang === 'en'
                          ? 'bg-secondary text-on-secondary font-extrabold'
                          : 'text-on-primary/90 hover:text-secondary font-bold'
                      }`}
                    >
                      English
                    </button>
                  </div>

                  <a
                    href={CONTACT.phoneHref}
                    className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-primary-container ring-1 ring-accent/55 bg-on-primary/5 text-on-primary hover:bg-secondary/15 hover:ring-secondary font-label text-label-md font-extrabold tabular-nums transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
                      call
                    </span>
                    <span>{CONTACT.phoneDisplay}</span>
                  </a>

                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-primary-container ring-1 ring-emerald/75 bg-emerald/20 text-on-primary hover:bg-emerald hover:text-on-emerald font-label text-label-md font-extrabold tabular-nums transition-colors duration-state-change whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0 fill-current text-emerald-tint" />
                    <span>{CONTACT.whatsappDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    aria-label="Open navigation menu"
                    aria-controls="cg-mobile-drawer"
                    aria-expanded={drawerOpen}
                    className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-primary-container ring-1 ring-accent/50 text-secondary hover:bg-on-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      menu
                    </span>
                  </button>
                </div>
              </div>

              <div className="w-full flex flex-wrap lg:flex-nowrap items-end justify-between gap-2">
                <span className="px-2.5 sm:px-3.5 py-1 rounded-full bg-surface-container border-2 border-primary-container ring-1 ring-secondary/75 font-label text-label-sm sm:text-title-md lg:text-[1rem] font-extrabold text-primary tracking-wide uppercase shadow-sm sm:whitespace-nowrap">
                  {lang === 'ta'
                    ? 'LIC • ஆயுள் காப்பீடு & Star Health'
                    : 'LIC • Life Insurance & Star Health'}
                </span>
                <span className="hidden md:inline px-3.5 py-1 rounded-lg bg-azure-tint border-2 border-primary-container ring-1 ring-azure/75 font-tamil text-title-md lg:text-[1rem] font-extrabold text-on-azure-tint tracking-normal shadow-sm whitespace-nowrap">
                  {lang === 'ta'
                    ? 'திட்டமிடுங்கள் • முதலீடு • வளர்ச்சி • பாதுகாப்பு'
                    : 'PLAN • INVEST • GROW • PROTECT'}
                </span>
                <a
                  href="#contact-footer"
                  onClick={(e) => handleLinkClick(e, '#contact-footer')}
                  className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full bg-surface-container text-primary border-2 border-primary-container ring-1 ring-secondary/75 font-label text-label-lg font-extrabold shadow-sm hover:bg-secondary hover:text-on-secondary transition-all duration-state-change shrink-0 whitespace-nowrap"
                >
                  <span>{lang === 'ta' ? 'தொடர்புக்கு' : 'Contact Us'}</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>

          <nav
            aria-label="Consultation navigation"
            className="hidden lg:grid lg:grid-cols-6 items-center gap-1.5 bg-primary-container/90 border-2 border-primary ring-1 ring-accent/40 rounded-full p-1 shadow-inner"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`w-full inline-flex items-center justify-center px-2 py-1 rounded-full border-2 font-label text-body-md transition-colors duration-state-change text-center whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-secondary to-accent text-on-secondary border-primary-container font-extrabold shadow-sm'
                      : 'border-primary/80 bg-on-primary/5 font-bold text-on-primary/95 hover:text-secondary hover:border-secondary/60 hover:bg-on-primary/10'
                  }`}
                >
                  <span>{lang === 'ta' ? item.ta : item.en}</span>
                </a>
              );
            })}
          </nav>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-primary-container via-primary to-primary-container" />
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="cg-mobile-drawer"
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-primary-container/80 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-gradient-to-b from-primary-container via-primary to-primary-container text-on-primary p-6 pb-24 flex flex-col justify-between shadow-2xl border-l border-accent/30 overflow-y-auto">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-accent/25 pb-4">
                <span className="font-title text-title-md font-bold text-secondary">
                  {lang === 'ta' ? 'அபி ஃபின்டெக் சொல்யூஷன்ஸ்' : 'ABHI FINTECH SOLUTIONS'}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-full border border-accent/40 text-secondary flex items-center justify-center hover:bg-on-primary/10 cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 bg-primary-container/70 border border-accent/30 rounded-xl p-2">
                <span className="text-label-md font-bold text-on-primary/90 pl-2">
                  {lang === 'ta' ? 'மொழி:' : 'Language:'}
                </span>
                <div
                  className="inline-flex items-center rounded-full bg-primary-container border border-secondary/75 p-0.5"
                  role="group"
                  aria-label="Mobile language selection"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLang('ta')}
                    aria-pressed={lang === 'ta'}
                    className={`px-3 py-1 rounded-full font-tamil text-label-md transition-colors cursor-pointer ${
                      lang === 'ta'
                        ? 'bg-secondary text-on-secondary font-extrabold'
                        : 'text-on-primary/90 hover:text-secondary font-bold'
                    }`}
                  >
                    தமிழ்
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    aria-pressed={lang === 'en'}
                    className={`px-3 py-1 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'bg-secondary text-on-secondary font-extrabold'
                        : 'text-on-primary/90 hover:text-secondary font-bold'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <nav className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`py-3 px-4 rounded-xl text-body-md font-bold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-secondary to-accent text-on-secondary'
                          : 'text-on-primary/90 hover:bg-on-primary/10'
                      }`}
                    >
                      {lang === 'ta' ? item.ta : item.en}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-accent/25 flex flex-col gap-3">
              <a
                href="#contact-footer"
                onClick={(e) => handleLinkClick(e, '#contact-footer')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-secondary to-accent text-on-secondary font-label text-label-lg font-bold"
              >
                <span>{lang === 'ta' ? 'தொடர்புக்கு' : 'Contact Us'}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href={CONTACT.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-accent/50 text-secondary font-label text-label-md font-bold tabular-nums"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
