import React from 'react';
import { ServiceCategory } from '../types';

export type VisualThemeKey =
  | 'saffron'
  | 'indigo'
  | 'sky'
  | 'emerald'
  | 'violet'
  | 'amber'
  | 'cyan'
  | 'rose'
  | 'teal'
  | 'slate';

export type ServiceVisualVariant =
  | 'aadhaar-new'
  | 'aadhaar-update'
  | 'passport'
  | 'pan'
  | 'voter-id'
  | 'voter-id-update'
  | 'domicile'
  | 'caste-scst'
  | 'caste-obc'
  | 'pension-elder'
  | 'pension-widow'
  | 'pension-disability'
  | 'dl-learner'
  | 'dl-permanent'
  | 'dl-renewal'
  | 'dl-duplicate'
  | 'rc-transfer'
  | 'hsrp'
  | 'health-pmjay'
  | 'health-medicine'
  | 'health-maternal'
  | 'edu-scholarship'
  | 'edu-school'
  | 'edu-digital'
  | 'scheme-kisan'
  | 'scheme-insurance'
  | 'housing-urban'
  | 'housing-rural'
  | 'housing-mutation'
  | 'emp-ncs'
  | 'emp-msme'
  | 'emp-nrega'
  | 'util-solar'
  | 'util-lpg'
  | 'util-water'
  | 'generic';

export interface ServiceVisualMeta {
  tag: string;
  variant: ServiceVisualVariant;
  theme: VisualThemeKey;
}

interface ThemeStyle {
  backdrop: string;
  border: string;
  tagClass: string;
  categoryClass: string;
  accentHex: string;
  secondaryHex: string;
}

const THEME_STYLES: Record<VisualThemeKey, ThemeStyle> = {
  saffron: {
    backdrop:
      'bg-gradient-to-br from-orange-50 via-amber-50/70 to-white dark:from-[#1f1208] dark:via-[#16110c] dark:to-[#0c0c0e]',
    border: 'border-orange-200/80 dark:border-orange-500/20',
    tagClass:
      'bg-orange-100/90 text-orange-900 border-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#f97316',
    secondaryHex: '#0ea5e9',
  },
  indigo: {
    backdrop:
      'bg-gradient-to-br from-indigo-50 via-blue-50/70 to-white dark:from-[#0f1326] dark:via-[#0d101c] dark:to-[#0c0c0e]',
    border: 'border-indigo-200/80 dark:border-indigo-500/20',
    tagClass:
      'bg-indigo-100/90 text-indigo-900 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#6366f1',
    secondaryHex: '#f59e0b',
  },
  sky: {
    backdrop:
      'bg-gradient-to-br from-sky-50 via-cyan-50/70 to-white dark:from-[#081924] dark:via-[#0b131b] dark:to-[#0c0c0e]',
    border: 'border-sky-200/80 dark:border-sky-500/20',
    tagClass:
      'bg-sky-100/90 text-sky-900 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#0284c7',
    secondaryHex: '#38bdf8',
  },
  emerald: {
    backdrop:
      'bg-gradient-to-br from-emerald-50 via-teal-50/60 to-white dark:from-[#071c15] dark:via-[#0a1512] dark:to-[#0c0c0e]',
    border: 'border-emerald-200/80 dark:border-emerald-500/20',
    tagClass:
      'bg-emerald-100/90 text-emerald-900 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#10b981',
    secondaryHex: '#0d9488',
  },
  violet: {
    backdrop:
      'bg-gradient-to-br from-violet-50 via-purple-50/60 to-white dark:from-[#171026] dark:via-[#120e1c] dark:to-[#0c0c0e]',
    border: 'border-violet-200/80 dark:border-violet-500/20',
    tagClass:
      'bg-violet-100/90 text-violet-900 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#8b5cf6',
    secondaryHex: '#a78bfa',
  },
  amber: {
    backdrop:
      'bg-gradient-to-br from-amber-50 via-yellow-50/60 to-white dark:from-[#1d1507] dark:via-[#15110a] dark:to-[#0c0c0e]',
    border: 'border-amber-200/80 dark:border-amber-500/20',
    tagClass:
      'bg-amber-100/90 text-amber-900 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#d97706',
    secondaryHex: '#14b8a6',
  },
  cyan: {
    backdrop:
      'bg-gradient-to-br from-cyan-50 via-slate-50 to-white dark:from-[#081a20] dark:via-[#0b1318] dark:to-[#0c0c0e]',
    border: 'border-cyan-200/80 dark:border-cyan-500/20',
    tagClass:
      'bg-cyan-100/90 text-cyan-900 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#06b6d4',
    secondaryHex: '#3b82f6',
  },
  rose: {
    backdrop:
      'bg-gradient-to-br from-rose-50 via-pink-50/60 to-white dark:from-[#210c14] dark:via-[#160d12] dark:to-[#0c0c0e]',
    border: 'border-rose-200/80 dark:border-rose-500/20',
    tagClass:
      'bg-rose-100/90 text-rose-900 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#e11d48',
    secondaryHex: '#10b981',
  },
  teal: {
    backdrop:
      'bg-gradient-to-br from-teal-50 via-emerald-50/60 to-white dark:from-[#081b1a] dark:via-[#0b1414] dark:to-[#0c0c0e]',
    border: 'border-teal-200/80 dark:border-teal-500/20',
    tagClass:
      'bg-teal-100/90 text-teal-900 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#0d9488',
    secondaryHex: '#38bdf8',
  },
  slate: {
    backdrop:
      'bg-gradient-to-br from-slate-100 via-slate-50 to-white dark:from-[#12151c] dark:via-[#0e1015] dark:to-[#0c0c0e]',
    border: 'border-slate-200 dark:border-zinc-800',
    tagClass:
      'bg-slate-200/80 text-slate-800 border-slate-300 dark:bg-zinc-800 dark:text-slate-200 dark:border-zinc-700',
    categoryClass:
      'bg-white/85 text-slate-700 border-slate-200/80 dark:bg-zinc-900/90 dark:text-slate-300 dark:border-zinc-700/80',
    accentHex: '#3b82f6',
    secondaryHex: '#64748b',
  },
};

