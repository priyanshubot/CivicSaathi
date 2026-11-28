import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PopularServiceHub } from '../data/popularServices';
import { SERVICES_DATA } from '../data/services';
import { ServiceVisual } from './ServiceIcon';
import { ArrowRight, Banknote, Clock, Files, X } from 'lucide-react';

interface ServiceActionModalProps {
  hub: PopularServiceHub | null;
  onClose: () => void;
}

export const ServiceActionModal: React.FC<ServiceActionModalProps> = ({
  hub,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (hub) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [hub]);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="service-choice-title"
      onClose={onClose}
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutsideDialog(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && isOutsideDialog(e)) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      {...({ closedby: 'any' } as any)}
      className="m-auto w-[calc(100%-1.5rem)] max-w-2xl rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-white p-0 shadow-2xl overflow-hidden"
    >
      {hub && (
        <div className="flex flex-col max-h-[88dvh]">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-zinc-800 flex items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                  {hub.name}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-zinc-800">
                  {hub.category}
                </span>
              </div>
              <h1
                id="service-choice-title"
                className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight"
              >
                {hub.dialogQuestion}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {hub.dialogSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-900 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 shrink-0 cursor-pointer"
              aria-label="Close service options"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body: Action Choices */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
            <div className="rounded-2xl overflow-hidden">
              <ServiceVisual
                serviceId={hub.visualServiceId}
                category={hub.category}
                categoryLabel={hub.category}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {hub.options.map((option, idx) => {
                const targetService = SERVICES_DATA.find(
                  (s) => s.id === option.serviceId
                );
                const feeText =
                  targetService?.conciseFee || targetService?.fee || '';
                const timeText =
                  targetService?.conciseProcessingTime ||
                  targetService?.processingTime ||
                  '';
                const docsCount = targetService?.requiredDocuments.length ?? 0;

                return (
                  <Link
                    key={option.serviceId}
                    to={`/services/${option.serviceId}`}
                    autoFocus={idx === 0}
                    onClick={() => dialogRef.current?.close()}
                    className="group flex flex-col justify-between gap-3.5 p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/70 hover:bg-white dark:hover:bg-zinc-900 hover:border-blue-500 dark:hover:border-blue-500 transition shadow-2xs hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="space-y-2 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-900/70">
                          {option.badge}
                        </span>
                      </div>

                      <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                        {option.label}
                      </h2>

                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {option.description}
                      </p>

                      {option.highlights && option.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {option.highlights.map((item) => (
                            <span
                              key={item}
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white dark:bg-zinc-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-zinc-800"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 dark:border-zinc-800 space-y-3">
                      {targetService && (
                        <div className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                          {feeText && (
                            <div className="flex items-center gap-1.5 min-w-0">
                              <Banknote className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">
                                Fee:{' '}
                                <strong className="text-slate-900 dark:text-slate-100">
                                  {feeText}
                                </strong>
                              </span>
                            </div>
                          )}
                          {timeText && (
                            <div className="flex items-center gap-1.5 min-w-0">
                              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">
                                Time:{' '}
                                <strong className="text-slate-900 dark:text-slate-100">
                                  {timeText}
                                </strong>
                              </span>
                            </div>
                          )}
                          <div className="flex items-center gap-1.5">
                            <Files className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>
                              <strong className="text-slate-900 dark:text-slate-100">
                                {docsCount}
                              </strong>{' '}
                              Required Documents
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="w-full flex items-center justify-center gap-2 bg-blue-700 group-hover:bg-blue-800 dark:bg-blue-600 dark:group-hover:bg-blue-500 text-white text-xs font-semibold py-2 px-3 rounded-xl transition-colors">
                        <span>{option.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl-flip" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 sm:px-6 py-3.5 bg-slate-50 dark:bg-black border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Opens verified eligibility, required documents, fees &amp; step-by-step checklist.
            </span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-900 transition cursor-pointer shrink-0"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
