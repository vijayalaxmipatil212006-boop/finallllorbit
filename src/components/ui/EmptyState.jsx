import { motion, useReducedMotion } from 'framer-motion';
import { useIsMobile } from '../../utils/useMediaQuery';
import Button from './Button';

function OrbitalEmptyIllustration() {
  return (
    <svg
      width="116"
      height="92"
      viewBox="0 0 116 92"
      fill="none"
      aria-hidden="true"
      className="mx-auto"
    >
      <ellipse
        cx="58"
        cy="46"
        rx="48"
        ry="28"
        stroke="#DDD5FE"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        className="orbit-spin-slow dark:stroke-[#9B83FF]/40"
      />
      <ellipse
        cx="58"
        cy="46"
        rx="32"
        ry="18"
        stroke="#C7B9FC"
        strokeWidth="1.5"
        className="orbit-spin-reverse dark:stroke-[#8065F5]/50"
      />
      <rect
        x="34"
        y="22"
        width="48"
        height="48"
        rx="16"
        fill="white"
        stroke="#E4DFFD"
        strokeWidth="1.5"
        className="dark:fill-[#202945] dark:stroke-[#303A58]"
      />
      <rect x="43" y="34" width="30" height="6" rx="3" fill="#DDD5FE" className="dark:fill-[#9B83FF]/40" />
      <rect x="43" y="45" width="20" height="5" rx="2.5" fill="#EDE9FE" className="dark:fill-[#303A58]" />
      <circle cx="80" cy="60" r="13" fill="#6C4CF1" className="dark:fill-[#8065F5]" />
      <path
        d="M75.5 60L78.5 63L85 56.5"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="28" r="4" fill="#8F6BFF" fillOpacity="0.65" />
      <circle cx="98" cy="30" r="3.5" fill="#16A34A" fillOpacity="0.6" className="dark:fill-[#53D6B0]" />
    </svg>
  );
}

export default function EmptyState({
  icon: Icon = null,
  emoji = null,
  title,
  description,
  actionLabel = null,
  onAction = null,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/75 bg-gradient-to-b from-white to-[#FAF9FF] px-6 py-10 text-center shadow-[0_8px_28px_rgba(17,24,39,0.05)] dark:border-[#303A58] dark:from-[#1B2340] dark:to-[#151B30] dark:shadow-[0_14px_38px_rgba(4,6,15,0.42)] ${className}`}
    >
      {emoji ? (
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#6C4CF1]/15 bg-[#F0ECFF] dark:border-[#9B83FF]/30 dark:bg-[#9B83FF]/15">
          <span className="text-3xl" aria-hidden="true">
            {emoji}
          </span>
        </div>
      ) : Icon ? (
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#6C4CF1]/15 bg-[#F0ECFF] text-[#6C4CF1] dark:border-[#9B83FF]/30 dark:bg-[#9B83FF]/15 dark:text-[#9B83FF]">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </div>
      ) : (
        <div className={`mb-3 ${isMobile ? '' : ''}`}>
          <OrbitalEmptyIllustration />
        </div>
      )}
      <h3 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">{title}</h3>
      {description ? (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
          {description}
        </p>
      ) : null}
      {actionLabel && onAction ? (
        <div className="mt-5">
          <Button variant="primary" size="md" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </motion.div>
  );
}
