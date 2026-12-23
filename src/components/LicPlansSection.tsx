import { useState } from 'react';
import {
  LIC_PLANS,
  type AccentKey,
  type Lang,
  type LicCategory,
  type TextSegment,
} from '../data/catalog';
import { LIC_FILTERS } from '../data/config';

interface LicPlansSectionProps {
  lang: Lang;
  headerHeight: number;
}

const BORDER_MAP: Record<AccentKey, string> = {
  secondary: 'border-t-secondary',
  indigo: 'border-t-indigo',
  coral: 'border-t-coral',
  emerald: 'border-t-emerald',
  primary: 'border-t-primary',
  azure: 'border-t-azure',
};

const BADGE_CLASS_MAP: Record<string, string> = {
  'gold-tint': 'bg-gold-tint text-on-gold-tint',
  'indigo-tint': 'bg-indigo-tint text-on-indigo-tint',
  'coral-tint': 'bg-coral-tint text-on-coral-tint',
  'emerald-tint': 'bg-emerald-tint text-on-emerald-tint',
  'navy-tint': 'bg-navy-tint text-on-navy-tint',
  'azure-tint': 'bg-azure-tint text-on-azure-tint',
};

const PILL_HIGHLIGHT_MAP: Record<string, string> = {
  'gold-tint': 'bg-gold-tint/75',
  'indigo-tint': 'bg-indigo-tint/80',
  'coral-tint': 'bg-coral-tint/80',
  'emerald-tint': 'bg-emerald-tint/80',
  'navy-tint': 'bg-navy-tint/80',
  'azure-tint': 'bg-azure-tint/80',
};

function renderSegments(segments: TextSegment[], badgeBg: string) {
  const pillCls = PILL_HIGHLIGHT_MAP[badgeBg] ?? 'bg-gold-tint/75';
  return segments.map((seg, i) => {
    if (seg.style === 'pill') {
      return (
        <strong
          key={i}
          className={`font-extrabold text-primary ${pillCls} px-1.5 py-0.5 rounded`}
        >
          {seg.text}
        </strong>
      );
    }
    if (seg.style === 'bold') {
      return (
        <strong key={i} className="font-extrabold text-primary">
          {seg.text}
        </strong>
      );
    }
    return <span key={i}>{seg.text}</span>;
  });
}

export function LicPlansSection({ lang, headerHeight }: LicPlansSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<LicCategory>('all');

  const row1 = LIC_FILTERS.filter((f) => f.row === 1);
  const row2 = LIC_FILTERS.filter((f) => f.row === 2);

  const visiblePlans =
    selectedCategory === 'all'
      ? LIC_PLANS
      : LIC_PLANS.filter((plan) => plan.category === selectedCategory);

  return (
    <section
      id="lic-plans"
      className="pt-3 pb-12 lg:pb-16 bg-gradient-to-b from-[#FEF9C3]/60 via-[#FEF08A]/35 to-[#FEF9C3]/55 border-b border-outline-variant"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full bg-surface-container border-2 border-secondary/60 rounded-2xl px-6 py-4 shadow-sm flex items-center justify-center text-center mb-4">
          <h2 className="font-headline text-headline-md sm:text-headline-lg font-extrabold text-primary leading-snug tracking-wide flex items-center justify-center gap-3 text-center">
            <span className="hidden sm:inline-block w-8 h-1 bg-secondary rounded-full" aria-hidden="true" />
            <span>
              {lang === 'ta'
                ? 'ஒவ்வொரு குடும்ப இலக்கிற்கும் அனைத்து LIC திட்டங்கள்'
                : 'All LIC Plans for Every Family Goal'}
            </span>
          </h2>
        </div>

        {/* Category Filter Tabs (2 Justified Lines) */}
        <div
          className="w-full flex flex-col gap-2.5 bg-surface-container border border-outline-variant rounded-2xl p-2.5 shadow-sm mb-8"
          role="tablist"
          aria-label="Filter LIC plans by category"
        >
          <div className="w-full flex flex-wrap lg:flex-nowrap items-center gap-2">
            {row1.map((tab) => {
              const isActive = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`flex-1 px-4 py-3 rounded-xl font-label text-title-md lg:text-[1.05rem] transition-colors whitespace-nowrap text-center cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary font-extrabold shadow-sm'
                      : 'border border-outline-variant bg-surface-container text-primary font-bold hover:border-primary'
                  }`}
                >
                  {lang === 'ta' ? tab.ta : tab.en}
                </button>
              );
            })}
          </div>
          <div className="w-full flex flex-wrap lg:flex-nowrap items-center gap-2">
            {row2.map((tab) => {
              const isActive = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`flex-1 px-4 py-3 rounded-xl font-label text-title-md lg:text-[1.05rem] transition-colors whitespace-nowrap text-center cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary font-extrabold shadow-sm'
                      : 'border border-outline-variant bg-surface-container text-primary font-bold hover:border-primary'
                  }`}
                >
                  {lang === 'ta' ? tab.ta : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* LIC Plans Grid (39 Plans) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 auto-rows-fr items-stretch">
          {visiblePlans.map((plan) => (
            <article
              key={plan.id}
              className={`bg-surface-container border border-outline-variant border-t-4 ${BORDER_MAP[plan.accent]} rounded-xl p-5 shadow-sm flex flex-col justify-start gap-2.5 h-full min-h-[136px]`}
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-3.5 py-1 rounded-full font-label text-label-lg font-extrabold uppercase ${BADGE_CLASS_MAP[plan.badgeBg] ?? 'bg-gold-tint text-on-gold-tint'}`}
                  >
                    {lang === 'ta' ? plan.badgeTa : plan.badgeEn}
                  </span>
                </div>
                <p className="font-body text-title-md sm:text-[1.08rem] font-semibold text-on-surface leading-relaxed">
                  {renderSegments(lang === 'ta' ? plan.ta : plan.en, plan.badgeBg)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