const SERVICE_VISUAL_REGISTRY: Record<string, ServiceVisualMeta> = {
  // Aadhaar
  'aadhaar-enrolment': { tag: 'AADHAAR', variant: 'aadhaar-new', theme: 'saffron' },
  'aadhaar-update': { tag: 'AADHAAR · UPDATE', variant: 'aadhaar-update', theme: 'saffron' },

  // Passport
  'passport-application': { tag: 'PASSPORT', variant: 'passport', theme: 'indigo' },
  'passport-renewal': { tag: 'PASSPORT · RE-ISSUE', variant: 'passport', theme: 'indigo' },

  // PAN / Tax
  'pan-card-services': { tag: 'PAN CARD', variant: 'pan', theme: 'sky' },
  'pan-new': { tag: 'PAN CARD', variant: 'pan', theme: 'sky' },
  'pan-correction': { tag: 'PAN · TAXATION', variant: 'pan', theme: 'sky' },

  // Voter ID
  'voter-id-new': { tag: 'VOTER ID', variant: 'voter-id', theme: 'emerald' },
  'voter-id-update': { tag: 'VOTER ID · UPDATE', variant: 'voter-id-update', theme: 'emerald' },

  // Domicile & Caste Certificates
  'cg-domicile-certificate': { tag: 'DOMICILE', variant: 'domicile', theme: 'emerald' },
  'domicile-certificate': { tag: 'DOMICILE', variant: 'domicile', theme: 'emerald' },
  'cg-caste-scst': { tag: 'CASTE · SC/ST', variant: 'caste-scst', theme: 'violet' },
  'cg-caste-obc': { tag: 'CASTE · OBC', variant: 'caste-obc', theme: 'violet' },
  'caste-certificate': { tag: 'CASTE CERT', variant: 'caste-scst', theme: 'violet' },

  // Pensions
  'cg-pension-ignoaps': { tag: 'OLD AGE PENSION', variant: 'pension-elder', theme: 'amber' },
  'cg-pension-ignwps': { tag: 'WIDOW PENSION', variant: 'pension-widow', theme: 'amber' },
  'cg-pension-igndps': { tag: 'DISABILITY PENSION', variant: 'pension-disability', theme: 'amber' },
  'social-pensions': { tag: 'NSAP PENSION', variant: 'pension-elder', theme: 'amber' },

  // Transport & Driving Licence
  'dl-learners': { tag: 'LEARNER DL', variant: 'dl-learner', theme: 'cyan' },
  'dl-permanent': { tag: 'PERMANENT DL', variant: 'dl-permanent', theme: 'cyan' },
  'dl-renewal': { tag: 'DL RENEWAL', variant: 'dl-renewal', theme: 'cyan' },
  'dl-duplicate': { tag: 'DUPLICATE DL', variant: 'dl-duplicate', theme: 'cyan' },
  'driving-licence': { tag: 'DRIVING LICENCE', variant: 'dl-permanent', theme: 'cyan' },
  'vehicle-rc-transfer': { tag: 'VEHICLE RC', variant: 'rc-transfer', theme: 'slate' },
  'hsrp-booking': { tag: 'HSRP PLATE', variant: 'hsrp', theme: 'slate' },

  // Health
  'ayushman-bharat-pmjay': { tag: 'PM-JAY HEALTH', variant: 'health-pmjay', theme: 'rose' },
  'pm-janaushadhi': { tag: 'JANAUSHADHI', variant: 'health-medicine', theme: 'emerald' },
  'immunization-mcp-card': { tag: 'MCP HEALTH', variant: 'health-maternal', theme: 'rose' },

  // Education
  'national-scholarship-portal': { tag: 'NSP SCHOLARSHIP', variant: 'edu-scholarship', theme: 'indigo' },
  'rte-admission': { tag: 'RTE 25% SEATS', variant: 'edu-school', theme: 'sky' },
  'pm-evidya': { tag: 'PM-eVIDYA', variant: 'edu-digital', theme: 'indigo' },

  // Government Schemes
  'pm-kisan-samman-nidhi': { tag: 'PM-KISAN', variant: 'scheme-kisan', theme: 'emerald' },
  'pm-suraksha-bima': { tag: 'PMSBY BIMA', variant: 'scheme-insurance', theme: 'teal' },

  // Housing & Property
  'pmay-urban': { tag: 'PMAY URBAN', variant: 'housing-urban', theme: 'teal' },
  'pmay-gramin': { tag: 'PMAY GRAMIN', variant: 'housing-rural', theme: 'teal' },
  'property-mutation': { tag: 'E-KHATA', variant: 'housing-mutation', theme: 'slate' },

  // Employment
  'ncs-job-seeker': { tag: 'NCS CAREERS', variant: 'emp-ncs', theme: 'sky' },
  'pmegp-subsidy': { tag: 'PMEGP MSME', variant: 'emp-msme', theme: 'amber' },
  'mgnrega-job-card': { tag: 'MGNREGA', variant: 'emp-nrega', theme: 'emerald' },

  // Utilities
  'pm-surya-ghar': { tag: 'SOLAR ROOFTOP', variant: 'util-solar', theme: 'amber' },
  'pm-ujjwala-yojana': { tag: 'UJJWALA LPG', variant: 'util-lpg', theme: 'saffron' },
  'jal-jeevan-mission': { tag: 'JAL JEEVAN', variant: 'util-water', theme: 'cyan' },
};

