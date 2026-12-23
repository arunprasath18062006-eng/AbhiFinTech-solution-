import { ASSETS } from './assets';
import { GALLERY_ITEMS, LicCategory } from './catalog';

export const CONTACT = {
  phoneDisplay: '98944 61855',
  phoneHref: 'tel:9894461855',
  whatsappDisplay: '88838 16671',
  whatsappHref: 'https://wa.me/918883816671',
  whatsappNumber: '918883816671',
  watermarkDigits: '9894461855',
  abhiEmail: 'licchandran2016@gmail.com',
  laptechEmail: 'chandranmuthu2010@gmail.com',
} as const;

export interface NavItem {
  href: string;
  ta: string;
  en: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '#home-hero', ta: 'முகப்பு', en: 'Home' },
  { href: '#family-welfare-gallery', ta: 'நிதிப் படங்கள்', en: 'Gallery' },
  { href: '#lic-plans', ta: 'LIC திட்டங்கள்', en: 'LIC Plans' },
  { href: '#goal-planner', ta: 'நிதி திட்டமிடல்', en: 'Goal Planner' },
  { href: '#arun-laptech', ta: 'லேப்டெக்', en: 'LapTech' },
  { href: '#support', ta: 'உதவி மையம்', en: 'Support' },
];

export interface LicFilterOption {
  key: LicCategory;
  ta: string;
  en: string;
  row: 1 | 2;
}

export const LIC_FILTERS: LicFilterOption[] = [
  { key: 'all', ta: 'அணைத்து திட்டங்கள் (39)', en: 'All Plans (39)', row: 1 },
  { key: 'endowment', ta: 'சேமிப்பு & பாதுகாப்பு(10)', en: 'Savings & Cover (10)', row: 1 },
  { key: 'moneyback', ta: 'பணம் திரும்ப & குழந்தைகள்(07)', en: 'Money Back & Child (07)', row: 1 },
  { key: 'term', ta: 'முழு வாழ்க்கைக்கு(05)', en: 'Term Life (05)', row: 1 },
  { key: 'pension', ta: 'ஓய்வூதியம்(05)', en: 'Pension (05)', row: 2 },
  { key: 'ulip', ta: 'யூலிப்(05)', en: 'ULIP (05)', row: 2 },
  { key: 'wholelife', ta: 'முழு ஆயுள்(03)', en: 'Whole Life (03)', row: 2 },
  { key: 'health', ta: 'மருத்துவம்(02)', en: 'Health (02)', row: 2 },
  { key: 'micro', ta: 'சிறு சேமிப்பு(02)', en: 'Micro (02)', row: 2 },
];

export interface GoalOption {
  key: string;
  summaryTa: string;
  labelTa: string;
  labelEn: string;
}

export const GOAL_OPTIONS: GoalOption[] = [
  {
    key: 'Child Higher Education',
    summaryTa: 'குழந்தைகள் உயர்கல்வி',
    labelTa: 'குழந்தைகளின் உயர்கல்வி சேமிப்பு',
    labelEn: 'Child Higher Education',
  },
  {
    key: 'Family Life Protection',
    summaryTa: 'குடும்ப ஆயுள் பாதுகாப்பு',
    labelTa: 'குடும்ப ஆயுள் காப்பீடு & பாதுகாப்பு',
    labelEn: 'Family Life Protection',
  },
  {
    key: 'Child Marriage Milestone',
    summaryTa: 'குழந்தைகள் திருமண நிதி',
    labelTa: 'குழந்தைகள் திருமண நிதித் திட்டம்',
    labelEn: 'Child Marriage Milestone',
  },
  {
    key: 'Retirement Income Corpus',
    summaryTa: 'ஓய்வூதியம் & வருமானம்',
    labelTa: 'ஓய்வூதியம் & மாதாந்திர வருமானம்',
    labelEn: 'Retirement Income Corpus',
  },
  {
    key: 'Existing Policy Review',
    summaryTa: 'பாலிசி ஆய்வு & சேவை',
    labelTa: 'தற்போதைய பாலிசி ஆய்வு & சேவை',
    labelEn: 'Existing Policy Review',
  },
  {
    key: 'Star Health Family Floater',
    summaryTa: 'ஸ்டார் ஹெல்த் குடும்ப காப்பீடு',
    labelTa: 'ஸ்டார் ஹெல்த் குடும்ப மருத்துவக் காப்பீடு',
    labelEn: 'Star Health Family Floater',
  },
];

export interface SingleSelectOption {
  value: string;
  ta: string;
  en: string;
  summaryTa?: string;
  icon?: string;
}

