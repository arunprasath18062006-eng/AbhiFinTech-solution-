export type Lang = 'ta' | 'en';

export type AccentKey = 'secondary' | 'indigo' | 'emerald' | 'coral' | 'azure' | 'primary';

export type LicCategory =
  | 'all'
  | 'endowment'
  | 'moneyback'
  | 'term'
  | 'pension'
  | 'ulip'
  | 'wholelife'
  | 'health'
  | 'micro';

export interface TextSegment {
  text: string;
  style: 'normal' | 'bold' | 'pill';
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  accent: AccentKey;
  iconColor: string;
  isFeatured: boolean;
  badgeTa?: string;
  badgeEn?: string;
  titleTa: string;
  titleEn: string;
}

export interface LicPlan {
  id: string;
  category: Exclude<LicCategory, 'all'>;
  accent: AccentKey;
  badgeTa: string;
  badgeEn: string;
  badgeBg: string;
  badgeText: string;
  ta: TextSegment[];
  en: TextSegment[];
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    "id": "gal-0",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrAswMLyrbok_ZpZ-CZgf6OvsBWQ1VAkL4nQqJB9mKaSqus8c4NgCeb2wDYUcgJNOZTN_HOt7PLa-CHETXD5rdjt6fKEOgE2fb2RCn1TfvKulRQDSLdfpp34pr5PkzKPxfJU0e24jSo0mEQOISyrfRfu3lMhadf-Ba-5Gx8WHKlrtcXvbafhRsrLyzukvWMQTAyioFmvRDSSQK_LvVYAb3d5h7iu-VtGnZN1D6i8BSsg7xZfnY10nPjZIQM",
    "alt": "LIC Har Pal Aapke Saath — Term, Endowment, Money Back, ULIP, Pension, Child, Health, and Retirement Plans",
    "caption": "LIC — Har Pal Aapke Saath: Financial Planning for Your Family Welfare",
    "accent": "secondary",
    "iconColor": "primary",
    "isFeatured": true,
    "badgeTa": "முழு குடும்பப் பார்வை",
    "badgeEn": "Complete Family Overview",
    "titleTa": "LIC — இன்றே திட்டமிடுங்கள், நாளையை சிறப்பாக்குங்கள் - LIC திட்ட வகைகள்",
    "titleEn": "LIC — Plan Today, Live Better Tomorrow - Different types of LIC plans"
  },
  {
    "id": "gal-1",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrDdRsoBZxXkdzp50AaxXDkNHrNp0lEPm5A-Zaa2shpFvQKh5Nl2ekHuMRA2L0Qu61_xLFk8nicvx9uD1X48WGSZTZ32vlgNjHECpxF1kRFQ1jDP6JegwfT9OXc335wYnjWaieY-m9EtWTm1EAHj6V9tu1JS3BCaRs_AwsZQhwB6_7QNq4v1wCXyCuQeWzF_auxtGgYJmAbgMa6mefCpIy1rgvyXnzpdx5NBG3cgCvBUVD1iWi5usKZ06Xj5",
    "alt": "LIC Jeevan Utsav plan poster",
    "caption": "Jeevan Utsav — Lifelong Guaranteed Income & Family Cover",
    "accent": "azure",
    "iconColor": "azure",
    "isFeatured": false,
    "titleTa": "Lifelong Income Plan with retirement corpus",
    "titleEn": "Lifelong Income Plan with retirement corpus"
  },
  {
    "id": "gal-2",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrDTTNEgFIpBhZfZQhycPtNt4OmOlElHid7GJlMIBO2IjYhBHo_GE6Wf1t87I-APdMUZbdWVmH4YEOIPzAJCjFXxgpZeXp9wUZvlppaGzdTmmnpllAPWRyraM_JMaP-fE1ShOei66MW902ivFCUhhzvHtjzeaWmnq8wjDy0akYrSo-iAEA6ZeUy47AXTpIocCsCq2dL4MwJF_rTs4H9ZfNHdN4lJLVcbJf4QCeg7AIxdaWnj6-P6YOUT",
    "alt": "LIC child education milestone poster",
    "caption": "Child Education & Future Milestone Plan",
    "accent": "indigo",
    "iconColor": "indigo",
    "isFeatured": false,
    "titleTa": "Deposit plan for pension, Lifetime beneift-Plan1",
    "titleEn": "Deposit plan for pension, Lifetime beneift-Plan1"
  },
  {
    "id": "gal-3",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrCjVz1tepNRRpwIXDvPVqCCjBXFztr51_-gO_iMyqaghcNOPXPXgcp7RUYFkpLo3KeGbVsonp3hkUGaUeJrb0XPgh-1xIBdGcJhi7jahvdzHhhS3KXPUi9aFrJhLWp8qqNdFOXVTM5M9rzn4ziORRN-jQOVGNJXTcedkmVTuoUH4Dz4WvcmSEqToEtRzvCTN5Mbu746qY9U7j_JEnQUU3hMf6v7Znln2JhPaxaF8KxV7S5YoJDYCjtF",
    "alt": "LIC savings and bonus plan poster",
    "caption": "Smart Savings & Guaranteed Bonus Growth",
    "accent": "emerald",
    "iconColor": "emerald",
    "isFeatured": false,
    "titleTa": "Deposit plan for pension, Lifetime beneift-Plan2",
    "titleEn": "Deposit plan for pension, Lifetime beneift-Plan2"
  },
  {
    "id": "gal-4",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrAcu4v_1nXF2xCAAFfbkrW68PA0zT0Q7HdzHKShnWViOxhI2IYItpOCg_8a8Tiydnj6QPMNO1lEHRNT0bEAA_Ge2wllyykdp9CuV-TS5zT0eOgjg_wtYLqSAudrGrR77dvbjHyAdq1Yl5HbhQYQ8WI-apiqIHk7Ko8moRIuGpfRAV5hK_Wz3uLFvajPd2wqxkGNqL4YuPv0LO_oqq2ifpOAK5ZCTd07fwNfmzy1SfYH_kybulWbP-y_stdB",
    "alt": "LIC family protection plan poster",
    "caption": "Family Protection & Risk Cover",
    "accent": "coral",
    "iconColor": "coral",
    "isFeatured": false,
    "titleTa": "Term plan as Family Risk Cover and Protection",
    "titleEn": "Term plan as Family Risk Cover and Protection"
  },
  {
    "id": "gal-5",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrCGuEsm_XLgLFzT8lpFdrW-PzF5He_vgdwktdes-g35C_XHvrYqotiGEi4e3uXMHd9Dl8OmyS8bFmsPkoDUCmVHXzluswumJSMz5nx-xvuc4ZYhQeW68XmbcQQhCjsrqHbBF777k1Z0HGbvmFDEHpOnw4iYT1iAEUpvDlfU4R0NTYtQBX5xKTB_ZBen5X801ZsSS6_dsRcnzDoZtnx3lJ8R-RSR8HnYpxYAQI_aKuAQAFc71JIGqCiBOu-U",
    "alt": "LIC Jeevan Labh poster",
    "caption": "Jeevan Labh — Limited Premium, High Return",
    "accent": "secondary",
    "iconColor": "on-gold-tint",
    "isFeatured": false,
    "titleTa": "Limited Pay Savings, Create retire corpus",
    "titleEn": "Limited Pay Savings, Create retire corpus"
  },
  {
    "id": "gal-6",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrADlJeBLhP2YCUGek95E2vM-d7axqmhIkPwOVWf-r8biHysBVzaXsIJ5YvzQNzdW9VzVpSmhfhppqF_a62O7LMDcOJ6B_9-1x8pqFVvI9TVCBz0BS_ZAX24Am65xLFIZUTrCnTv-Ewtjyej7GxJQVa1VS2RI_Hp1tm8Ew7Ew_D-41eVY1OklGult0hWXUPZx7RaKusAmwSMI1pYff8VsBbWoyEizw4cY-BsCOIjXb6jFXABGinogGDm",
    "alt": "LIC retirement pension poster",
    "caption": "Retirement & Regular Pension Income",
    "accent": "azure",
    "iconColor": "azure",
    "isFeatured": false,
    "titleTa": "LIC Sovereign Guarantee by Central Government",
    "titleEn": "LIC Sovereign Guarantee by Central Government"
  },
  {
    "id": "gal-7",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrD_3nXYNrQRJf4-Hcn_eIgaq-oCK75-BE7Fb2eD596vocPQFoInRXeSnxp8-bzSUgr28jJf3swXaSbWWLCGRl4DbHcynPkgW8xlI22RL9pFCVQLPg_RjSgK4jtlGbPvkPtHHQ2VMGxRe5SInTNELTj570nWiEcZgXk_ZVIDM6OeYuvYZSVgS2Tm_h7tOaJRpCpNm4tzrc8kjwaFalgWJ3WL-87TmI9ztVrPuFqgkZmD5ieNl2kSox6ppLk",
    "alt": "LIC term protection poster",
    "caption": "Family Financial Security & Term Cover",
    "accent": "indigo",
    "iconColor": "indigo",
    "isFeatured": false,
    "titleTa": "Life time pension with family protection",
    "titleEn": "Life time pension with family protection"
  },
  {
    "id": "gal-8",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrCU3cKUnLAQ6Jpuf4WdgXIDea42rCFsjf8JLDbiJ9fxSN1uvTfhYegTZ77YTBmML3vwfw5rNcwCDyb9d2--p--bzitHSfTxctixoaEvG8ooB8oB8a8uWKnLpsUlevG5ZBQqQAUWaHyISsoI81gaE2YwOPkUy_GkrdPhk9egUjZ2AuBcFYAhkQFr_96kRNx7apWJMj2r4kbL-FCTkxcuDyPYWRwZvQAbUnGYT5ZoaMDoonMeXFX-Hk9VcdA3",
    "alt": "Wealth creation visual guide",
    "caption": "Goal-Based Wealth Creation Plan",
    "accent": "emerald",
    "iconColor": "emerald",
    "isFeatured": false,
    "titleTa": "Wealth Creation with Life long pension",
    "titleEn": "Wealth Creation with Life long pension"
  },
  {
    "id": "gal-9",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrBuV-yiG_fSjpflpZw2Xnrnv7hqDjDsOSM3JR8arOCywlR1_cjhi376C9_fy-otHO-GTsgweApMQe0nBE8-ZFGAPJd5L0Xt2JkAGxmilrxU1exGd_SpfoWeySJgjxqun3F8IZjplkTWPUcIIyK6HoM72nOLJGrY5MyaMabEWcjn_W2V6AITxYaVWDxWSpJpFDe7eos-sKE3Dh_0HQM3vlAzL-yyNmvTPguFpJ_y0twX8Z4UlwE9DKdU0Xfb",
    "alt": "Child future visual guide",
    "caption": "Child Future & Higher Education",
    "accent": "coral",
    "iconColor": "coral",
    "isFeatured": false,
    "titleTa": "Child Higher education and bright Future",
    "titleEn": "Child Higher education and bright Future"
  },
  {
    "id": "gal-10",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrD3nfyyHNv-pr1OTuACPzSgrIF-xMlFbit31dEN9S627pDG-C_zgEbY5Pn_VmTwekRlBKv2Z2FHNYu-XrIkAG07LYARB7nBmmDoJICfF_KCSdLKYz2wFE_GpT6i34VNmL_Jacrt-eX5vqF1Qjp0Ef57YEoQDma7VRK-tl1oUpNPf6ngpasyiBUc9mBIxUG-2NUxUSiGIKLAQnCgoQMV1LswqARoP-YRBifiSzKbCiJqy-qqpFlARj3mUyM",
    "alt": "Family welfare visual guide",
    "caption": "Long-Term Family Welfare Cover",
    "accent": "secondary",
    "iconColor": "on-gold-tint",
    "isFeatured": false,
    "titleTa": "Pension plan and E-property for Family Welfare",
    "titleEn": "Pension plan and E-property for Family Welfare"
  },
  {
    "id": "gal-11",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrAmkESwIWoKvw6NN2-kgZJ3A4jP5gBjw_v6WWOL0YsJuLfXTQ_EXMsh0QuelKuFBF8x2Jdi5lJcxglhJnernbYZHRmK_0S4kBkRZ3ErWMCj2rvZdVYyNe6W70vsxaWibKACFdu89I_-0uVLIR5TwsTNJJl2g9fLSi3TSte2JVsUKKJCeFgzyMgMSddMORzsFTgolMHM-zfy5q3iNJZk7ayAsxuOY_xP1yWK_-uqefs0yehYWGL1UDojg9nj",
    "alt": "Guaranteed returns visual guide",
    "caption": "Guaranteed Returns & Protection",
    "accent": "azure",
    "iconColor": "azure",
    "isFeatured": false,
    "titleTa": "Child Higher education to ensure the AIM",
    "titleEn": "Child Higher education to ensure the AIM"
  },
  {
    "id": "gal-12",
    "src": "https://lh3.googleusercontent.com/aida/ALJJyrBAs-uRQl2J6DtIr_H_sSSRgwm76s1vUpurOtwY5r5rtSrgtGVxb2bJCitqsfdOl1vUx89gb_ALlJJRO-E7SqiibYXfaeQtBp2j2XKZmFmlrR6AHNvvN5XCWdpCIktQiOkC-fYm7VL07HcvavWn91ruHxhQcIki9z5VK8oQn1_X3f5TMSDyhkzinOhIlsvFLINnElHcIAqTiiarY-WDA5pf4hVtarhR6509qA775JHvS_HgnmslpKAU62Dy",
    "alt": "Family protection roadmap visual guide",
    "caption": "Complete Family Protection Roadmap",
    "accent": "emerald",
    "iconColor": "emerald",
    "isFeatured": false,
    "titleTa": "Different savings to different benefits",
    "titleEn": "Different savings to different benefits"
  }
];

