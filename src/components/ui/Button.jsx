import { motion, useReducedMotion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'primary-gradient text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_8px_20px_rgba(108,76,241,0.28)] hover:brightness-[1.04] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_26px_rgba(108,76,241,0.36)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_24px_rgba(128,101,245,0.32)]',
  secondary:
    'border border-slate-200/90 bg-white text-[#111827] shadow-[0_2px_10px_rgba(17,24,39,0.05)] hover:border-[#6C4CF1]/25 hover:bg-[#FAF9FF] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#F5F5FC] dark:shadow-[0_2px_12px_rgba(4,6,15,0.32)] dark:hover:border-[#9B83FF]/45 dark:hover:bg-[#283250]',
  subtle:
    'border border-[#6C4CF1]/15 bg-[#F0ECFF] text-[#5B3BE6] hover:border-[#6C4CF1]/30 hover:bg-[#E7E0FF] dark:border-[#9B83FF]/30 dark:bg-[#9B83FF]/15 dark:text-[#C4B5FD] dark:hover:border-[#9B83FF]/50 dark:hover:bg-[#9B83FF]/24',
  danger:
    'bg-[#EF4444] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_6px_16px_rgba(239,68,68,0.25)] hover:bg-[#DC2626] dark:bg-[#E04F5F] dark:hover:bg-[#C93D4D]',
  ghost:
    'bg-transparent text-[#6B7280] hover:bg-slate-200/55 hover:text-[#111827] dark:text-[#A8B0C5] dark:hover:bg-[#283250] dark:hover:text-[#F5F5FC]',
};

const SIZES = {
  sm: 'min-h-[40px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-sm',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon: Icon = null,
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const variantClass = VARIANTS[variant] || VARIANTS.primary;
  const sizeClass = SIZES[size] || SIZES.md;
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      whileHover={
        !isDisabled && !shouldReduceMotion
          ? { y: -1, transition: { duration: 0.14 } }
          : undefined
      }
      whileTap={
        !isDisabled && !shouldReduceMotion
          ? { scale: 0.97, transition: { type: 'spring', stiffness: 520, damping: 30 } }
          : undefined
      }
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-all select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CF1] dark:focus-visible:outline-[#9B83FF] disabled:cursor-not-allowed disabled:opacity-50 ${variantClass} ${sizeClass} ${
        fullWidth ? 'w-full min-w-0 max-w-full shrink' : 'shrink-0'
      } ${className}`}
      {...rest}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      ) : Icon ? (
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : null}
      <span className="truncate">{children}</span>
    </motion.button>
  );
}