export const HORIZON_OPTIONS: SingleSelectOption[] = [
  { value: '15 – 20+ Years', ta: '15 – 20+ ஆண்டுகள்', en: '15 – 20+ Years' },
  { value: '10 – 15 Years', ta: '10 – 15 ஆண்டுகள்', en: '10 – 15 Years' },
  { value: '5 – 10 Years', ta: '5 – 10 ஆண்டுகள்', en: '5 – 10 Years' },
];

export const BUDGET_OPTIONS: SingleSelectOption[] = [
  { value: '₹25,000+ / mo', ta: '₹25,000+ / மாதம்', en: '₹25,000+ / mo' },
  { value: '₹10,000 – ₹25,000 / mo', ta: '₹10,000 – ₹25,000 / மாதம்', en: '₹10,000 – ₹25,000 / mo' },
  { value: '₹5,000 – ₹10,000 / mo', ta: '₹5,000 – ₹10,000 / மாதம்', en: '₹5,000 – ₹10,000 / mo' },
  { value: '₹3,000 – ₹5,000 / mo', ta: '₹3,000 – ₹5,000 / மாதம்', en: '₹3,000 – ₹5,000 / mo' },
];

export const MODE_OPTIONS: SingleSelectOption[] = [
  {
    value: 'Direct Visit (Madurai)',
    summaryTa: 'நேரடி சந்திப்பு (மதுரை)',
    ta: 'நேரடி சந்திப்பு',
    en: 'In-Person Visit',
    icon: 'location_on',
  },
  {
    value: 'WhatsApp Consultation',
    summaryTa: 'வாட்ஸ்அப் ஆலோசனை',
    ta: 'வாட்ஸ்அப்',
    en: 'WhatsApp',
    icon: 'chat',
  },
  {
    value: 'Phone Call',
    summaryTa: 'தொலைபேசி ஆலோசனை',
    ta: 'தொலைபேசி',
    en: 'Phone Call',
    icon: 'call',
  },
  {
    value: 'Video Call',
    summaryTa: 'வீடியோ அழைப்பு',
    ta: 'வீடியோ அழைப்பு',
    en: 'Video Call',
    icon: 'videocam',
  },
];

export const TIME_SLOT_OPTIONS: SingleSelectOption[] = [
  {
    value: 'Morning (10:00 AM – 1:00 PM)',
    ta: 'காலை (10:00 AM – 1:00 PM)',
    en: 'Morning (10:00 AM – 1:00 PM)',
  },
  {
    value: 'Afternoon (2:00 PM – 5:00 PM)',
    ta: 'மதியம் (2:00 PM – 5:00 PM)',
    en: 'Afternoon (2:00 PM – 5:00 PM)',
  },
  {
    value: 'Evening (5:30 PM – 8:00 PM)',
    ta: 'மாலை (5:30 PM – 8:00 PM)',
    en: 'Evening (5:30 PM – 8:00 PM)',
  },
];

export interface LightboxEntry {
  key: string;
  src: string;
  caption: string;
}

export const LIGHTBOX_ITEMS: LightboxEntry[] = [
  ...GALLERY_ITEMS.map((item) => ({
    key: item.id,
    src: item.src,
    caption: item.caption,
  })),
  {
    key: 'hero-growth-badge',
    src: ASSETS.growthBadge,
    caption: 'ABHI FINTECH SOLUTIONS — M. Chandran Financial Planner LIC & Star Health Growth Badge',
  },
  {
    key: 'laptech-service',
    src: ASSETS.laptechService,
    caption: 'அருண் லேப்டெக் சொல்யூஷன்ஸ் — கணினி, மடிக்கணினி பழுதுபார்ப்பு மற்றும் நெட்வொர்க்கிங் சேவை',
  },
  {
    key: 'advisor-portrait',
    src: ASSETS.advisorPortrait,
    caption: 'M. சந்திரன் — LIC காப்பீட்டு முகவர் & Star Health ஆலோசகர்',
  },
  {
    key: 'service-advisor',
    src: ASSETS.serviceAdvisor,
    caption: 'குடும்ப நிதி ஆலோசனை',
  },
  {
    key: 'service-life',
    src: ASSETS.serviceLife,
    caption: 'வாழ்நாள் பாதுகாப்பு',
  },
  {
    key: 'star-health-family',
    src: ASSETS.starHealthFamily,
    caption: 'மருத்துவக் காப்பீடு',
  },
  {
    key: 'achievement-award',
    src: ASSETS.award,
    caption: 'Achievement — Mr. M. Chandran One Day Premium Millionaire LIC Recognition Award',
  },
];

export const LIGHTBOX_INDEX: Record<string, number> = LIGHTBOX_ITEMS.reduce(
  (acc, item, idx) => {
    acc[item.key] = idx;
    return acc;
  },
  {} as Record<string, number>
);