export const LIC_PLANS: LicPlan[] = [
  {
    "id": "lic-1",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "ஆயுள் காப்பீட்டுடன் போனஸ்",
        "style": "pill"
      },
      {
        "text": " தரும் ",
        "style": "normal"
      },
      {
        "text": "பாரம்பரிய சேமிப்பு திட்டம்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Traditional savings plan",
        "style": "bold"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "life cover & annual bonus",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-2",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "முதிர்வுத் தொகையுடன் போனஸ்",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "வாழ்நாள் ஆயுள் காப்பீடு",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Maturity payout with bonus",
        "style": "pill"
      },
      {
        "text": " plus ",
        "style": "normal"
      },
      {
        "text": "lifelong life insurance cover",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-3",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "ஒருமுறை முதலீட்டில்",
        "style": "pill"
      },
      {
        "text": " ஆயுள் காப்பீடு, ",
        "style": "normal"
      },
      {
        "text": "போனஸ் & கடன் வசதி",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Single-premium",
        "style": "pill"
      },
      {
        "text": " investment with ",
        "style": "normal"
      },
      {
        "text": "life cover, bonus & loan facility",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-4",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "குழந்தைகள் எதிர்காலத்திற்கு",
        "style": "bold"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "ஆண்டு குடும்ப வருமானம்",
        "style": "pill"
      },
      {
        "text": " மற்றும் முதிர்வுத் தொகை.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "For children's future",
        "style": "bold"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "annual family income",
        "style": "pill"
      },
      {
        "text": " and maturity corpus.",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-5",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "குறைந்த காலம் (10, 15, 16 வருடம்)",
        "style": "pill"
      },
      {
        "text": " செலுத்தி ",
        "style": "normal"
      },
      {
        "text": "அதிக முதிர்வுப் பலன்",
        "style": "bold"
      },
      {
        "text": " பெறலாம்.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Limited-pay (10, 15, 16 yrs)",
        "style": "pill"
      },
      {
        "text": " plan offering ",
        "style": "normal"
      },
      {
        "text": "high maturity returns",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-6",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "உத்தரவாத வருமானம்",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "ஆயுள் காப்பீடு",
        "style": "bold"
      },
      {
        "text": " தரும் சிறப்பு சேமிப்பு திட்டம்.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Special savings plan providing ",
        "style": "normal"
      },
      {
        "text": "guaranteed income",
        "style": "pill"
      },
      {
        "text": " and ",
        "style": "normal"
      },
      {
        "text": "life cover",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-7",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "ஒவ்வொரு ஆண்டும் ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத கூடுதல் தொகை",
        "style": "pill"
      },
      {
        "text": " சேரும் ",
        "style": "normal"
      },
      {
        "text": "உறுதியான சேமிப்பு திட்டம்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Guaranteed savings plan",
        "style": "bold"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "yearly guaranteed additions",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-8",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "6–12 ஆண்டுகள் மட்டும்",
        "style": "pill"
      },
      {
        "text": " செலுத்தி ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத சேமிப்பு",
        "style": "bold"
      },
      {
        "text": " உருவாக்கும் திட்டம்.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Pay only 6–12 years",
        "style": "pill"
      },
      {
        "text": " to build a ",
        "style": "normal"
      },
      {
        "text": "guaranteed maturity corpus",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-9",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "இருவர் காப்பீடு",
    "badgeEn": "Joint Cover",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "ஒருமுறை செலுத்தி",
        "style": "pill"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "கணவன்-மனைவி இருவருக்கும்",
        "style": "bold"
      },
      {
        "text": " காப்பீடு தரும் கூட்டுத் திட்டம்.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Single-premium joint life cover",
        "style": "pill"
      },
      {
        "text": " protecting ",
        "style": "normal"
      },
      {
        "text": "both husband & wife",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-10",
    "category": "endowment",
    "accent": "secondary",
    "badgeTa": "இருவர் காப்பீடு",
    "badgeEn": "Joint Cover",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "குறைந்த காலம் செலுத்தி ",
        "style": "normal"
      },
      {
        "text": "தம்பதியர் இருவருக்கும் பாதுகாப்பு",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "முதிர்வுத் தொகை",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Limited-pay joint cover",
        "style": "bold"
      },
      {
        "text": " for couples with ",
        "style": "normal"
      },
      {
        "text": "maturity benefit",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-11",
    "category": "micro",
    "accent": "secondary",
    "badgeTa": "சிறு சேமிப்பு",
    "badgeEn": "Micro Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "குறைந்த தவணையில் எளிய சேமிப்பு",
        "style": "pill"
      },
      {
        "text": ", ஆட்டோ-கவர் மற்றும் ",
        "style": "normal"
      },
      {
        "text": "கூடுதல் போனஸ்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Affordable small savings",
        "style": "pill"
      },
      {
        "text": " with auto-cover and ",
        "style": "normal"
      },
      {
        "text": "loyalty bonus",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-12",
    "category": "micro",
    "accent": "secondary",
    "badgeTa": "சிறு சேமிப்பு",
    "badgeEn": "Micro Savings",
    "badgeBg": "gold-tint",
    "badgeText": "on-gold-tint",
    "ta": [
      {
        "text": "அனைவருக்கும் ஏற்ற சிறு காப்பீடு",
        "style": "bold"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத சேமிப்புடன் குடும்பப் பாதுகாப்பு",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Accessible micro-insurance",
        "style": "bold"
      },
      {
        "text": " offering ",
        "style": "normal"
      },
      {
        "text": "guaranteed savings & family cover",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-13",
    "category": "moneyback",
    "accent": "indigo",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "badgeBg": "indigo-tint",
    "badgeText": "on-indigo-tint",
    "ta": [
      {
        "text": "5, 10, 15-வது ஆண்டுகளில் 20% பணம்",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "20-வது ஆண்டில் 40% + போனஸ்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "20% payout at yrs 5, 10, 15",
        "style": "pill"
      },
      {
        "text": " and ",
        "style": "normal"
      },
      {
        "text": "40% + bonus at year 20",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-14",
    "category": "moneyback",
    "accent": "indigo",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "badgeBg": "indigo-tint",
    "badgeText": "on-indigo-tint",
    "ta": [
      {
        "text": "5, 10, 15, 20-வது ஆண்டுகளில் 15% பணம்",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "25-வது ஆண்டில் 40% + போனஸ்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "15% payout at yrs 5, 10, 15, 20",
        "style": "pill"
      },
      {
        "text": " and ",
        "style": "normal"
      },
      {
        "text": "40% + bonus at year 25",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-15",
    "category": "moneyback",
    "accent": "indigo",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "badgeBg": "indigo-tint",
    "badgeText": "on-indigo-tint",
    "ta": [
      {
        "text": "உயர் மதிப்புள்ள பணம் திரும்ப திட்டம்",
        "style": "bold"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத கூடுதல் போனஸ்",
        "style": "pill"
      },
      {
        "text": " உண்டு.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "High-value money-back plan",
        "style": "bold"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "guaranteed additions & bonus",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-16",
    "category": "moneyback",
    "accent": "indigo",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "badgeBg": "indigo-tint",
    "badgeText": "on-indigo-tint",
    "ta": [
      {
        "text": "பெண்களுக்கான சிறப்பு சேமிப்பு",
        "style": "pill"
      },
      {
        "text": " & பணம் திரும்ப திட்டம், ",
        "style": "normal"
      },
      {
        "text": "ஆட்டோ-கவர் வசதியுடன்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Exclusive women's savings",
        "style": "pill"
      },
      {
        "text": " & money-back plan with ",
        "style": "normal"
      },
      {
        "text": "auto-cover",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-17",
    "category": "moneyback",
    "accent": "indigo",
    "badgeTa": "குழந்தைகள் திட்டம்",
    "badgeEn": "Child Plan",
    "badgeBg": "indigo-tint",
    "badgeText": "on-indigo-tint",
    "ta": [
      {
        "text": "18, 20, 22 வயதில் பணம் திரும்பப் பெறலாம்",
        "style": "pill"
      },
      {
        "text": "; ",
        "style": "normal"
      },
      {
        "text": "25 வயதில் 40% + போனஸ்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Survival payouts at ages 18, 20, 22",
        "style": "pill"
      },
      {
        "text": " and ",
        "style": "normal"
      },
      {
        "text": "40% + bonus at age 25",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-18",
    "category": "moneyback",
    "accent": "indigo",
    "badgeTa": "குழந்தைகள் திட்டம்",
    "badgeEn": "Child Plan",
    "badgeBg": "indigo-tint",
    "badgeText": "on-indigo-tint",
    "ta": [
      {
        "text": "20–24 வயதில் கல்லூரி கட்டணத்திற்கான பணம்",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "25 வயதில் முதிர்வுப் போனஸ்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "College fee payouts (ages 20–24)",
        "style": "pill"
      },
      {
        "text": " plus ",
        "style": "normal"
      },
      {
        "text": "maturity bonus at 25",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-19",
    "category": "moneyback",
    "accent": "indigo",
    "badgeTa": "குழந்தைகள் திட்டம்",
    "badgeEn": "Child Plan",
    "badgeBg": "indigo-tint",
    "badgeText": "on-indigo-tint",
    "ta": [
      {
        "text": "குழந்தைகள் உயர்கல்விக்காக",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "₹1,000-க்கு ₹80 உத்தரவாத கூடுதல் போனஸ்",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "For child higher education",
        "style": "bold"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "guaranteed ₹80 addition per ₹1,000",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-20",
    "category": "term",
    "accent": "coral",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "badgeBg": "coral-tint",
    "badgeText": "on-coral-tint",
    "ta": [
      {
        "text": "இளைஞர்களுக்கு (18–45 வயது)",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "குறைந்த கட்டணத்தில் அதிக ஆயுள் பாதுகாப்பு",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "High life cover at low premiums",
        "style": "pill"
      },
      {
        "text": " for young adults (",
        "style": "normal"
      },
      {
        "text": "ages 18–45",
        "style": "bold"
      },
      {
        "text": ").",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-21",
    "category": "term",
    "accent": "coral",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "badgeBg": "coral-tint",
    "badgeText": "on-coral-tint",
    "ta": [
      {
        "text": "வீடு, கல்வி & தொழில் கடன்களிலிருந்து",
        "style": "pill"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "குடும்பத்தைப் பாதுகாக்கும் திட்டம்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Protects your family from ",
        "style": "normal"
      },
      {
        "text": "home, education & business loans",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-22",
    "category": "term",
    "accent": "coral",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "badgeBg": "coral-tint",
    "badgeText": "on-coral-tint",
    "ta": [
      {
        "text": "₹2 கோடி+ வரை உயர்மதிப்பு ஆயுள் பாதுகாப்பு",
        "style": "pill"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "நிலைத்த அல்லது உயரும் கவர்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "High sum assured ₹2 Cr+ life cover",
        "style": "pill"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "level or increasing options",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-23",
    "category": "term",
    "accent": "coral",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "badgeBg": "coral-tint",
    "badgeText": "on-coral-tint",
    "ta": [
      {
        "text": "எளிய விதிமுறைகளுடன்",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "குடும்பப் பாதுகாப்பிற்கான அடிப்படை டேர்ம் காப்பீடு",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Simple, straightforward ",
        "style": "normal"
      },
      {
        "text": "term insurance for essential family security",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-24",
    "category": "term",
    "accent": "coral",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "badgeBg": "coral-tint",
    "badgeText": "on-coral-tint",
    "ta": [
      {
        "text": "₹5L–₹24L வரை எளிய ஆயுள் காப்பீடு",
        "style": "pill"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "ஒருமுறை, குறுகிய அல்லது தொடர் தவணை",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Simple ₹5L–₹24L term cover",
        "style": "pill"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "single, limited, or regular pay",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-25",
    "category": "pension",
    "accent": "emerald",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "badgeBg": "emerald-tint",
    "badgeText": "on-emerald-tint",
    "ta": [
      {
        "text": "உடனடி வாழ்நாள் ஓய்வூதியம்",
        "style": "pill"
      },
      {
        "text": " — ",
        "style": "normal"
      },
      {
        "text": "10 வகையான பென்ஷன் தேர்வுகளுடன்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Immediate lifelong pension",
        "style": "pill"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "10 flexible annuity options",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-26",
    "category": "pension",
    "accent": "emerald",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "badgeBg": "emerald-tint",
    "badgeText": "on-emerald-tint",
    "ta": [
      {
        "text": "ஒருமுறை முதலீட்டில்",
        "style": "bold"
      },
      {
        "text": " எதிர்காலத்திற்கான ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத வாழ்நாள் ஓய்வூதியம்",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Single-premium deferred plan",
        "style": "bold"
      },
      {
        "text": " for ",
        "style": "normal"
      },
      {
        "text": "guaranteed lifelong pension",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-27",
    "category": "pension",
    "accent": "emerald",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "badgeBg": "emerald-tint",
    "badgeText": "on-emerald-tint",
    "ta": [
      {
        "text": "தனிநபர் & தம்பதியருக்கான",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "உடனடி ஓய்வூதியம்",
        "style": "pill"
      },
      {
        "text": ", பண எடுப்பு வசதியுடன்.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Immediate pension",
        "style": "pill"
      },
      {
        "text": " for ",
        "style": "normal"
      },
      {
        "text": "individuals or couples",
        "style": "bold"
      },
      {
        "text": " with liquidity option.",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-28",
    "category": "pension",
    "accent": "emerald",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "badgeBg": "emerald-tint",
    "badgeText": "on-emerald-tint",
    "ta": [
      {
        "text": "உடனடி ஓய்வூதியம்",
        "style": "bold"
      },
      {
        "text": " — ஆயுளுக்குப் பின் ",
        "style": "normal"
      },
      {
        "text": "100% முதலீட்டுத் தொகை திரும்பப் பெறலாம்",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Immediate annuity",
        "style": "bold"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "100% purchase price return",
        "style": "pill"
      },
      {
        "text": " to nominee.",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-29",
    "category": "pension",
    "accent": "emerald",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "badgeBg": "emerald-tint",
    "badgeText": "on-emerald-tint",
    "ta": [
      {
        "text": "தொடர் அல்லது ஒருமுறை முதலீட்டில்",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத வாழ்நாள் ஓய்வூதியம்",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Guaranteed lifelong annuity",
        "style": "pill"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "regular or single-pay options",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-30",
    "category": "ulip",
    "accent": "primary",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "badgeBg": "navy-tint",
    "badgeText": "on-navy-tint",
    "ta": [
      {
        "text": "ஒருமுறை முதலீட்டில்",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "சந்தை சார்ந்த வளர்ச்சி & ஆயுள் காப்பீடு",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Single-premium ULIP",
        "style": "bold"
      },
      {
        "text": " combining ",
        "style": "normal"
      },
      {
        "text": "market-linked growth & life cover",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-31",
    "category": "ulip",
    "accent": "primary",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "badgeBg": "navy-tint",
    "badgeText": "on-navy-tint",
    "ta": [
      {
        "text": "நிஃப்டி குறியீடு சார்ந்த வளர்ச்சியுடன்",
        "style": "pill"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத போனஸ் & காப்பீடு",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Nifty index-linked growth",
        "style": "pill"
      },
      {
        "text": " with ",
        "style": "normal"
      },
      {
        "text": "guaranteed additions & cover",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-32",
    "category": "ulip",
    "accent": "primary",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "badgeBg": "navy-tint",
    "badgeText": "on-navy-tint",
    "ta": [
      {
        "text": "4 நிதித் தேர்வுகள்",
        "style": "pill"
      },
      {
        "text": ", இலவச மாற்றம் மற்றும் ",
        "style": "normal"
      },
      {
        "text": "உத்தரவாத கூடுதல் பலன்கள்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "4 fund choices",
        "style": "pill"
      },
      {
        "text": ", free switches, and ",
        "style": "normal"
      },
      {
        "text": "guaranteed loyalty additions",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-33",
    "category": "ulip",
    "accent": "primary",
    "badgeTa": "யூலிப் ஓய்வூதியம்",
    "badgeEn": "ULIP Pension",
    "badgeBg": "navy-tint",
    "badgeText": "on-navy-tint",
    "ta": [
      {
        "text": "சந்தை வளர்ச்சியுடன்",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "ஓய்வூதிய நிதி உருவாக்கும் யூலிப் திட்டம்",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Market-linked ULIP",
        "style": "bold"
      },
      {
        "text": " designed to build a ",
        "style": "normal"
      },
      {
        "text": "strong retirement corpus",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-34",
    "category": "ulip",
    "accent": "primary",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "badgeBg": "navy-tint",
    "badgeText": "on-navy-tint",
    "ta": [
      {
        "text": "ஆண்டு தவணையின் 40 மடங்கு ஆயுள் காப்பீடு",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "நிதி வளர்ச்சி",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "40x annual premium life cover",
        "style": "pill"
      },
      {
        "text": " combined with ",
        "style": "normal"
      },
      {
        "text": "market fund growth",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-35",
    "category": "wholelife",
    "accent": "azure",
    "badgeTa": "முழு ஆயுள்",
    "badgeEn": "Whole Life",
    "badgeBg": "azure-tint",
    "badgeText": "on-azure-tint",
    "ta": [
      {
        "text": "100 வயது வரை ஆண்டுக்கு 8% உத்தரவாத வருமானம்",
        "style": "pill"
      },
      {
        "text": " மற்றும் ",
        "style": "normal"
      },
      {
        "text": "முதிர்வு போனஸ்",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "8% guaranteed annual income up to age 100",
        "style": "pill"
      },
      {
        "text": " plus ",
        "style": "normal"
      },
      {
        "text": "maturity bonus",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-36",
    "category": "wholelife",
    "accent": "azure",
    "badgeTa": "முழு ஆயுள்",
    "badgeEn": "Whole Life",
    "badgeBg": "azure-tint",
    "badgeText": "on-azure-tint",
    "ta": [
      {
        "text": "தவணை முடிந்த பின் ",
        "style": "normal"
      },
      {
        "text": "வாழ்நாள் முழுவதும் ஆண்டுக்கு 10% உத்தரவாத வருமானம்",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "10% guaranteed lifelong annual income",
        "style": "pill"
      },
      {
        "text": " after ",
        "style": "normal"
      },
      {
        "text": "premium term ends",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-37",
    "category": "wholelife",
    "accent": "azure",
    "badgeTa": "முழு ஆயுள்",
    "badgeEn": "Whole Life",
    "badgeBg": "azure-tint",
    "badgeText": "on-azure-tint",
    "ta": [
      {
        "text": "ஒருமுறை செலுத்தி",
        "style": "bold"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "வாழ்நாள் முழுவதும் ஆண்டுக்கு 10% வருமானம்",
        "style": "pill"
      },
      {
        "text": " பெறும் திட்டம்.",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Single-pay whole life plan",
        "style": "bold"
      },
      {
        "text": " delivering ",
        "style": "normal"
      },
      {
        "text": "10% annual income for life",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-38",
    "category": "health",
    "accent": "primary",
    "badgeTa": "மருத்துவம்",
    "badgeEn": "Health",
    "badgeBg": "navy-tint",
    "badgeText": "on-navy-tint",
    "ta": [
      {
        "text": "புற்றுநோய் கண்டறியப்பட்டால் நிதி உதவி",
        "style": "pill"
      },
      {
        "text": ", வருமானம் மற்றும் ",
        "style": "normal"
      },
      {
        "text": "தவணைத் தள்ளுபடி",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Cancer diagnosis lump-sum cover",
        "style": "pill"
      },
      {
        "text": ", income benefit & ",
        "style": "normal"
      },
      {
        "text": "premium waiver",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  },
  {
    "id": "lic-39",
    "category": "health",
    "accent": "primary",
    "badgeTa": "மருத்துவம்",
    "badgeEn": "Health",
    "badgeBg": "navy-tint",
    "badgeText": "on-navy-tint",
    "ta": [
      {
        "text": "மருத்துவமனை சிகிச்சை & பெரிய அறுவை சிகிச்சைகளுக்கு",
        "style": "pill"
      },
      {
        "text": " ",
        "style": "normal"
      },
      {
        "text": "நிலையான நிதி உதவி",
        "style": "bold"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ],
    "en": [
      {
        "text": "Fixed cash benefit",
        "style": "bold"
      },
      {
        "text": " for ",
        "style": "normal"
      },
      {
        "text": "hospitalization & major surgeries",
        "style": "pill"
      },
      {
        "text": ".",
        "style": "normal"
      }
    ]
  }
];
