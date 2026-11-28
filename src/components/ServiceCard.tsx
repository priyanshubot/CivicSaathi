import React from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';
import { useTranslation } from '../context/LanguageContext';
import { ServiceVisual } from './ServiceIcon';
import {
  ArrowRight,
  Clock,
  Banknote,
  Files,
} from 'lucide-react';

export interface ServiceCardProps {
  service: Service | any;
  compact?: boolean;
  onSelect?: (service: any) => void;
  optionChips?: string[];
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  compact = false,
  onSelect,
  optionChips,
}) => {
  const { t, getServiceTranslation } = useTranslation();
  const localized = getServiceTranslation(service.id);

  const displayName = localized?.name || service.name;
  const displayCategory = localized?.category || service.category;
  const displayDescription =
    localized?.shortDescription ||
    service.shortDescription ||
    service.summary ||
    localized?.description ||
    service.description;
  const displayFee =
    localized?.fee ||
    (compact ? service.conciseFee || service.fee : service.fee);
  const displayTime =
    localized?.processingTime ||
    (compact
      ? service.conciseProcessingTime || service.processingTime
      : service.processingTime);

  const docsCount =
    service.documentCountDisplay ??
    service.requiredDocuments?.length ??
    service.documents?.length ??
    0;

  const hasConditional =
    service.hasConditionalDocs ||
    service.requiredDocuments?.some((d: any) => d.isConditional) ||
    service.documents?.some((d: any) => d.isConditional);

  const visualServiceId = service.visualServiceId || service.id;

  const renderCardBody = (isInteractiveButton: boolean) => (
    <article
      className={`h-full bg-white dark:bg-[#0a0a0a] rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-4 transition-colors group-hover:border-slate-300 dark:group-hover:border-zinc-700 ${
        isInteractiveButton ? 'service-card-pop group relative' : ''
      }`}
    >
      {/* Top Visual Header + Service Identity */}
      <div className="space-y-4 min-w-0">
        <ServiceVisual
          serviceId={visualServiceId}
          category={service.category}
          categoryLabel={displayCategory}
          iconName={service.iconName}
          conditionalLabel={hasConditional ? t('common.conditional') : undefined}
        />

        <div className="space-y-1.5 min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors leading-snug">
            {isInteractiveButton ? (
              <button
                type="button"
                onClick={() => onSelect?.(service)}
                className="card-trigger text-left w-full cursor-pointer focus:outline-none after:content-[''] after:absolute after:inset-0 after:rounded-2xl"
              >
                {displayName}
              </button>
            ) : (
              displayName
            )}
          </h3>

          {displayDescription && (
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
              {displayDescription}
            </p>
          )}

          {optionChips && optionChips.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {optionChips.map((chip) => (
                <span
                  key={chip}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-zinc-800"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Metadata & Primary CTA */}
      <div className="pt-3.5 border-t border-slate-100 dark:border-zinc-800/80 space-y-3.5 min-w-0">
        <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
          {displayFee && (
            <div className="flex items-start gap-2 min-w-0">
              <Banknote className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
              <span className="min-w-0 break-words leading-snug">
                {t('services.serviceCard.feeLabel')}:{' '}
                <strong className="text-slate-900 dark:text-slate-100 font-semibold">
                  {displayFee}
                </strong>
              </span>
            </div>
          )}

          {displayTime && (
            <div className="flex items-start gap-2 min-w-0">
              <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
              <span className="min-w-0 break-words leading-snug">
                {t('services.serviceCard.timeLabel')}:{' '}
                <strong className="text-slate-900 dark:text-slate-100 font-semibold">
                  {displayTime}
                </strong>
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400 pt-0.5">
            <Files className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
            <span>
              <strong className="text-slate-800 dark:text-slate-200 font-semibold">
                {docsCount}
              </strong>{' '}
              {t('serviceDetails.documentsTab')}
            </span>
          </div>
        </div>

        <div className="w-full flex items-center justify-center gap-2 bg-blue-700 group-hover:bg-blue-800 dark:bg-blue-600 dark:group-hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors shadow-xs">
          <span>{t('services.serviceCard.viewChecklist')}</span>
          <ArrowRight className="w-4 h-4 rtl-flip service-card-icon shrink-0" />
        </div>
      </div>
    </article>
  );

  if (onSelect) {
    return renderCardBody(true);
  }

  return (
    <Link
      to={`/services/${service.id}`}
      className="service-card-pop group block h-full rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black text-left"
      aria-label={`View details and requirements for ${displayName}`}
    >
      {renderCardBody(false)}
    </Link>
  );
};
