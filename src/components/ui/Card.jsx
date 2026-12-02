import { motion, useReducedMotion } from 'framer-motion';
import { useIsMobile } from '../../utils/useMediaQuery';

const VARIANT_CLASSES = {
  default:
    'bg-white/95 border border-slate-200/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_24px_rgba(17,24,39,0.05)] dark:bg-[#1B2340] dark:border-[#303A58] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_10px_30px_rgba(4,6,15,0.38)]',
  elevated:
    'bg-white border border-slate-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_32px_rgba(17,24,39,0.07)] dark:bg-[#1B2340] dark:border-[#303A58] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_16px_38px_rgba(4,6,15,0.45)]',
  mint:
    'bg-gradient-to-br from-[#ECFDF5] via-[#F7FEFA] to-white border border-[#16A34A]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_26px_rgba(22,163,74,0.08)] dark:from-[#53D6B0]/14 dark:via-[#1B2340] dark:to-[#1B2340] dark:border-[#53D6B0]/30 dark:shadow-[inset_0_1px_0_rgba(83,214,176,0.08),0_12px_32px_rgba(4,6,15,0.42)]',
  coral:
    'bg-gradient-to-br from-[#FEF2F2] via-[#FFF9F9] to-white border border-[#EF4444]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_26px_rgba(239,68,68,0.08)] dark:from-[#FF858E]/14 dark:via-[#1B2340] dark:to-[#1B2340] dark:border-[#FF858E]/30 dark:shadow-[inset_0_1px_0_rgba(255,133,142,0.08),0_12px_32px_rgba(4,6,15,0.42)]',
  violet:
    'bg-gradient-to-br from-[#F0ECFF] via-[#FAF9FF] to-white border border-[#6C4CF1]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_28px_rgba(108,76,241,0.09)] dark:from-[#9B83FF]/16 dark:via-[#1B2340] dark:to-[#1B2340] dark:border-[#9B83FF]/30 dark:shadow-[inset_0_1px_0_rgba(155,131,255,0.1),0_14px_34px_rgba(4,6,15,0.45)]',
  glass:
    'bg-white/80 backdrop-blur-md border border-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_30px_rgba(17,24,39,0.06)] dark:bg-[#202945]/82 dark:border-[#303A58] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_14px_34px_rgba(4,6,15,0.42)]',
};

export default function Card({
  children,
  variant = 'default',
  className = '',
  onClick,
  staggerIndex = 0,
  noPadding = false,
  hoverLift = false,
  as = 'div',
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const isInteractive = typeof onClick === 'function';
  const Component = isInteractive ? motion.button : motion[as] || motion.div;

  const allowHoverLift = (isInteractive || hoverLift) && !shouldReduceMotion && !isMobile;
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;

  return (
    <Component
      type={isInteractive ? 'button' : undefined}
      onClick={onClick}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.26,
        delay: shouldReduceMotion ? 0 : Math.min(staggerIndex * 0.035, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        allowHoverLift
          ? {
              y: -4,
              transition: { type: 'spring', stiffness: 420, damping: 28 },
            }
          : undefined
      }
      whileTap={
        isInteractive && !shouldReduceMotion
          ? { scale: 0.985, transition: { type: 'spring', stiffness: 480, damping: 30 } }
          : undefined
      }
      className={`w-full rounded-2xl text-left transition-all duration-200 ${variantClass} ${
        isInteractive || hoverLift
          ? 'hover:border-[#6C4CF1]/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_16px_38px_rgba(108,76,241,0.13)] dark:hover:border-[#9B83FF]/45 dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_42px_rgba(128,101,245,0.16)]'
          : ''
      } ${noPadding ? '' : 'p-5'} ${
        isInteractive
          ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CF1] dark:focus-visible:outline-[#9B83FF]'
          : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
