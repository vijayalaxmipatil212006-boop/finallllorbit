import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

const WIDTH_BY_SIZE = {
  sm: 'min(460px, calc(100vw - 32px))',
  md: 'min(560px, calc(100vw - 32px))',
  lg: 'min(620px, calc(100vw - 32px))',
};

export function ModalFooterActions({ children, className = '' }) {
  return (
    <div
      className={`grid w-full grid-cols-1 gap-2.5 min-[440px]:grid-cols-2 min-[440px]:gap-3 [&>*]:min-w-0 [&>*]:w-full [&>*]:max-w-full ${className}`}
    >
      {children}
    </div>
  );
}

export default function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer = null,
  size = 'md',
}) {
  const dragControls = useDragControls();
  const shouldReduceMotion = useReducedMotion();
  const desktopWidth = WIDTH_BY_SIZE[size] || WIDTH_BY_SIZE.md;

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Dialog'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111827]/45 backdrop-blur-[3px] dark:bg-[#080B16]/70"
          />

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { y: 32, opacity: 0, scale: 0.97 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { y: 0, opacity: 1, scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { y: 24, opacity: 0, scale: 0.97 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.1 }
                : { type: 'spring', damping: 28, stiffness: 360 }
            }
            drag={shouldReduceMotion ? false : 'y'}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0 }}
            dragElastic={{ top: 0, bottom: 0.3 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 420) {
                onClose?.();
              }
            }}
            style={{ '--modal-desktop-w': desktopWidth }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-full flex-col overflow-hidden rounded-t-3xl border border-white/80 bg-white shadow-[0_28px_70px_rgba(17,24,39,0.24)] ring-1 ring-slate-900/5 sm:w-[var(--modal-desktop-w)] sm:rounded-3xl dark:border-[#303A58] dark:bg-[#1B2340] dark:shadow-[0_28px_70px_rgba(4,6,15,0.68)] dark:ring-white/8"
          >
            {/* Mobile Drag Handle */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="shrink-0 cursor-grab touch-none pt-3 pb-1 active:cursor-grabbing sm:hidden"
            >
              <div className="mx-auto h-1.5 w-11 rounded-full bg-slate-200 dark:bg-[#303A58]" />
            </div>

            {/* Section 1: Modal Header */}
            {title || onClose ? (
              <div
                onPointerDown={(e) => dragControls.start(e)}
                className="flex shrink-0 touch-none items-start justify-between gap-3 border-b border-slate-100 bg-gradient-to-b from-[#FAF9FF] to-white px-6 py-4 dark:border-[#303A58] dark:from-[#202945] dark:to-[#1B2340]"
              >
                <div className="min-w-0 flex-1">
                  {title ? (
                    <h2 className="truncate text-lg font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]">
                      {title}
                    </h2>
                  ) : null}
                  {subtitle ? (
                    <p className="mt-0.5 text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
                      {subtitle}
                    </p>
                  ) : null}
                </div>
                {onClose ? (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="-mr-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#6B7280] transition-colors hover:bg-slate-100 hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-[#6C4CF1] dark:text-[#A8B0C5] dark:hover:bg-[#283250] dark:hover:text-[#F5F5FC] dark:focus-visible:outline-[#9B83FF]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                ) : null}
              </div>
            ) : null}

            {/* Section 2: Modal Content (Scrollable) */}
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 py-5">
              {children}
            </div>

            {/* Section 3: Modal Footer (Sticky inside modal container) */}
            {footer ? (
              <div className="shrink-0 border-t border-slate-100 bg-slate-50/85 px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-xs dark:border-[#303A58] dark:bg-[#151B30]/95">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
