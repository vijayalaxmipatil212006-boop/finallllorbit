import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, RotateCcw, X } from 'lucide-react';

const ICON_MAP = {
  success: {
    Icon: CheckCircle2,
    color: 'text-[#4ADE80]',
    ringBg: 'bg-[#16A34A]/20',
  },
  error: {
    Icon: AlertCircle,
    color: 'text-[#F87171]',
    ringBg: 'bg-[#EF4444]/20',
  },
  info: {
    Icon: Info,
    color: 'text-[#A78BFA]',
    ringBg: 'bg-[#6C4CF1]/25',
  },
};

export function ToastItem({ toast, onDismiss }) {
  const shouldReduceMotion = useReducedMotion();
  const meta = ICON_MAP[toast.type] || ICON_MAP.info;
  const Icon = meta.Icon;

  return (
    <motion.div
      layout
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.96 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.96 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      role="status"
      className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-[#111827]/95 px-4 py-3 text-white shadow-[0_18px_42px_rgba(17,24,39,0.28)] ring-1 ring-white/12 backdrop-blur-md dark:bg-[#283250]/95 dark:ring-[#3E4B70] dark:shadow-[0_20px_48px_rgba(4,6,15,0.65)]"
    >
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${meta.ringBg}`}
      >
        <Icon className={`h-4 w-4 ${meta.color}`} aria-hidden="true" />
      </span>
      <p className="min-w-0 flex-1 text-sm font-medium leading-snug text-white/95">
        {toast.message}
      </p>
      {toast.action ? (
        <button
          type="button"
          onClick={() => {
            toast.action.onClick?.();
            onDismiss(toast.id);
          }}
          className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#6C4CF1] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#8F6BFF] focus-visible:outline-2 focus-visible:outline-white"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>{toast.action.label}</span>
        </button>
      ) : null}
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="-mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

export default function ToastContainer({ toasts = [], onDismiss }) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-4 z-[90] flex flex-col items-center gap-2 px-4 sm:right-6 sm:left-auto sm:items-end"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
}
