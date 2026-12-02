import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import Button from './Button';

export default function ConfirmDialog({
  open,
  title,
  description,
  summary = null,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmVariant = 'danger',
  onConfirm,
  onCancel,
}) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (typeof document === 'undefined') return null;

  const isPrimary = confirmVariant === 'primary';

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
          aria-describedby="confirm-dialog-desc"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            onClick={onCancel}
            className="fixed inset-0 bg-[#111827]/45 backdrop-blur-[3px] dark:bg-[#080B16]/70"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.1 }
                : { type: 'spring', damping: 28, stiffness: 380 }
            }
            style={{ width: 'min(448px, calc(100vw - 32px))' }}
            className="relative z-10 flex max-h-[90dvh] max-w-full flex-col overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_28px_70px_rgba(17,24,39,0.24)] ring-1 ring-slate-900/5 dark:border-[#303A58] dark:bg-[#1B2340] dark:shadow-[0_28px_70px_rgba(4,6,15,0.68)] dark:ring-white/8"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-100 bg-gradient-to-b from-[#FAF9FF] to-white px-6 py-4 dark:border-[#303A58] dark:from-[#202945] dark:to-[#1B2340]">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isPrimary
                      ? 'bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]'
                      : 'bg-[#FEF2F2] text-[#EF4444] dark:bg-[#FF858E]/18 dark:text-[#FF858E]'
                  }`}
                >
                  {isPrimary ? (
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <h2
                  id="confirm-dialog-title"
                  className="truncate text-lg font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]"
                >
                  {title}
                </h2>
              </div>
              {onCancel ? (
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Close"
                  className="-mr-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#6B7280] transition-colors hover:bg-slate-100 hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-[#6C4CF1] dark:text-[#A8B0C5] dark:hover:bg-[#283250] dark:hover:text-[#F5F5FC] dark:focus-visible:outline-[#9B83FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            {/* Content */}
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 py-5">
              {summary ? <div className="mb-4">{summary}</div> : null}
              {description ? (
                <p
                  id="confirm-dialog-desc"
                  className="text-sm leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]"
                >
                  {description}
                </p>
              ) : null}
            </div>

            {/* Footer */}
            <div className="shrink-0 border-t border-slate-100 bg-slate-50/85 px-6 py-4 dark:border-[#303A58] dark:bg-[#151B30]/95">
              <div className="grid w-full grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 min-[420px]:gap-3 [&>*]:min-w-0 [&>*]:w-full [&>*]:max-w-full">
                <Button variant="secondary" fullWidth onClick={onCancel}>
                  {cancelLabel}
                </Button>
                <Button variant={confirmVariant} fullWidth onClick={onConfirm}>
                  {confirmLabel}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
