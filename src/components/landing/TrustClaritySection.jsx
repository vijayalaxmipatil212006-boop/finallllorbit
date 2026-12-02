import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  GitMerge,
  QrCode,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';

const CAPABILITIES = [
  {
    icon: SlidersHorizontal,
    title: 'Four Split Modes',
    description:
      'Switch seamlessly between equal splits, exact rupee entries, percentages, and proportional share ratios.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Expense Calculations',
    description:
      'Integer-paise arithmetic ensures every bill adds up to the exact total with zero hidden rounding discrepancies.',
  },
  {
    icon: Database,
    title: 'Persistent Group Records',
    description:
      'Every group, expense edit, member list, and recorded settlement stays organised and preserved across sessions.',
  },
  {
    icon: GitMerge,
    title: 'Clear Settlement Suggestions',
    description:
      'Group balances are computed independently per group and simplified into clear debtor-to-creditor transfers.',
  },
  {
    icon: QrCode,
    title: 'Convenient UPI Payment Shortcuts',
    description:
      'Pay directly with deep-linked UPI URIs, scannable QR codes, one-tap UPI ID copy, and WhatsApp reminders.',
  },
];

export default function TrustClaritySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-10 rounded-[32px] border border-slate-200/80 bg-white/90 p-7 shadow-[0_14px_40px_rgba(17,24,39,0.05)] backdrop-blur-md dark:border-[#303A58] dark:bg-[#1B2340]/92 dark:shadow-[0_18px_46px_rgba(0,0,0,0.35)] sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-extrabold tracking-[0.16em] text-[#6C4CF1] uppercase dark:text-[#9B83FF]">
            Built for clarity
          </p>
          <h2
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#17182B] dark:text-[#F5F5FC] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Honest math. Effortless clarity.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B7280] dark:text-[#A8B0C5] sm:text-base">
            No cluttered charts, no distracting ads, and no guesswork. OrbitSplit
            focuses purely on showing who paid, who owes whom, and the cleanest
            way to settle every group balance.
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#16A34A]/20 bg-[#ECFDF5]/70 px-4 py-3 dark:border-[#53D6B0]/30 dark:bg-[#53D6B0]/12">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A34A] dark:text-[#53D6B0]" aria-hidden="true" />
            <p className="text-xs font-semibold text-[#17182B] dark:text-[#F5F5FC]">
              Per-group accounting ensures balances in one trip never quietly
              offset another group.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.3,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                }}
                className={`rounded-2xl border border-slate-200/75 bg-[#F8F9FD] p-5 dark:border-[#303A58] dark:bg-[#202945] ${
                  idx === CAPABILITIES.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6C4CF1] shadow-2xs ring-1 ring-[#6C4CF1]/15 dark:bg-[#283250] dark:text-[#9B83FF] dark:ring-[#9B83FF]/25">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