export const getServiceVisualMeta = (
  serviceId?: string,
  category?: ServiceCategory | string,
  iconName?: string
): ServiceVisualMeta => {
  if (serviceId && SERVICE_VISUAL_REGISTRY[serviceId]) {
    return SERVICE_VISUAL_REGISTRY[serviceId];
  }

  // Fallback by category / iconName for extensibility
  const normalizedCat = (category || '').toLowerCase();
  if (normalizedCat.includes('identity') || iconName === 'Fingerprint') {
    return { tag: 'IDENTITY', variant: 'aadhaar-new', theme: 'saffron' };
  }
  if (normalizedCat.includes('travel') || normalizedCat.includes('passport')) {
    return { tag: 'TRAVEL', variant: 'passport', theme: 'indigo' };
  }
  if (normalizedCat.includes('tax') || iconName === 'CreditCard') {
    return { tag: 'TAXATION', variant: 'pan', theme: 'sky' };
  }
  if (normalizedCat.includes('cert')) {
    return { tag: 'CERTIFICATE', variant: 'domicile', theme: 'emerald' };
  }
  if (normalizedCat.includes('pension')) {
    return { tag: 'PENSION', variant: 'pension-elder', theme: 'amber' };
  }
  if (normalizedCat.includes('transport') || iconName === 'Car') {
    return { tag: 'TRANSPORT', variant: 'dl-permanent', theme: 'cyan' };
  }
  if (normalizedCat.includes('health') || iconName === 'HeartPulse') {
    return { tag: 'HEALTHCARE', variant: 'health-pmjay', theme: 'rose' };
  }
  if (normalizedCat.includes('edu') || iconName === 'GraduationCap') {
    return { tag: 'EDUCATION', variant: 'edu-scholarship', theme: 'indigo' };
  }
  if (normalizedCat.includes('hous') || iconName === 'Home') {
    return { tag: 'HOUSING', variant: 'housing-urban', theme: 'teal' };
  }
  if (normalizedCat.includes('employ') || iconName === 'Briefcase') {
    return { tag: 'EMPLOYMENT', variant: 'emp-ncs', theme: 'sky' };
  }
  if (normalizedCat.includes('util')) {
    return { tag: 'UTILITIES', variant: 'util-solar', theme: 'amber' };
  }

  return { tag: 'CIVIC SERVICE', variant: 'generic', theme: 'slate' };
};

interface ServiceIllustrationProps {
  variant: ServiceVisualVariant;
  accentHex: string;
  secondaryHex: string;
}

/**
 * Stylized, non-official civic UI illustrations for each government service.
 * Marked aria-hidden since they pair with explicit text titles and category badges.
 */
