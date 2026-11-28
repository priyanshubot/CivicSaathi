import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CivicService } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { VerifiedProcedure } from './VerifiedProcedure';
import { useTranslation } from '../context/LanguageContext';
import {
  X,
  ShieldCheck,
  ExternalLink,
  Building,
  Info,
} from 'lucide-react';

interface ServiceModalProps {
  service: CivicService | null;
  onClose: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose }) => {
  const { t, getServiceTranslation } = useTranslation();
  const localized = service ? getServiceTranslation(service.id) : undefined;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
    >
      {/* Modal Container */}
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 rounded-3xl shadow-2xl border border-slate-200 dark:border-zinc-800 overflow-hidden flex flex-col max-h-[90vh] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 dark:bg-black text-white flex items-start justify-between gap-4 border-b border-slate-800">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-blue-600/30 text-blue-400 border border-blue-500/30 px-2.5 py-0.5 rounded-md">
                <ServiceIcon
                  iconName={service.iconName}
                  category={service.category}
                  className="w-3 h-3"
                />
                <span>{localized?.category || service.category}</span>
              </span>
              <span className="text-[10px] text-slate-400 flex items-center gap-1 truncate">
                <Building className="w-3 h-3 text-slate-400 shrink-0" />
                <span className="truncate">{service.department}</span>
              </span>
            </div>
            <h2 id="service-modal-title" className="text-xl sm:text-2xl font-black tracking-tight text-white">
              {localized?.name || service.name}
            </h2>
            {service.hindiName && !localized?.name && (
              <p className="text-xs text-slate-400 font-medium">{service.hindiName}</p>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-blue-500 shrink-0"
            aria-label={t('common.close') || 'Close details dialog'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-slate-700 dark:text-slate-300">
          {/* Detailed Description */}
          <div className="space-y-1.5">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">
              {t('procedure.overviewHeading') || 'Overview & Scope'}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {localized?.description || service.description || service.summary}
            </p>
          </div>

          {/* Interactive Verified Procedure & Action Guide */}
          <VerifiedProcedure service={service} variant="modal" />
        </div>

        {/* Modal Footer with Clear CTA: Start Application */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-black border-t border-slate-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>
              {t('procedure.modalFooterNotice') ||
                'CivicSaathi is free & non-commercial. Applications are processed on official portals.'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <Link
              to="/services"
              onClick={() => onClose()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-semibold transition"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t('procedure.verifyReadinessBtn') || 'Verify Readiness First'}</span>
            </Link>
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition"
            >
              {t('common.close') || 'Close'}
            </button>
            <a
              href={service.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-md transition hover:shadow-lg cursor-pointer"
            >
              <span>{t('procedure.startApplicationBtn') || 'Start Application'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
