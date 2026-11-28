import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CivicService, DocumentRequirement, Service, ServiceStepDetail } from '../types';
import { useTranslation } from '../context/LanguageContext';
import { getProcedureTrackingGuide } from '../data/procedureTracking';
import { getOfficialLocatorLink, getRecommendedOffices } from '../utils/officeLocatorLinks';
import {
  AlertCircle,
  Banknote,
  Building2,
  CheckCircle2,
  CheckSquare,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Info,
  ListOrdered,
  MapPin,
  Phone,
  Printer,
  RotateCcw,
  SearchCheck,
  ShieldCheck,
  Square,
  Users,
} from 'lucide-react';

interface VerifiedProcedureProps {
  service: Service | CivicService;
  variant?: 'page' | 'modal';
  checkedMap?: Record<string, boolean>;
  onToggle?: (docId: string) => void;
  onSelectAll?: () => void;
  onReset?: () => void;
}

export const VerifiedProcedure: React.FC<VerifiedProcedureProps> = ({
  service,
  variant = 'page',
  checkedMap: externalCheckedMap,
  onToggle: externalOnToggle,
  onSelectAll: externalOnSelectAll,
  onReset: externalOnReset,
}) => {
  const { t, getServiceTranslation } = useTranslation();
  const localized = getServiceTranslation(service.id);

  const storageKey = `civicsaathi_checklist_${service.id}`;
  const isControlled = Boolean(externalCheckedMap && externalOnToggle);

  const [internalCheckedMap, setInternalCheckedMap] = useState<Record<string, boolean>>(() => {
    if (isControlled) return {};
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (isControlled) return;
    try {
      const saved = localStorage.getItem(storageKey);
      setInternalCheckedMap(saved ? JSON.parse(saved) : {});
    } catch {
      setInternalCheckedMap({});
    }
  }, [storageKey, isControlled]);

  useEffect(() => {
    if (isControlled) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(internalCheckedMap));
    } catch {
      // ignore storage quota errors
    }
  }, [internalCheckedMap, storageKey, isControlled]);

  const checkedMap = externalCheckedMap ?? internalCheckedMap;

  const rawDocuments: DocumentRequirement[] =
    'requiredDocuments' in service ? service.requiredDocuments : service.documents;

  const localizedDocuments = useMemo(() => {
    return rawDocuments.map((doc) => {
      const lDoc = localized?.requiredDocuments?.[doc.id];
      return {
        ...doc,
        name: lDoc?.name || doc.name,
        description: lDoc?.description || doc.description,
        conditionNote: lDoc?.conditionNote || doc.conditionNote,
        acceptedExamples: lDoc?.acceptedExamples || doc.acceptedExamples,
      };
    });
  }, [rawDocuments, localized]);

  const handleToggle = (docId: string) => {
    if (externalOnToggle) {
      externalOnToggle(docId);
      return;
    }
    setInternalCheckedMap((prev) => ({
      ...prev,
      [docId]: !prev[docId],
    }));
  };

  const handleSelectAll = () => {
    if (externalOnSelectAll) {
      externalOnSelectAll();
      return;
    }
    const next: Record<string, boolean> = {};
    localizedDocuments.forEach((doc) => {
      next[doc.id] = true;
    });
    setInternalCheckedMap(next);
  };

  const handleReset = () => {
    if (externalOnReset) {
      externalOnReset();
      return;
    }
    setInternalCheckedMap({});
  };

  const displayName = localized?.name || service.name;
  const displayCategory = localized?.category || service.category;
  const displayFee = localized?.fee || service.fee;
  const displayTime = localized?.processingTime || service.processingTime;

  const rawEligibility: string[] =
    'whoCanApply' in service
      ? service.whoCanApply || []
      : service.eligibilitySummary || [];
  const eligibilityList = localized?.eligibilitySummary?.length
    ? localized.eligibilitySummary
    : rawEligibility;

  const rawStepDetails: ServiceStepDetail[] | undefined =
    'stepDetails' in service ? service.stepDetails : undefined;
  const rawSteps: string[] = localized?.steps?.length ? localized.steps : service.steps;

  const resolvedStepDetails: ServiceStepDetail[] = useMemo(() => {
    if (localized?.stepDetails?.length) {
      return localized.stepDetails;
    }
    if (rawStepDetails?.length && !localized?.steps?.length) {
      return rawStepDetails;
    }
    return rawSteps.map((stepText, idx) => ({
      step: idx + 1,
      title: `${t('procedure.stepLabel') || 'Step'} ${idx + 1}`,
      description: stepText,
    }));
  }, [localized, rawStepDetails, rawSteps, t]);

  const rawOfficeInfo =
    'officeAssistanceInfo' in service
      ? service.officeAssistanceInfo
      : 'department' in service
      ? service.department
      : undefined;
  const displayOfficeInfo = localized?.officeAssistanceInfo || rawOfficeInfo;

  const rawNotes: string[] =
    'importantInfo' in service
      ? service.importantInfo || []
      : service.importantNotes || [];
  const notesList: string[] = localized?.importantNotes?.length
    ? localized.importantNotes
    : rawNotes;

  const rawTips = 'tips' in service ? service.tips || [] : [];
  const tipsList = localized?.tips?.length ? localized.tips : rawTips;

  const rawDisclaimer = 'disclaimer' in service ? service.disclaimer : undefined;
  const displayDisclaimer = localized?.disclaimer || rawDisclaimer;

  const trackingGuide = getProcedureTrackingGuide(service.id, service.officialPortalUrl);
  const trackingIdName = localized?.trackingIdName || trackingGuide.trackingIdName;
  const trackingSteps = localized?.trackingSteps?.length
    ? localized.trackingSteps
    : trackingGuide.trackingSteps;

  const recommendedOffices = useMemo(
    () => getRecommendedOffices(service.id, service.category),
    [service.id, service.category]
  );
  const officialLocator = useMemo(() => getOfficialLocatorLink(service.id), [service.id]);

  const readyCount = localizedDocuments.filter((d) => Boolean(checkedMap[d.id])).length;
  const totalDocs = localizedDocuments.length;

  const channelLabel =
    trackingGuide.submissionChannels === 'online'
      ? t('procedure.channelOnline') || 'Online Portal'
      : trackingGuide.submissionChannels === 'offline'
      ? t('procedure.channelOffline') || 'In-Person Seva Kendra Required'
      : t('procedure.channelBoth') || 'Online Portal & In-Person Kendra';

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const lines: string[] = [
      `CIVICSAATHI - ${t('procedure.title') || 'VERIFIED GOVERNMENT PROCEDURE'}`,
      '============================================================',
      `${t('procedure.serviceLabel') || 'Service'}: ${displayName}`,
      `${t('procedure.categoryLabel') || 'Category'}: ${displayCategory}`,
      `${t('procedure.feeLabel') || 'Applicable Fee'}: ${displayFee || '-'}`,
      `${t('procedure.timeLabel') || 'Processing Time'}: ${displayTime || '-'}`,
      `${t('procedure.modeLabel') || 'How to Apply'}: ${channelLabel}`,
      service.officialPortalUrl
        ? `${t('procedure.officialPortalLabel') || 'Official Portal'}: ${
            service.officialPortalName || 'Official Government Portal'
          } (${service.officialPortalUrl})`
        : '',
      '',
      `1. ${t('procedure.eligibilityHeading') || 'ELIGIBILITY CRITERIA'}`,
      '------------------------------------------------------------',
      ...(eligibilityList.length
        ? eligibilityList.map((item) => `- ${item}`)
        : ['- Refer to the official portal for latest eligibility notifications.']),
      '',
      `2. ${t('procedure.documentsHeading') || 'REQUIRED DOCUMENTS CHECKLIST'} (${readyCount}/${totalDocs} ${
        t('procedure.readyWord') || 'Ready'
      })`,
      '------------------------------------------------------------',
      ...localizedDocuments.map((doc) => {
        const mark = checkedMap[doc.id] ? '[x]' : '[ ]';
        const statusTag = doc.isConditional
          ? t('procedure.conditional') || 'Conditional'
          : doc.required
          ? t('procedure.required') || 'Required'
          : t('procedure.optional') || 'Optional';
        const examples = doc.acceptedExamples?.length
          ? ` | ${t('procedure.acceptedProofs') || 'Accepted proofs'}: ${doc.acceptedExamples.join(', ')}`
          : '';
        return `${mark} ${doc.name} [${statusTag}] - ${doc.description}${examples}`;
      }),
      '',
      `3. ${t('procedure.stepsHeading') || 'STEP-BY-STEP APPLICATION PROCEDURE'}`,
      '------------------------------------------------------------',
      ...resolvedStepDetails.map(
        (step) => `${step.step}. ${step.title}: ${step.description}`
      ),
      '',
      `4. ${t('procedure.trackingHeading') || 'HOW TO TRACK YOUR APPLICATION'}`,
      '------------------------------------------------------------',
      `${t('procedure.trackingIdLabel') || 'Tracking ID Needed'}: ${trackingIdName}`,
      `${t('procedure.trackingPortalLabel') || 'Tracking Portal'}: ${trackingGuide.trackingPortalUrl}`,
      ...trackingSteps.map((s, idx) => `${idx + 1}. ${s}`),
      '',
      `5. ${t('procedure.kendrasHeading') || 'SEVA KENDRAS & OFFICIAL LOCATOR'}`,
      '------------------------------------------------------------',
      displayOfficeInfo ? `- ${displayOfficeInfo}` : '',
      ...recommendedOffices.map(
        (office) => `- ${office.name} | ${office.address} | ${office.hours || ''} | ${office.phone || ''}`
      ),
      `- ${t(officialLocator.nameKey) || officialLocator.defaultName}: ${officialLocator.url}`,
      '',
      ...(notesList.length
        ? [
            `6. ${t('procedure.notesHeading') || 'IMPORTANT GUIDELINES'}`,
            '------------------------------------------------------------',
            ...notesList.map((n) => `- ${n}`),
            '',
          ]
        : []),
      displayDisclaimer
        ? `${t('procedure.disclaimerLabel') || 'Disclaimer'}: ${displayDisclaimer}`
        : '',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${service.id}-verified-procedure.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const containerClass =
    variant === 'page'
      ? 'bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6'
      : 'space-y-6';

  return (
    <section id="verified-procedure" className={containerClass}>
      {/* Section Header + Print / Download */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-900">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t('procedure.verifiedBadge') || 'Verified Official Guidance'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('procedure.title') || 'Verified Procedure & Action Guide'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t('procedure.printBtn') || 'Print'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t('procedure.downloadBtn') || 'Download Guide'}</span>
          </button>
        </div>
      </div>

      {/* Key Metadata Strip: Fee, Timeline, Submission Mode */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 flex items-start gap-3">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 shrink-0">
            <Banknote className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
              {t('procedure.feeLabel') || 'Applicable Fee'}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
              {displayFee || t('procedure.notSpecified') || 'As per official notification'}
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 flex items-start gap-3">
          <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
              {t('procedure.timeLabel') || 'Processing Time'}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
              {displayTime || t('procedure.notSpecified') || 'As per department schedule'}
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 flex items-start gap-3">
          <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 shrink-0">
            <Globe className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
              {t('procedure.modeLabel') || 'Where to Apply'}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
              {channelLabel}
            </p>
          </div>
        </div>
      </div>

      {/* 1. Eligibility Criteria */}
      {eligibilityList.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>{t('procedure.eligibilityHeading') || 'Eligibility Criteria'}</span>
          </h3>
          <ul className="space-y-2">
            {eligibilityList.map((criteria, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 p-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{criteria}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 2. Interactive Document Checklist */}
      {localizedDocuments.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>{t('procedure.documentsHeading') || 'Required Documents Checklist'}</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                {readyCount}/{totalDocs} {t('procedure.readyWord') || 'Ready'}
              </span>
            </h3>

            <div className="flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={handleSelectAll}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline px-2 py-1 cursor-pointer"
              >
                {t('procedure.markAllReady') || 'Mark All Ready'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 px-2 py-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t('procedure.reset') || 'Reset'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {localizedDocuments.map((doc) => {
              const checked = Boolean(checkedMap[doc.id]);
              return (
                <div
                  key={doc.id}
                  onClick={() => handleToggle(doc.id)}
                  role="checkbox"
                  aria-checked={checked}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      handleToggle(doc.id);
                    }
                  }}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer space-y-2 ${
                    checked
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                      : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400">
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`text-xs sm:text-sm font-bold block ${
                            checked
                              ? 'text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-500/60'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {doc.name}
                        </span>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">
                          {doc.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${
                          doc.isConditional
                            ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900'
                            : doc.required
                            ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900'
                            : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-zinc-700'
                        }`}
                      >
                        {doc.isConditional
                          ? t('procedure.conditional') || 'Conditional'
                          : doc.required
                          ? t('procedure.required') || 'Required'
                          : t('procedure.optional') || 'Optional'}
                      </span>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                        {doc.category}
                      </span>
                    </div>
                  </div>

                  {doc.conditionNote && (
                    <p className="text-[11px] text-amber-700 dark:text-amber-300 pl-6.5">
                      {doc.conditionNote}
                    </p>
                  )}

                  {doc.acceptedExamples && doc.acceptedExamples.length > 0 && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-zinc-950 p-2 rounded-lg ml-6.5">
                      <strong className="text-slate-700 dark:text-slate-300">
                        {t('procedure.acceptedProofs') || 'Accepted proofs'}:{' '}
                      </strong>
                      {doc.acceptedExamples.join(', ')}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Where & How to Apply + Numbered Application Steps */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
            <ListOrdered className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>{t('procedure.stepsHeading') || 'Where & How to Apply'}</span>
          </h3>

          {service.officialPortalUrl && (
            <a
              href={service.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline"
            >
              <span>{service.officialPortalName || t('common.officialPortal') || 'Official Portal'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <ol className="space-y-2.5">
          {resolvedStepDetails.map((step) => (
            <li
              key={step.step}
              className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800"
            >
              <span className="w-6 h-6 rounded-full bg-blue-700 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {step.step}
              </span>
              <div className="space-y-0.5 min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* 4. Official Application Tracking Instructions */}
      <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold text-sm text-blue-900 dark:text-blue-200">
            <SearchCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>{t('procedure.trackingHeading') || 'How to Track Your Application'}</span>
          </div>
          <a
            href={trackingGuide.trackingPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300 hover:underline"
          >
            <span>{t('procedure.openTrackingPortal') || 'Open Official Status Tracker'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <p className="text-xs text-blue-900/90 dark:text-blue-200/90">
          <strong>{t('procedure.trackingIdLabel') || 'Tracking ID Needed'}: </strong>
          {trackingIdName}
        </p>

        <ol className="space-y-1.5 text-xs text-blue-950 dark:text-blue-100 list-decimal list-inside">
          {trackingSteps.map((step, idx) => (
            <li key={idx} className="leading-relaxed">
              {step}
            </li>
          ))}
        </ol>
      </div>

      {/* 5. Recommended Seva Kendras & In-Person Assistance */}
      {(trackingGuide.requiresPhysicalVisit ||
        trackingGuide.submissionChannels !== 'online' ||
        recommendedOffices.length > 0 ||
        displayOfficeInfo) && (
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
              <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>
                {t('procedure.kendrasHeading') || 'Recommended Seva Kendras & Office Help'}
              </span>
            </div>
            <Link
              to="/offices"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline no-print"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{t('procedure.openKendraFinder') || 'Open Seva Kendra Finder'}</span>
            </Link>
          </div>

          {displayOfficeInfo && (
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {displayOfficeInfo}
            </p>
          )}

          {recommendedOffices.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {recommendedOffices.map((office) => (
                <div
                  key={office.id}
                  className="p-3 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 space-y-1 text-xs"
                >
                  <p className="font-bold text-slate-900 dark:text-white">{office.name}</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-1">
                    <MapPin className="w-3 h-3 shrink-0 mt-0.5 text-slate-400" />
                    <span>{office.address}</span>
                  </p>
                  {office.hours && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span>{office.hours}</span>
                    </p>
                  )}
                  {office.phone && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Phone className="w-3 h-3 shrink-0" />
                      <span>{office.phone}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          <a
            href={officialLocator.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
          >
            <span>{t(officialLocator.nameKey) || officialLocator.defaultName}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* 6. Important Guidelines & Tips */}
      {notesList.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 space-y-2 text-xs text-amber-950 dark:text-amber-200">
          <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{t('procedure.notesHeading') || 'Important Information & Guidelines'}</span>
          </div>
          <ul className="list-disc list-inside space-y-1">
            {notesList.map((info, i) => (
              <li key={i}>{info}</li>
            ))}
          </ul>
        </div>
      )}

      {tipsList.length > 0 && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2 text-xs text-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>{t('procedure.tipsHeading') || 'Helpful Tips'}</span>
          </div>
          <ul className="list-disc list-inside space-y-1">
            {tipsList.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {displayDisclaimer && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-2 border-t border-slate-100 dark:border-zinc-800">
          <strong>{t('procedure.disclaimerLabel') || 'Official Source Disclaimer'}: </strong>
          {displayDisclaimer}
        </p>
      )}
    </section>
  );
};