const ServiceIllustration: React.FC<ServiceIllustrationProps> = ({
  variant,
  accentHex,
  secondaryHex,
}) => {
  switch (variant) {
    case 'aadhaar-new':
    case 'aadhaar-update': {
      const isUpdate = variant === 'aadhaar-update';
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 104"
          className="w-full h-full max-w-[190px] drop-shadow-xs"
          fill="none"
        >
          {/* Stylized Biometric Citizen Card (non-UIDAI UI graphic) */}
          <rect
            x="16"
            y="10"
            width="142"
            height="84"
            rx="10"
            className="fill-white dark:fill-zinc-900 stroke-orange-300 dark:stroke-orange-500/40"
            strokeWidth="1.5"
          />
          {/* Subtle top saffron & emerald geometric accent bands */}
          <rect x="24" y="17" width="88" height="4" rx="2" fill="#f97316" />
          <rect x="24" y="23" width="60" height="2.5" rx="1.25" fill="#10b981" opacity="0.85" />

          {/* Portrait frame */}
          <rect
            x="24"
            y="32"
            width="28"
            height="34"
            rx="5"
            className="fill-orange-50 dark:fill-orange-950/50 stroke-orange-200 dark:stroke-orange-500/30"
            strokeWidth="1"
          />
          <circle cx="38" cy="44" r="5.5" fill={accentHex} opacity="0.85" />
          <path
            d="M29 61c0-5 4-8 9-8s9 3 9 8"
            stroke={accentHex}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Demographic text bars */}
          <rect
            x="60"
            y="35"
            width="52"
            height="5"
            rx="2.5"
            className="fill-slate-700 dark:fill-slate-200"
            opacity="0.75"
          />
          <rect
            x="60"
            y="45"
            width="40"
            height="4"
            rx="2"
            className="fill-slate-400 dark:fill-slate-500"
            opacity="0.7"
          />
          <rect
            x="60"
            y="53"
            width="46"
            height="4"
            rx="2"
            className="fill-slate-400 dark:fill-slate-500"
            opacity="0.55"
          />

          {/* 12-digit segmented Aadhaar number visual (XXXX XXXX XXXX) */}
          <g transform="translate(24 74)">
            <rect x="0" y="0" width="26" height="8" rx="3" className="fill-slate-800 dark:fill-slate-200" opacity="0.85" />
            <rect x="32" y="0" width="26" height="8" rx="3" className="fill-slate-800 dark:fill-slate-200" opacity="0.85" />
            <rect x="64" y="0" width="26" height="8" rx="3" fill={accentHex} opacity="0.9" />
          </g>

          {/* Concentric Fingerprint / Biometric Scan Emblem */}
          <g transform="translate(128 45)">
            <circle
              cx="0"
              cy="0"
              r="18"
              className="fill-orange-50 dark:fill-orange-950/60 stroke-orange-300 dark:stroke-orange-500/40"
              strokeWidth="1.2"
            />
            <path
              d="M-7 4c0-4.5 3.1-8 7-8s7 3.5 7 8M-4 7c0-3 1.8-5.5 4-5.5s4 2.5 4 5.5M-10 1c0-6 4.5-10.5 10-10.5S10-5 10 1M0 2v7"
              stroke={accentHex}
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </g>

          {/* Action Badge: New (+) or Update (Refresh) */}
          <g transform="translate(162 24)">
            <circle
              cx="0"
              cy="0"
              r="14"
              className="fill-white dark:fill-zinc-900 stroke-orange-300 dark:stroke-orange-500/50"
              strokeWidth="1.5"
            />
            {isUpdate ? (
              <path
                d="M-5 -2a6 6 0 0 1 9.5-2M5 2a6 6 0 0 1-9.5 2M4 -6v3.5h-3.5M-4 6V2.5h3.5"
                stroke={accentHex}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M0 -5v10M-5 0h10"
                stroke="#10b981"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}
          </g>
        </svg>
      );
    }

    case 'passport':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          {/* Booklet Shadow Page */}
          <rect
            x="64"
            y="10"
            width="76"
            height="84"
            rx="8"
            className="fill-indigo-200/70 dark:fill-indigo-950/60"
            transform="rotate(5 102 52)"
          />
          {/* Main Passport Booklet Cover */}
          <rect
            x="56"
            y="10"
            width="76"
            height="84"
            rx="8"
            className="fill-indigo-900 dark:fill-indigo-950 stroke-amber-400/70"
            strokeWidth="1.5"
          />
          {/* Spine line */}
          <line x1="65" y1="12" x2="65" y2="92" stroke="#f59e0b" strokeOpacity="0.4" strokeWidth="1" />
          {/* Top & Bottom Gold Bands */}
          <rect x="76" y="21" width="42" height="3.5" rx="1.75" fill="#fbbf24" />
          <rect x="82" y="79" width="30" height="3" rx="1.5" fill="#fbbf24" opacity="0.85" />
          {/* Geometric Globe */}
          <circle cx="97" cy="50" r="16" stroke="#fbbf24" strokeWidth="1.6" />
          <ellipse cx="97" cy="50" rx="8" ry="16" stroke="#fbbf24" strokeWidth="1.2" opacity="0.85" />
          <line x1="81" y1="50" x2="113" y2="50" stroke="#fbbf24" strokeWidth="1.2" opacity="0.85" />
          <path d="M84 42c4 2 22 2 26 0M84 58c4-2 22-2 26 0" stroke="#fbbf24" strokeWidth="1.1" opacity="0.7" />
          {/* Travel Flight Arc */}
          <circle cx="148" cy="28" r="14" className="fill-white dark:fill-zinc-900 stroke-indigo-300 dark:stroke-indigo-500/40" strokeWidth="1.3" />
          <path
            d="M142 32l12-8m-4 0l4 0-1 4"
            stroke={accentHex}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pan':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect
            x="24"
            y="12"
            width="152"
            height="80"
            rx="10"
            className="fill-white dark:fill-zinc-900 stroke-sky-300 dark:stroke-sky-500/40"
            strokeWidth="1.5"
          />
          {/* Header gradient strip */}
          <rect x="24" y="12" width="152" height="18" rx="10" fill={accentHex} opacity="0.16" />
          <rect x="34" y="19" width="64" height="4" rx="2" fill={accentHex} />
          <rect x="136" y="19" width="28" height="4" rx="2" fill={secondaryHex} opacity="0.8" />
          {/* Photo */}
          <rect x="34" y="38" width="28" height="32" rx="4" className="fill-sky-100 dark:fill-sky-950/60 stroke-sky-300 dark:stroke-sky-500/40" strokeWidth="1" />
          <circle cx="48" cy="49" r="5" fill={accentHex} opacity="0.8" />
          <path d="M40 65c0-4 3.5-7 8-7s8 3 8 7" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
          {/* PAN Alphanumeric Bar & Details */}
          <rect x="70" y="39" width="62" height="7" rx="3" fill={accentHex} opacity="0.9" />
          <rect x="70" y="51" width="48" height="4" rx="2" className="fill-slate-600 dark:fill-slate-300" opacity="0.7" />
          <rect x="70" y="59" width="54" height="4" rx="2" className="fill-slate-400 dark:fill-slate-500" opacity="0.7" />
          <rect x="70" y="67" width="34" height="4" rx="2" className="fill-slate-400 dark:fill-slate-500" opacity="0.55" />
          {/* QR block */}
          <rect x="140" y="42" width="24" height="24" rx="4" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-300 dark:stroke-sky-500/40" strokeWidth="1.2" />
          <rect x="145" y="47" width="5" height="5" rx="1" fill={accentHex} />
          <rect x="154" y="47" width="5" height="5" rx="1" fill={accentHex} opacity="0.6" />
          <rect x="145" y="56" width="5" height="5" rx="1" fill={accentHex} opacity="0.6" />
          <rect x="154" y="56" width="5" height="5" rx="1" fill={accentHex} />
        </svg>
      );

    case 'voter-id':
    case 'voter-id-update':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          {/* Stylized EPIC Voter Card */}
          <rect
            x="18"
            y="12"
            width="134"
            height="80"
            rx="10"
            className="fill-white dark:fill-zinc-900 stroke-emerald-300 dark:stroke-emerald-500/40"
            strokeWidth="1.5"
          />
          {/* Subtle top header strip */}
          <rect x="26" y="19" width="76" height="4" rx="2" fill={accentHex} />
          <rect x="26" y="25" width="48" height="2.5" rx="1.25" fill="#f97316" opacity="0.85" />
          {/* Portrait */}
          <rect
            x="26"
            y="34"
            width="28"
            height="34"
            rx="5"
            className="fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-200 dark:stroke-emerald-500/30"
            strokeWidth="1"
          />
          <circle cx="40" cy="46" r="5" fill={accentHex} opacity="0.85" />
          <path d="M32 62c0-4.5 3.5-7 8-7s8 2.5 8 7" stroke={accentHex} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          {/* EPIC number & details */}
          <rect x="62" y="36" width="56" height="6" rx="2.5" fill={accentHex} opacity="0.9" />
          <rect x="62" y="47" width="46" height="4" rx="2" className="fill-slate-600 dark:fill-slate-300" opacity="0.75" />
          <rect x="62" y="55" width="52" height="4" rx="2" className="fill-slate-400 dark:fill-slate-500" opacity="0.65" />
          <rect x="62" y="63" width="38" height="4" rx="2" className="fill-slate-400 dark:fill-slate-500" opacity="0.5" />
          <rect x="26" y="75" width="78" height="6" rx="3" className="fill-slate-800 dark:fill-slate-200" opacity="0.75" />
          {/* Ballot Box + Checkmark Voting Motif */}
          <g transform="translate(148 54)">
            <rect
              x="-20"
              y="-10"
              width="40"
              height="30"
              rx="6"
              className="fill-emerald-50 dark:fill-emerald-950/80 stroke-emerald-400 dark:stroke-emerald-500/60"
              strokeWidth="1.5"
            />
            <line x1="-11" y1="-2" x2="11" y2="-2" stroke={accentHex} strokeWidth="2.2" strokeLinecap="round" />
            <rect x="-8" y="-22" width="16" height="19" rx="2.5" className="fill-white dark:fill-zinc-900 stroke-emerald-400 dark:stroke-emerald-500/70" strokeWidth="1.4" />
            <path d="M-4 -13l3 3 5-5" stroke={accentHex} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'domicile':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="44" y="10" width="96" height="84" rx="9" className="fill-white dark:fill-zinc-900 stroke-emerald-300 dark:stroke-emerald-500/40" strokeWidth="1.5" />
          <rect x="56" y="20" width="48" height="4.5" rx="2" fill={accentHex} />
          {/* Home + Location Pin */}
          <circle cx="92" cy="50" r="20" className="fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-200 dark:stroke-emerald-500/30" strokeWidth="1.2" />
          <path d="M79 51l13-11 13 11v12a2 2 0 0 1-2 2H81a2 2 0 0 1-2-2V51z" stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <rect x="89" y="54" width="6" height="9" rx="1" fill={accentHex} opacity="0.85" />
          <rect x="56" y="78" width="72" height="4" rx="2" className="fill-slate-300 dark:fill-slate-700" />
          {/* Verified check badge */}
          <circle cx="144" cy="70" r="14" className="fill-white dark:fill-zinc-900 stroke-emerald-400 dark:stroke-emerald-500/60" strokeWidth="1.5" />
          <path d="M138 70l4 4 8-8" stroke={accentHex} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'caste-scst':
    case 'caste-obc':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="40" y="10" width="104" height="84" rx="9" className="fill-white dark:fill-zinc-900 stroke-violet-300 dark:stroke-violet-500/40" strokeWidth="1.5" />
          <rect x="52" y="20" width="58" height="5" rx="2.5" fill={accentHex} />
          <rect x="52" y="30" width="78" height="3.5" rx="1.75" className="fill-slate-300 dark:fill-slate-700" />
          {/* Family lineage / community tree nodes */}
          <circle cx="92" cy="46" r="5" fill={accentHex} opacity="0.85" />
          <path d="M92 51v8M74 59h36M74 59v7M92 59v7M110 59v7" stroke={accentHex} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="74" cy="70" r="4" fill={secondaryHex} />
          <circle cx="92" cy="70" r="4" fill={secondaryHex} />
          <circle cx="110" cy="70" r="4" fill={secondaryHex} />
          <rect x="52" y="81" width="60" height="3.5" rx="1.75" className="fill-slate-300 dark:fill-slate-700" />
          {/* Shield check */}
          <g transform="translate(148 34)">
            <path
              d="M0-14l12 5v8c0 8-5 13.5-12 16-7-2.5-12-8-12-16v-8l12-5z"
              className="fill-white dark:fill-zinc-900 stroke-violet-400 dark:stroke-violet-500/60"
              strokeWidth="1.5"
            />
            <path d="M-4.5 1l3 3 6.5-6.5" stroke={accentHex} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'pension-elder':
    case 'pension-widow':
    case 'pension-disability':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          {/* Passbook / DBT Ledger */}
          <rect x="30" y="14" width="126" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-amber-300 dark:stroke-amber-500/40" strokeWidth="1.5" />
          <rect x="30" y="26" width="126" height="10" fill={accentHex} opacity="0.18" />
          <rect x="42" y="45" width="56" height="5" rx="2.5" className="fill-slate-700 dark:fill-slate-200" opacity="0.8" />
          <rect x="42" y="56" width="44" height="4" rx="2" className="fill-slate-400 dark:fill-slate-500" opacity="0.7" />
          <rect x="42" y="66" width="64" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" opacity="0.7" />
          {/* Rupee Coin & Support Emblem */}
          <circle cx="136" cy="58" r="22" className="fill-amber-50 dark:fill-amber-950/70 stroke-amber-400 dark:stroke-amber-500/50" strokeWidth="1.6" />
          <text
            x="136"
            y="65"
            textAnchor="middle"
            fontSize="20"
            fontWeight="700"
            fill={accentHex}
            fontFamily="system-ui, sans-serif"
          >
            ₹
          </text>
          {variant === 'pension-disability' && (
            <g transform="translate(164 24)">
              <circle cx="0" cy="0" r="12" className="fill-white dark:fill-zinc-900 stroke-teal-400 dark:stroke-teal-500/60" strokeWidth="1.4" />
              <circle cx="0" cy="-4.5" r="2" fill={secondaryHex} />
              <path d="M-4 0h8M0 -2v6l-3 3M0 4l3 3" stroke={secondaryHex} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
          {variant === 'pension-widow' && (
            <g transform="translate(164 24)">
              <circle cx="0" cy="0" r="12" className="fill-white dark:fill-zinc-900 stroke-amber-400 dark:stroke-amber-500/60" strokeWidth="1.4" />
              <path d="M0-2.5c1.8-2.2 5.5-1 5.5 1.8 0 3.2-5.5 6.2-5.5 6.2S-5.5 2.5-5.5-.7c0-2.8 3.7-4 5.5-1.8z" fill={secondaryHex} />
            </g>
          )}
          {variant === 'pension-elder' && (
            <g transform="translate(164 24)">
              <circle cx="0" cy="0" r="12" className="fill-white dark:fill-zinc-900 stroke-amber-400 dark:stroke-amber-500/60" strokeWidth="1.4" />
              <path d="M0 -5v5l3.5 2" stroke={accentHex} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </svg>
      );

    case 'dl-learner':
    case 'dl-permanent':
    case 'dl-renewal':
    case 'dl-duplicate':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          {variant === 'dl-duplicate' && (
            <rect
              x="32"
              y="10"
              width="138"
              height="76"
              rx="10"
              className="fill-cyan-100/70 dark:fill-cyan-950/40 stroke-cyan-300/70 dark:stroke-cyan-500/30"
              strokeWidth="1.2"
            />
          )}
          <rect
            x="24"
            y="16"
            width="142"
            height="78"
            rx="10"
            className="fill-white dark:fill-zinc-900 stroke-cyan-300 dark:stroke-cyan-500/40"
            strokeWidth="1.5"
          />
          <rect x="34" y="24" width="76" height="5" rx="2.5" fill={accentHex} />
          {/* Smart Chip */}
          <rect x="34" y="36" width="22" height="17" rx="3" fill="#fbbf24" opacity="0.85" />
          <line x1="34" y1="44.5" x2="56" y2="44.5" stroke="#92400e" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="45" y1="36" x2="45" y2="53" stroke="#92400e" strokeOpacity="0.45" strokeWidth="1" />
          {/* Steering Wheel + Vehicle Silhouette */}
          <g transform="translate(114 36)">
            <rect x="0" y="0" width="42" height="24" rx="5" className="fill-cyan-50 dark:fill-cyan-950/60 stroke-cyan-200 dark:stroke-cyan-500/30" strokeWidth="1" />
            <path d="M8 14l4-6h14l5 6h3c1.5 0 2.5 1 2.5 2.5V19H5v-2.5C5 15 6.5 14 8 14z" stroke={accentHex} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="13" cy="19.5" r="2.5" className="fill-white dark:fill-zinc-900" stroke={accentHex} strokeWidth="1.5" />
            <circle cx="29" cy="19.5" r="2.5" className="fill-white dark:fill-zinc-900" stroke={accentHex} strokeWidth="1.5" />
          </g>
          {/* Licence Lines */}
          <rect x="34" y="61" width="66" height="4.5" rx="2" className="fill-slate-700 dark:fill-slate-200" opacity="0.75" />
          <rect x="34" y="71" width="48" height="4" rx="2" className="fill-slate-400 dark:fill-slate-500" opacity="0.7" />
          <rect x="34" y="79" width="56" height="4" rx="2" className="fill-slate-400 dark:fill-slate-500" opacity="0.5" />
          <circle cx="135" cy="74" r="10" stroke={accentHex} strokeWidth="1.6" opacity="0.8" />
          <circle cx="135" cy="74" r="2.5" fill={accentHex} opacity="0.8" />
          <path d="M126 74h6m6 0h6M135 77v6" stroke={accentHex} strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
          {/* Variant Badge */}
          <g transform="translate(162 24)">
            <circle cx="0" cy="0" r="13" className="fill-white dark:fill-zinc-900 stroke-cyan-400 dark:stroke-cyan-500/50" strokeWidth="1.5" />
            {variant === 'dl-learner' && (
              <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#e11d48">
                L
              </text>
            )}
            {variant === 'dl-permanent' && (
              <path d="M-5 0l3.5 3.5 6.5-6.5" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            )}
            {variant === 'dl-renewal' && (
              <path
                d="M-4.5 -1.5a5 5 0 0 1 8.5-1.5M4.5 1.5a5 5 0 0 1-8.5 1.5M3.5 -5v3h-3"
                stroke={accentHex}
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {variant === 'dl-duplicate' && (
              <rect x="-4" y="-4" width="8" height="8" rx="1.5" stroke={accentHex} strokeWidth="1.8" />
            )}
          </g>
        </svg>
      );

    case 'hsrp':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="20" y="28" width="160" height="48" rx="7" className="fill-white dark:fill-zinc-900 stroke-slate-400 dark:stroke-zinc-600" strokeWidth="2" />
          <rect x="22" y="30" width="22" height="44" rx="5" fill="#1d4ed8" />
          <text x="33" y="64" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">
            IND
          </text>
          <circle cx="33" cy="43" r="4.5" stroke="#93c5fd" strokeWidth="1.2" />
          <rect x="54" y="42" width="110" height="20" rx="4" className="fill-slate-100 dark:fill-zinc-800" />
          <text
            x="109"
            y="57"
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            letterSpacing="2"
            className="fill-slate-800 dark:fill-slate-100"
            fontFamily="monospace"
          >
            CG07 AB1234
          </text>
        </svg>
      );

    case 'rc-transfer':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="26" y="16" width="148" height="72" rx="10" className="fill-white dark:fill-zinc-900 stroke-slate-300 dark:stroke-zinc-700" strokeWidth="1.5" />
          <path d="M52 54l10-14h32l12 14h10c3 0 5 2 5 5v7H44v-7c0-3 3-5 8-5z" stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="62" cy="67" r="5" className="fill-white dark:fill-zinc-900" stroke={accentHex} strokeWidth="2" />
          <circle cx="104" cy="67" r="5" className="fill-white dark:fill-zinc-900" stroke={accentHex} strokeWidth="2" />
          <path d="M132 36h24m-5-4l5 4-5 4M156 50h-24m5-4l-5 4 5 4" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'health-pmjay':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="28" y="14" width="144" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-rose-300 dark:stroke-rose-500/40" strokeWidth="1.5" />
          <rect x="38" y="24" width="60" height="5" rx="2.5" fill={accentHex} />
          <rect x="130" y="24" width="28" height="28" rx="7" className="fill-rose-50 dark:fill-rose-950/60 stroke-rose-200 dark:stroke-rose-500/40" strokeWidth="1.2" />
          <path d="M144 31v14M137 38h14" stroke={accentHex} strokeWidth="3" strokeLinecap="round" />
          <path
            d="M38 66h24l7-14 9 24 8-18 6 8h24"
            stroke={secondaryHex}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="38" y="76" width="52" height="4" rx="2" className="fill-slate-300 dark:fill-slate-700" />
        </svg>
      );

    case 'health-medicine':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="32" y="14" width="136" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-emerald-300 dark:stroke-emerald-500/40" strokeWidth="1.5" />
          <g transform="translate(82 52) rotate(-30)">
            <rect x="-24" y="-11" width="48" height="22" rx="11" className="fill-emerald-50 dark:fill-emerald-950/60" stroke={accentHex} strokeWidth="2" />
            <path d="M0 -11v22" stroke={accentHex} strokeWidth="1.8" />
            <rect x="0" y="-10" width="23" height="20" rx="10" fill={accentHex} opacity="0.25" />
          </g>
          <circle cx="136" cy="52" r="14" className="fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-300 dark:stroke-emerald-500/40" strokeWidth="1.4" />
          <path d="M136 45v14M129 52h14" stroke={accentHex} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'health-maternal':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="34" y="14" width="132" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-rose-300 dark:stroke-rose-500/40" strokeWidth="1.5" />
          <path d="M100 32c6-8 18-4 18 6 0 11-18 22-18 22S82 49 82 38c0-10 12-14 18-6z" className="fill-rose-100 dark:fill-rose-950/70" stroke={accentHex} strokeWidth="2" />
          <path d="M94 46h12M100 40v12" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
          <rect x="58" y="69" width="84" height="5" rx="2.5" className="fill-slate-300 dark:fill-slate-700" />
        </svg>
      );

    case 'edu-scholarship':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="36" y="14" width="128" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-indigo-300 dark:stroke-indigo-500/40" strokeWidth="1.5" />
          <path d="M100 28l34 13-34 13-34-13 34-13z" className="fill-indigo-100 dark:fill-indigo-950/70" stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <path d="M78 46v13c0 5 10 9 22 9s22-4 22-9V46" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
          <path d="M134 41v18" stroke={secondaryHex} strokeWidth="2" strokeLinecap="round" />
          <circle cx="134" cy="61" r="3" fill={secondaryHex} />
          <rect x="64" y="76" width="72" height="4" rx="2" className="fill-slate-300 dark:fill-slate-700" />
        </svg>
      );

    case 'edu-school':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="36" y="14" width="128" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-sky-300 dark:stroke-sky-500/40" strokeWidth="1.5" />
          <path d="M62 36c14 0 26 4 38 11 12-7 24-11 38-11v34c-14 0-26 4-38 11-12-7-24-11-38-11V36z" className="fill-sky-50 dark:fill-sky-950/60" stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <line x1="100" y1="47" x2="100" y2="81" stroke={accentHex} strokeWidth="1.6" />
          <rect x="70" y="47" width="20" height="3" rx="1.5" fill={accentHex} opacity="0.6" />
          <rect x="110" y="47" width="20" height="3" rx="1.5" fill={accentHex} opacity="0.6" />
        </svg>
      );

    case 'edu-digital':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="44" y="16" width="112" height="72" rx="9" className="fill-white dark:fill-zinc-900 stroke-indigo-300 dark:stroke-indigo-500/40" strokeWidth="1.8" />
          <rect x="52" y="24" width="96" height="50" rx="5" className="fill-indigo-50 dark:fill-indigo-950/60" />
          <circle cx="100" cy="49" r="14" fill={accentHex} opacity="0.9" />
          <polygon points="96,43 108,49 96,55" fill="#ffffff" />
          <circle cx="100" cy="81" r="2.5" className="fill-slate-400" />
        </svg>
      );

    case 'scheme-kisan':
    case 'scheme-insurance':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="32" y="14" width="136" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-emerald-300 dark:stroke-emerald-500/40" strokeWidth="1.5" />
          {variant === 'scheme-kisan' ? (
            <>
              <path d="M62 72c0-20 12-34 32-38 0 20-12 34-32 38z" className="fill-emerald-100 dark:fill-emerald-950/70" stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
              <path d="M62 72c12-14 20-22 32-38" stroke={accentHex} strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="132" cy="52" r="18" className="fill-amber-50 dark:fill-amber-950/60 stroke-amber-400" strokeWidth="1.6" />
              <text x="132" y="59" textAnchor="middle" fontSize="18" fontWeight="700" fill="#d97706">
                ₹
              </text>
            </>
          ) : (
            <>
              <path d="M100 26l26 10v16c0 15-11 26-26 30-15-4-26-15-26-30V36l26-10z" className="fill-teal-50 dark:fill-teal-950/60" stroke={accentHex} strokeWidth="2" />
              <path d="M90 52l7 7 14-14" stroke={accentHex} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
        </svg>
      );

    case 'housing-urban':
    case 'housing-rural':
    case 'housing-mutation':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="34" y="14" width="132" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-teal-300 dark:stroke-teal-500/40" strokeWidth="1.5" />
          <path d="M64 50l36-24 36 24v26a3 3 0 0 1-3 3H67a3 3 0 0 1-3-3V50z" className="fill-teal-50 dark:fill-teal-950/50" stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <rect x="91" y="56" width="18" height="23" rx="2" fill={accentHex} opacity="0.85" />
          <rect x="73" y="52" width="10" height="10" rx="2" fill={secondaryHex} opacity="0.7" />
          <rect x="117" y="52" width="10" height="10" rx="2" fill={secondaryHex} opacity="0.7" />
        </svg>
      );

    case 'emp-ncs':
    case 'emp-msme':
    case 'emp-nrega':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="32" y="14" width="136" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-sky-300 dark:stroke-sky-500/40" strokeWidth="1.5" />
          <rect x="64" y="36" width="72" height="40" rx="7" className="fill-sky-50 dark:fill-sky-950/50" stroke={accentHex} strokeWidth="2" />
          <path d="M86 36v-6a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v6" stroke={accentHex} strokeWidth="2" />
          <path d="M64 52h72" stroke={accentHex} strokeWidth="1.6" />
          <rect x="94" y="48" width="12" height="8" rx="2" fill={accentHex} />
        </svg>
      );

    case 'util-solar':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="30" y="14" width="140" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-amber-300 dark:stroke-amber-500/40" strokeWidth="1.5" />
          <circle cx="142" cy="34" r="10" fill="#f59e0b" opacity="0.9" />
          <path d="M142 19v3M142 46v3M127 34h3M154 34h3" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="48,76 66,44 126,44 108,76" className="fill-sky-100 dark:fill-sky-950/70" stroke="#0284c7" strokeWidth="2" strokeLinejoin="round" />
          <line x1="87" y1="44" x2="69" y2="76" stroke="#0284c7" strokeWidth="1.4" />
          <line x1="106" y1="44" x2="88" y2="76" stroke="#0284c7" strokeWidth="1.4" />
          <line x1="57" y1="60" x2="117" y2="60" stroke="#0284c7" strokeWidth="1.4" />
        </svg>
      );

    case 'util-lpg':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="34" y="14" width="132" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-orange-300 dark:stroke-orange-500/40" strokeWidth="1.5" />
          <path d="M100 26c14 14 20 24 20 35a20 20 0 0 1-40 0c0-11 6-21 20-35z" className="fill-orange-100 dark:fill-orange-950/60" stroke={accentHex} strokeWidth="2" />
          <path d="M100 44c7 8 10 14 10 20a10 10 0 0 1-20 0c0-6 3-12 10-20z" fill={accentHex} opacity="0.85" />
        </svg>
      );

    case 'util-water':
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="34" y="14" width="132" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-cyan-300 dark:stroke-cyan-500/40" strokeWidth="1.5" />
          <path d="M100 26c14 18 20 28 20 38a20 20 0 0 1-40 0c0-10 6-20 20-38z" className="fill-cyan-100 dark:fill-cyan-950/60" stroke={accentHex} strokeWidth="2" />
          <path d="M90 65a10 10 0 0 0 10 10" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 200 104" className="w-full h-full max-w-[190px]" fill="none">
          <rect x="44" y="14" width="112" height="76" rx="10" className="fill-white dark:fill-zinc-900 stroke-slate-300 dark:stroke-zinc-700" strokeWidth="1.5" />
          <rect x="58" y="28" width="56" height="6" rx="3" fill={accentHex} />
          <rect x="58" y="42" width="84" height="4" rx="2" className="fill-slate-300 dark:fill-slate-700" />
          <rect x="58" y="52" width="72" height="4" rx="2" className="fill-slate-300 dark:fill-slate-700" />
          <rect x="58" y="62" width="60" height="4" rx="2" className="fill-slate-300 dark:fill-slate-700" />
        </svg>
      );
  }
};

