import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle({ className = '', size = 'md' }) {
  const { isDark, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const sizeClass =
    size === 'sm'
      ? 'min-h-[40px] min-w-[40px] h-10 w-10'
      : 'min-h-[44px] min-w-[44px] h-11 w-11';

  const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white/85 text-[#17182B] shadow-2xs transition-colors duration-200 hover:border-[#6C4CF1]/35 hover:bg-[#F0ECFF]/70 hover:text-[#6C4CF1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CF1] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#F5F5FC] dark:hover:border-[#9B83FF]/45 dark:hover:bg-[#283250] dark:hover:text-[#9B83FF] dark:focus-visible:outline-[#9B83FF] ${sizeClass} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -35, scale: 0.75 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 35, scale: 0.75 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 35, scale: 0.75 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -35, scale: 0.75 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
