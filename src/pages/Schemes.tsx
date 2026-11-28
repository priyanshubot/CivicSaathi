import React, { useState, useMemo } from 'react';
import { CIVIC_SERVICES } from '../data/servicesData';
import { SERVICES_DATA } from '../data/services';
import { CivicService, Service, ServiceCategory } from '../types';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceModal } from '../components/ServiceModal';
import { ServiceIcon } from '../components/ServiceIcon';
import { Search, X, Info, Landmark, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

type SchemeItem =
  | { kind: 'civic'; data: CivicService }
  | { kind: 'service'; data: Service };

const SCHEME_CIVIC_CATEGORIES: ServiceCategory[] = [
  'Government Schemes',
  'Education',
  'Health',
  'Housing',
  'Employment',
  'Utilities',
];

const EXCLUDED_NON_SCHEME_IDS = new Set(['property-mutation']);

const FILTER_CATEGORIES = [
  'All',
  'Government Schemes',
  'State Pensions',
  'Education',
  'Health',
  'Housing',
  'Employment',
  'Utilities',
] as const;

export const Schemes: React.FC = () => {
  const { t, getServiceTranslation } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedScheme, setSelectedScheme] = useState<CivicService | null>(null);

  // Combine national welfare schemes (CIVIC_SERVICES) and state pension schemes (SERVICES_DATA)
  const allSchemes = useMemo<SchemeItem[]>(() => {
    const nationalSchemes: SchemeItem[] = CIVIC_SERVICES.filter(
      (s) => SCHEME_CIVIC_CATEGORIES.includes(s.category) && !EXCLUDED_NON_SCHEME_IDS.has(s.id)
    ).map((s) => ({ kind: 'civic', data: s }));

    const statePensionSchemes: SchemeItem[] = SERVICES_DATA.filter(
      (s) => s.category === 'Pensions'
    ).map((s) => ({ kind: 'service', data: s }));

    return [...nationalSchemes, ...statePensionSchemes];
  }, []);

  const matchesCategory = (item: SchemeItem, category: string) => {
    if (category === 'All') return true;
    if (category === 'State Pensions') return item.kind === 'service';
    return item.kind === 'civic' && item.data.category === category;
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'All':
        return t('schemesPage.catAll') || 'All';
      case 'Government Schemes':
        return t('schemesPage.catGov') || 'Government Schemes';
      case 'State Pensions':
        return t('schemesPage.catPensions') || 'State Pensions';
      case 'Education':
        return t('schemesPage.catEdu') || 'Education';
      case 'Health':
        return t('schemesPage.catHealth') || 'Health';
      case 'Housing':
        return t('schemesPage.catHousing') || 'Housing';
      case 'Employment':
        return t('schemesPage.catEmployment') || 'Employment';
      case 'Utilities':
        return t('schemesPage.catUtilities') || 'Utilities';
      default:
        return cat;
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: allSchemes.length,
    };
    FILTER_CATEGORIES.forEach((cat) => {
      if (cat !== 'All') {
        counts[cat] = allSchemes.filter((item) => matchesCategory(item, cat)).length;
      }
    });
    return counts;
  }, [allSchemes]);

  const filteredSchemes = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();

    return allSchemes.filter((item) => {
      if (!matchesCategory(item, selectedCategory)) return false;
      if (!query) return true;

      if (item.kind === 'civic') {
        const s = item.data;
        const loc = getServiceTranslation(s.id);
        const inDocs = s.documents.some(
          (d) =>
            d.name.toLowerCase().includes(query) ||
            (loc?.requiredDocuments?.[d.id]?.name?.toLowerCase().includes(query) ?? false) ||
            (d.acceptedExamples || []).some((ex) => ex.toLowerCase().includes(query))
        );
        return (
          s.name.toLowerCase().includes(query) ||
          (s.hindiName && s.hindiName.toLowerCase().includes(query)) ||
          s.summary.toLowerCase().includes(query) ||
          (s.description && s.description.toLowerCase().includes(query)) ||
          (loc?.name ? loc.name.toLowerCase().includes(query) : false) ||
          (loc?.description ? loc.description.toLowerCase().includes(query) : false) ||
          (loc?.category ? loc.category.toLowerCase().includes(query) : false) ||
          s.department.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query) ||
          (s.tags && s.tags.some((tag) => tag.toLowerCase().includes(query))) ||
          inDocs
        );
      }

      const s = item.data;
      const loc = getServiceTranslation(s.id);
      const inDocs = s.requiredDocuments.some(
        (d) =>
          d.name.toLowerCase().includes(query) ||
          d.description.toLowerCase().includes(query) ||
          (d.acceptedExamples && d.acceptedExamples.some((ex) => ex.toLowerCase().includes(query)))
      );

      return (
        s.name.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        (loc?.name ? loc.name.toLowerCase().includes(query) : false) ||
        (loc?.description ? loc.description.toLowerCase().includes(query) : false) ||
        inDocs
      );
    });
  }, [allSchemes, selectedCategory, searchTerm, getServiceTranslation]);

  const suggestedQueries = ['PM Kisan', 'Ayushman', 'Scholarship', 'PMAY', 'Solar', 'Pension'];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-1 rounded-md border border-blue-200/60 dark:border-blue-900/40">
            <Landmark className="w-3.5 h-3.5" />
            <span>{t('nav.schemes', undefined, 'Government Schemes')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('schemesPage.title') || 'Government Schemes & Welfare Programmes'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {t('schemesPage.subtitle') ||
              'Explore central and state welfare schemes across healthcare, education, housing, agriculture, employment, and social security. Check eligibility, required documents, and official application portals.'}
          </p>
        </div>

        <div className="text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-zinc-800/80 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 self-start md:self-auto shrink-0 shadow-2xs">
          {t('schemesPage.showingCount') || 'Showing'}{' '}
          <strong className="text-blue-700 dark:text-blue-400 font-bold">{filteredSchemes.length}</strong>{' '}
          {t('schemesPage.ofWord') || 'of'} {allSchemes.length}{' '}
          {t('schemesPage.schemesWord') || 'Schemes'}
        </div>
      </div>

      {/* Guidance Note */}
      <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 flex items-start gap-3 text-xs text-blue-950 dark:text-blue-200">
        <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-bold">
            {t('schemesPage.noticeTitle') || 'Official Scheme Eligibility & Portal Notice:'}
          </span>{' '}
          {t('schemesPage.noticeBody') ||
            'Benefit amounts, income ceilings, and beneficiary lists are governed by respective Central Ministries and State Social Welfare Departments. Always verify live scheme status on the linked official government portal before applying.'}
        </div>
      </div>

      {/* Search & Category Filter Card */}
      <div className="bg-white dark:bg-black p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs space-y-4">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              t('schemesPage.searchPlaceholder') ||
              'Search schemes by name, ministry, benefit, or document (e.g. Ayushman, PM Kisan, Scholarship, Pension)...'
            }
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-3 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-zinc-800 transition"
              aria-label={t('common.clear', undefined, 'Clear')}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 py-1">
          {FILTER_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = categoryCounts[cat] || 0;
            const iconCategory: ServiceCategory | null =
              cat === 'All'
                ? null
                : cat === 'State Pensions'
                ? 'Government Schemes'
                : (cat as ServiceCategory);

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer shrink-0 border ${
                  isSelected
                    ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                    : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:border-slate-300 dark:hover:border-zinc-700'
                }`}
              >
                {iconCategory === null ? (
                  <Layers className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`} />
                ) : (
                  <ServiceIcon
                    category={iconCategory}
                    className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`}
                  />
                )}
                <span>{getCategoryLabel(cat)}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? 'bg-blue-800/80 text-blue-100'
                      : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Count & Active Filter Reset Bar */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          {t('schemesPage.showingCount') || 'Showing'}{' '}
          <strong className="text-slate-900 dark:text-white">{filteredSchemes.length}</strong>{' '}
          {t('schemesPage.schemesWord') || 'schemes'}
          {selectedCategory !== 'All' && ` • ${getCategoryLabel(selectedCategory)}`}
          {searchTerm && ` • "${searchTerm}"`}
        </span>

        {(selectedCategory !== 'All' || searchTerm) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchTerm('');
            }}
            className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t('common.clear', undefined, 'Reset filters')}</span>
          </button>
        )}
      </div>

      {/* Schemes Grid or Empty State */}
      {filteredSchemes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredSchemes.map((item) =>
            item.kind === 'civic' ? (
              <ServiceCard
                key={item.data.id}
                service={item.data}
                onSelect={(s) => setSelectedScheme(s)}
              />
            ) : (
              <ServiceCard key={item.data.id} service={item.data} />
            )
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-zinc-900 flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('schemesPage.emptyTitle') || 'No matching government schemes found'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {t('schemesPage.emptyDesc') ||
                'Try adjusting your search keywords or selecting a different scheme category.'}
            </p>
          </div>
          <div className="pt-1">
            <span className="text-[11px] font-semibold text-slate-400 block mb-2">
              {t('schemesPage.trySearching') || 'Try searching for:'}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {suggestedQueries.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchTerm(term);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-blue-50 dark:bg-zinc-800 dark:hover:bg-blue-950/60 text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-300 border border-slate-200 dark:border-zinc-700 transition"
                >
                  <Sparkles className="w-3 h-3 inline mr-1 text-amber-500" />
                  {term}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchTerm('');
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition cursor-pointer"
          >
            {t('schemesPage.showAllBtn') || 'Show All Schemes'}
          </button>
        </div>
      )}

      {/* Scheme Details Modal (reused ServiceModal) */}
      <ServiceModal
        service={selectedScheme}
        onClose={() => setSelectedScheme(null)}
      />
    </div>
  );
};
