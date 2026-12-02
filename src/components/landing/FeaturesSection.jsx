import { motion, useReducedMotion } from 'framer-motion';
import {
  Eye,
  GitMerge,
  MessageCircle,
  QrCode,
  Scale,
  SlidersHorizontal,
} from 'lucide-react';
import { useIsMobile } from '../../utils/useMediaQuery';

const FEATURES = [
  {
    icon: SlidersHorizontal,
    title: 'Flexible Splitting',
    description:
      'Split expenses equally, by exact amount, percentage or shares.',
    gradient: 'from-[#F0ECFF]/80 via-white to-white dark:from-[#9B83FF]/16 dark:via-[#1B2340] dark:to-[#1B2340]',
    iconClass: 'bg-[#F0ECFF] text-[#6C4CF1] ring-[#6C4CF1]/20 dark:bg-[#9B83FF]/18 dark:text-[#9B83FF] dark:ring-[#9B83FF]/30',
  },
  {
    icon: Scale,
    title: 'Clear Balances',
    description:
      'Understand who owes whom without manually calculating every transaction.',
    gradient: 'from-[#EFF6FF]/80 via-white to-white dark:from-[#38BDF8]/14 dark:via-[#1B2340] dark:to-[#1B2340]',
    iconClass: 'bg-sky-50 text-sky-600 ring-sky-200/80 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-sky-400/30',
  },
  {
    icon: GitMerge,
    title: 'Simplified Settlements',
    description:
      'Combine overlapping debts into fewer, clearer suggested transfers.',
    gradient: 'from-[#ECFDF5]/80 via-white to-white dark:from-[#53D6B0]/14 dark:via-[#1B2340] dark:to-[#1B2340]',
    iconClass: 'bg-[#ECFDF5] text-[#16A34A] ring-[#16A34A]/20 dark:bg-[#53D6B0]/15 dark:text-[#53D6B0] dark:ring-[#53D6B0]/30',
  },
  {
    icon: QrCode,
    title: 'UPI Payments',
    description:
      'Generate payment links and QR codes for convenient settlements.',
    gradient: 'from-[#FAF5FF]/80 via-white to-white dark:from-[#A855F7]/14 dark:via-[#1B2340] dark:to-[#1B2340]',
    iconClass: 'bg-purple-50 text-purple-600 ring-purple-200/80 dark:bg-purple-400/15 dark:text-purple-300 dark:ring-purple-400/30',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Reminders',
    description:
      'Share personalised payment reminders with friends.',
    gradient: 'from-[#FFFBEB]/80 via-white to-white dark:from-[#FBBF24]/14 dark:via-[#1B2340] dark:to-[#1B2340]',
    iconClass: 'bg-amber-50 text-amber-600 ring-amber-200/80 dark:bg-amber-400/15 dark:text-amber-300 dark:ring-amber-400/30',
  },
  {
    icon: Eye,
    title: 'Complete Transparency',
    description:
      'Understand every expense allocation and exactly how your balance is calculated.',
    gradient: 'from-[#FEF2F2]/75 via-white to-white dark:from-[#FF858E]/14 dark:via-[#1B2340] dark:to-[#1B2340]',
    iconClass: 'bg-rose-50 text-[#EF4444] ring-rose-200/80 dark:bg-[#FF858E]/15 dark:text-[#FF858E] dark:ring-[#FF858E]/30',
  },
];

export default function FeaturesSection() {
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <section
      id="features"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-extrabold tracking-[0.16em] text-[#6C4CF1] uppercase dark:text-[#9B83FF]">
          Core capabilities
        </p>
        <h2
          className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#17182B] dark:text-[#F5F5FC] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Everything shared. Everything sorted.
        </h2>
        <p className="mt-3 text-base text-[#6B7280] dark:text-[#A8B0C5]">
          Thoughtfully built for everyday Indian trips, flatmates, and group plans.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.32,
                delay: shouldReduceMotion ? 0 : idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={
                shouldReduceMotion || isMobile
                  ? undefined
                  : { y: -4, transition: { type: 'spring', stiffness: 400, damping: 26 } }
              }
              className={`group relative overflow-hidden rounded-3xl border border-slate-200/75 bg-gradient-to-br ${feat.gradient} p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_28px_rgba(17,24,39,0.04)] transition-all hover:border-[#6C4CF1]/25 hover:shadow-[0_18px_40px_rgba(108,76,241,0.12)] dark:border-[#303A58] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_32px_rgba(0,0,0,0.3)] dark:hover:border-[#9B83FF]/40 dark:hover:shadow-[0_20px_44px_rgba(0,0,0,0.45)]`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-200 group-hover:scale-105 ${feat.iconClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="h-2 w-2 rounded-full bg-slate-200 transition-colors group-hover:bg-[#6C4CF1]/50 dark:bg-[#303A58] dark:group-hover:bg-[#9B83FF]" />
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
                {feat.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
