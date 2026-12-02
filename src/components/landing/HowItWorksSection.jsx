import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftRight, Receipt, Users } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    label: 'Create a group',
    icon: Users,
    description:
      'Create a group for your trip, apartment, hostel or everyday plans. Add everyone who shares the expenses.',
    surface:
      'border-[#6C4CF1]/20 bg-gradient-to-br from-[#F0ECFF]/85 via-white to-white dark:border-[#9B83FF]/30 dark:from-[#9B83FF]/16 dark:via-[#1B2340] dark:to-[#1B2340]',
    badge: 'primary-gradient text-white shadow-[0_10px_24px_rgba(108,76,241,0.3)]',
    accentText: 'text-[#6C4CF1] dark:text-[#9B83FF]',
  },
  {
    number: '02',
    label: 'Add expenses',
    icon: Receipt,
    description:
      'Record bills and divide them equally, by exact amounts, percentages or custom shares.',
    surface:
      'border-[#0EA5E9]/20 bg-gradient-to-br from-[#EFF6FF]/85 via-white to-white dark:border-[#38BDF8]/30 dark:from-[#38BDF8]/15 dark:via-[#1B2340] dark:to-[#1B2340]',
    badge: 'bg-[#17182B] text-white shadow-[0_10px_24px_rgba(23,24,43,0.22)] dark:bg-[#283250] dark:ring-1 dark:ring-[#38BDF8]/35',
    accentText: 'text-[#0EA5E9] dark:text-[#38BDF8]',
  },
  {
    number: '03',
    label: 'Settle up',
    icon: ArrowLeftRight,
    description:
      'See who owes whom. OrbitSplit simplifies outstanding balances into clear payment suggestions.',
    surface:
      'border-[#16A34A]/20 bg-gradient-to-br from-[#ECFDF5]/85 via-white to-white dark:border-[#53D6B0]/30 dark:from-[#53D6B0]/14 dark:via-[#1B2340] dark:to-[#1B2340]',
    badge: 'bg-[#16A34A] text-white shadow-[0_10px_24px_rgba(22,163,74,0.26)] dark:bg-[#53D6B0] dark:text-[#101426]',
    accentText: 'text-[#16A34A] dark:text-[#53D6B0]',
  },
];

export default function HowItWorksSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-extrabold tracking-[0.16em] text-[#6C4CF1] uppercase dark:text-[#9B83FF]">
          How it works
        </p>
        <h2
          className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#17182B] dark:text-[#F5F5FC] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Shared expenses. Three simple steps.
        </h2>
        <p className="mt-3 text-base text-[#6B7280] dark:text-[#A8B0C5]">
          Everything from adding a bill to settling up, made effortless.
        </p>
      </div>

      <div className="relative mt-14">
        {/* Animated connecting line on desktop */}
        <svg
          className="pointer-events-none absolute top-14 right-[15%] left-[15%] hidden h-8 w-[70%] md:block"
          viewBox="0 0 700 32"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path
            d="M 8 16 Q 180 2 350 16 T 692 16"
            stroke="#C7B9FC"
            className="dark:stroke-[#9B83FF]/45"
            strokeWidth="2.5"
            strokeDasharray="7 7"
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.36,
                  delay: shouldReduceMotion ? 0 : idx * 0.13,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -4, transition: { type: 'spring', stiffness: 400, damping: 28 } }
                }
                className={`relative rounded-3xl border p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_32px_rgba(17,24,39,0.05)] transition-shadow hover:shadow-[0_18px_42px_rgba(108,76,241,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_14px_34px_rgba(0,0,0,0.32)] dark:hover:shadow-[0_20px_46px_rgba(0,0,0,0.45)] ${item.surface}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl ${item.badge}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className={`tabular-nums text-sm font-extrabold tracking-widest ${item.accentText}`}>
                    STEP {item.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                  {item.label}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
