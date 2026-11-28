import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileSearch,
  CheckCircle2,
  Building2,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Clock,
  Sparkles,
  ChevronRight,
  FileText,
  BadgeAlert,
  ArrowLeft,
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

export const HowItWorksPage: React.FC = () => {
  const { t } = useTranslation();

  const steps = [
    {
      number: '01',
      icon: FileSearch,
      phase: t('howItWorks.phase1') || 'Step 1: Prepare',
      title: t('howItWorks.step1Title') || 'Know What You Need',
      subtitle: t('howItWorks.step1Subtitle') || 'Clear Document Lists',
      description:
        t('howItWorks.step1Desc') ||
        'Pick a service to see who can apply, what documents are needed, fees, and time required.',
      details: [
        t('howItWorks.step1Detail1') || 'See exact fees, processing time, and accepted ID proofs.',
        t('howItWorks.step1Detail2') || 'Check which documents are required and which have alternatives.',
        t('howItWorks.step1Detail3') || 'Know upfront if you can apply online or need to visit a centre.',
      ],
      color: 'blue',
    },
    {
      number: '02',
      icon: CheckCircle2,
      phase: t('howItWorks.phase2') || 'Step 2: Self-Check',
      title: t('howItWorks.step2Title') || 'Check Your Details',
      subtitle: t('howItWorks.step2Subtitle') || 'Catch Mismatches Early',
      description:
        t('howItWorks.step2Desc') ||
        'Make sure your name spelling, date of birth, and address match across all your documents.',
      details: [
        t('howItWorks.step2Detail1') || 'Spot name or initial differences between Aadhaar, PAN, and certificates.',
        t('howItWorks.step2Detail2') || 'Check that utility bills used as address proof are within 3 months.',
        t('howItWorks.step2Detail3') || 'Run checks privately in your browser — nothing is shared without you.',
      ],
      color: 'emerald',
    },
    {
      number: '03',
      icon: Building2,
      phase: t('howItWorks.phase3') || 'Step 3: Apply',
      title: t('howItWorks.step3Title') || 'Apply & Track Easily',
      subtitle: t('howItWorks.step3Subtitle') || 'Online Portals & Seva Kendras',
      description:
        t('howItWorks.step3Desc') ||
        'Follow clear numbered steps to submit on the official portal or visit the right Seva Kendra.',
      details: [
        t('howItWorks.step3Detail1') || 'Follow official step-by-step instructions and application tracking guides.',
        t('howItWorks.step3Detail2') || 'Find nearby Lok Seva Kendras, ASK centres, or Passport offices.',
        t('howItWorks.step3Detail3') || 'Download or print your checklist so you do not miss anything.',
      ],
      color: 'amber',
    },
  ];

  const commonPitfalls = [
    {
      icon: BadgeAlert,
      title: t('howItWorks.mistake1Title') || 'Name Spelling Differences',
      stat: t('howItWorks.mistake1Stat') || 'Common Issue',
      description:
        t('howItWorks.mistake1Desc') ||
        'Initials on PAN (e.g. A. K. Verma) and full name on Aadhaar (Anand Kumar Verma) often cause delays.',
    },
    {
      icon: Clock,
      title: t('howItWorks.mistake2Title') || 'Old Address Proof Bills',
      stat: t('howItWorks.mistake2Stat') || '3-Month Limit',
      description:
        t('howItWorks.mistake2Desc') ||
        'Electricity, water, or gas bills must usually be from the last 3 months.',
    },
    {
      icon: FileText,
      title: t('howItWorks.mistake3Title') || 'Unaccepted Date of Birth Proofs',
      stat: t('howItWorks.mistake3Stat') || 'Official Proof Needed',
      description:
        t('howItWorks.mistake3Desc') ||
        'Use a Birth Certificate or Class 10 marksheet — plain affidavits are often not accepted.',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 animate-in fade-in duration-200">
      {/* Breadcrumb & Navigation Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link
            to="/"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl-flip" />
            <span>{t('howItWorks.homeLink') || 'Home'}</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 rtl-flip" />
          <span className="text-slate-800 dark:text-slate-200">
            {t('howItWorks.pageCrumb') || 'How It Works'}
          </span>
        </div>

        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-900/60 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('howItWorks.badge') || 'The CivicSaathi Framework'}</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {t('howItWorks.title') || 'How CivicSaathi Works'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t('howItWorks.subtitle') ||
              'Three simple steps to get your documents ready and apply right the first time.'}
          </p>
        </div>
      </div>

      {/* 3-Step Guided Journey */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-3xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition"
              >
                <div className="space-y-5">
                  {/* Step Header */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center ${step.color === 'blue'
                        ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400'
                        : step.color === 'emerald'
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400'
                          : 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-400'
                        }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-black text-slate-200 dark:text-zinc-800 tracking-tighter">
                      {step.number}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 block">
                      {step.phase}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h2>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {step.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Bullet points */}
                  <div className="pt-2 border-t border-slate-100 dark:border-zinc-900 space-y-2">
                    {step.details.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-zinc-900 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">
                    {t('howItWorks.stepLabel') || 'Step'} {idx + 1} / 3
                  </span>
                  <Link
                    to="/services"
                    className="text-blue-700 dark:text-blue-400 flex items-center gap-1 hover:underline"
                  >
                    <span>{t('howItWorks.verifiedProcedureLink') || 'Verified Procedure'}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl-flip" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Rejections Happen Section */}
      <section className="space-y-6 rounded-3xl bg-slate-100/70 dark:bg-zinc-900/60 p-6 sm:p-8 border border-slate-200 dark:border-zinc-800">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/70 px-2.5 py-1 rounded-md">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{t('howItWorks.mistakesBadge') || 'Avoid Common Mistakes'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {t('howItWorks.mistakesTitle') || 'Top 3 Reasons Applications Get Delayed'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {t('howItWorks.mistakesSubtitle') || 'Quick checks before you apply online or visit a government counter.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {commonPitfalls.map((pitfall, i) => {
            const Icon = pitfall.icon;
            return (
              <div
                key={i}
                className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded-full border border-red-200 dark:border-red-900">
                    {pitfall.stat}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {pitfall.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pitfall.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Quick Action CTAs */}
      <section className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-800 text-white p-8 sm:p-10 shadow-lg space-y-6">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-200 bg-blue-600/40 px-3 py-1 rounded-full border border-blue-400/30 inline-block">
            {t('howItWorks.ctaBadge') || 'Get Started'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('howItWorks.ctaTitle') || 'Ready to Check Your Documents?'}
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            {t('howItWorks.ctaDesc') ||
              'Pick a service, review its Verified Procedure, and check your document details in your browser.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-800 text-xs sm:text-sm font-bold shadow-sm hover:bg-blue-50 transition"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{t('howItWorks.ctaExploreServices') || 'Explore Services & Verify Docs'}</span>
            <ArrowRight className="w-4 h-4 rtl-flip" />
          </Link>

          <Link
            to="/offices"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-800/60 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold border border-blue-400/30 transition"
          >
            <Building2 className="w-4 h-4 text-blue-300" />
            <span>{t('howItWorks.ctaFindKendras') || 'Find Nearby Kendras'}</span>
          </Link>

          <Link
            to="/schemes"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-800/60 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold border border-blue-400/30 transition"
          >
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span>{t('howItWorks.ctaBrowseSchemes') || 'Browse Government Schemes'}</span>
          </Link>
        </div>
      </section>
    </div>
  );
};