export interface ServiceVisualProps {
  serviceId?: string;
  category?: ServiceCategory | string;
  categoryLabel?: string;
  iconName?: string;
  conditionalLabel?: string;
}

/**
 * Prominent visual header thumbnail for Government Service cards.
 * Uses the service's visual metadata to render distinct, recognizable imagery.
 */
export const ServiceVisual: React.FC<ServiceVisualProps> = ({
  serviceId,
  category,
  categoryLabel,
  iconName,
  conditionalLabel,
}) => {
  const meta = getServiceVisualMeta(serviceId, category, iconName);
  const theme = THEME_STYLES[meta.theme];
  const displayCat = categoryLabel || category || '';

  return (
    <div
      className={`relative rounded-xl border ${theme.border} ${theme.backdrop} px-3.5 pt-3 pb-3.5 overflow-hidden transition-colors`}
    >
      {/* Top Row: Service Identity Tag & Category Badge */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase tracking-wider leading-tight truncate max-w-full ${theme.tagClass}`}
        >
          {meta.tag}
        </span>

        <div className="flex items-center gap-1.5 min-w-0">
          {conditionalLabel && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-100/90 text-amber-900 border border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800/60 shrink-0">
              {conditionalLabel}
            </span>
          )}
          {displayCat && (
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[10px] font-semibold truncate max-w-[130px] ${theme.categoryClass}`}
            >
              {displayCat}
            </span>
          )}
        </div>
      </div>

      {/* Prominent Service Visual */}
      <div className="h-24 sm:h-28 flex items-center justify-center">
        <ServiceIllustration
          variant={meta.variant}
          accentHex={theme.accentHex}
          secondaryHex={theme.secondaryHex}
        />
      </div>
    </div>
  );
};
