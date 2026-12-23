import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { FamilyWelfareGallery } from './components/FamilyWelfareGallery';
import { GoalPlannerSection } from './components/GoalPlannerSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LapTechSection } from './components/LapTechSection';
import { LicPlansSection } from './components/LicPlansSection';
import { LightboxModal } from './components/LightboxModal';
import { SupportSection } from './components/SupportSection';
import type { Lang } from './data/catalog';
import { NAV_ITEMS } from './data/config';

const LANG_STORAGE_KEY = 'abhi_fintech_lang';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'ta') return saved;
    } catch {
      // ignore storage errors
    }
    return 'ta';
  });

  const [activeSection, setActiveSection] = useState<string>('#home-hero');
  const [headerHeight, setHeaderHeight] = useState<number>(186);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const measureHeader = useCallback(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
    const rafId = window.requestAnimationFrame(measureHeader);
    return () => window.cancelAnimationFrame(rafId);
  }, [lang, measureHeader]);

  useEffect(() => {
    measureHeader();
    window.addEventListener('resize', measureHeader);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && headerRef.current) {
      observer = new ResizeObserver(measureHeader);
      observer.observe(headerRef.current);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureHeader);
    }

    return () => {
      window.removeEventListener('resize', measureHeader);
      observer?.disconnect();
    };
  }, [measureHeader]);

  // Update active nav highlight on scroll
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href);
    const handleScroll = () => {
      const scrollPos = window.scrollY + headerHeight + 48;
      let current = ids[0];
      for (const href of ids) {
        const el = document.querySelector(href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollPos) {
          current = href;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headerHeight]);

  const handleNavigate = useCallback(
    (href: string) => {
      const target = document.querySelector(href);
      if (!(target instanceof HTMLElement)) return;
      if (NAV_ITEMS.some((item) => item.href === href)) {
        setActiveSection(href);
      }
      const offset = headerRef.current ? headerRef.current.offsetHeight : headerHeight;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    },
    [headerHeight]
  );

  const handleOpenLightbox = useCallback((index: number) => {
    if (Number.isFinite(index) && index >= 0) {
      setLightboxIndex(index);
    }
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased overflow-x-clip">
      <Header
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        headerRef={headerRef}
      />

      <div
        id="header-spacer"
        aria-hidden="true"
        className="h-[112px] sm:h-[126px] lg:h-[184px]"
        style={{ height: `${headerHeight}px` }}
      />

      <main>
        <HeroSection
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={handleOpenLightbox}
        />
        <FamilyWelfareGallery
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={handleOpenLightbox}
        />
        <LicPlansSection lang={lang} headerHeight={headerHeight} />
        <GoalPlannerSection lang={lang} headerHeight={headerHeight} />
        <LapTechSection
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={handleOpenLightbox}
        />
        <SupportSection
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={handleOpenLightbox}
        />
      </main>

      <ContactFooter lang={lang} headerHeight={headerHeight} />

      <LightboxModal
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onSelectIndex={handleOpenLightbox}
      />
    </div>
  );
}
