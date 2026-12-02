import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useIsMobile } from '../../utils/useMediaQuery';
import { BrandLogo, ThemeToggle } from '../ui';
import Avatar from '../ui/Avatar';

export default function AuthSplitShell({ children, subtitle }) {
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const animateMotion = !shouldReduceMotion && !isMobile;

  return (
    <div className="orbit-mesh-bg grid min-h-screen grid-cols-1 lg:grid-cols-12">
      {/* Left Panel: Structured violet gradient composition (no overlaps, no fake testimonials) */}
      <div className="primary-gradient relative hidden flex-col justify-between overflow-hidden px-10 py-10 text-white lg:col-span-6 lg:flex xl:px-14 xl:py-12">
        {/* Subtle atmospheric glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#4F35C8]/40 blur-3xl"
          aria-hidden="true"
        />

        {/* 1. Brand identity at top */}
        <div className="relative z-10">
          <a
            href="#/"
            className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-white"
          >
            <BrandLogo light />
          </a>
        </div>

        {/* 2. Headline & supporting text (completely clear of floating cards) */}
        <div className="relative z-10 mt-6 max-w-lg">
          <h1
            className="text-3xl font-extrabold tracking-tight text-white xl:text-[40px] xl:leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Split bills. Settle fast. Stay friends.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 xl:text-base">
            The smarter way to manage shared expenses, trips and everyday bills.
          </p>
        </div>

        {/* 3. Custom orbital illustration in the centre + 3 cleanly arranged floating UI cards */}
        <div className="relative z-10 my-6 flex h-[300px] w-full items-center justify-center">
          {/* Custom SVG Orbital Illustration connecting members */}
          <svg
            viewBox="0 0 460 280"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <motion.ellipse
              cx="230"
              cy="140"
              rx="178"
              ry="96"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              animate={animateMotion ? { rotate: [0, 360] } : undefined}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '230px 140px' }}
            />
            <ellipse
              cx="230"
              cy="140"
              rx="118"
              ry="64"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
            {/* Curved member connection paths */}
            <path
              d="M 88 86 Q 230 34 368 112"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M 110 210 Q 230 245 362 184"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.6"
              fill="none"
            />
            {/* Member orbital nodes */}
            <circle cx="88" cy="86" r="5" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="368" cy="112" r="5" fill="#86EFAC" />
            <circle cx="230" cy="140" r="14" fill="rgba(255,255,255,0.16)" />
            <circle cx="230" cy="140" r="6" fill="#FFFFFF" />
          </svg>

          {/* Structured 3-card stack layered over the orbital path without overlapping each other */}
          <div className="relative z-10 flex w-full max-w-[440px] flex-col gap-3.5">
            {/* Card 1: Dinner expense: ₹2,400 */}
            <motion.div
              animate={animateMotion ? { y: [0, -5, 0] } : undefined}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[82%] self-start rounded-2xl bg-white/95 px-4 py-3 text-[#111827] shadow-[0_16px_38px_rgba(17,24,39,0.2)] backdrop-blur-md dark:border dark:border-[#303A58] dark:bg-[#1B2340]/95 dark:text-[#F5F5FC]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0ECFF] text-lg dark:bg-[#9B83FF]/20">
                    🍔
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#6B7280] dark:text-[#A8B0C5]">
                      Goa Trip · Equal split
                    </p>
                    <p className="text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                      Dinner expense
                    </p>
                  </div>
                </div>
                <span className="tabular-nums text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  ₹2,400
                </span>
              </div>
            </motion.div>

            {/* Card 2: Kabir pays Aarav: ₹1,000 */}
            <motion.div
              animate={animateMotion ? { y: [0, 5, 0] } : undefined}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="w-[84%] self-end rounded-2xl bg-white/95 px-4 py-3 text-[#111827] shadow-[0_16px_38px_rgba(17,24,39,0.2)] backdrop-blur-md dark:border dark:border-[#303A58] dark:bg-[#1B2340]/95 dark:text-[#F5F5FC]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Avatar name="Kabir" initials="KA" color="#F59E0B" size="xs" />
                  <ArrowRight className="h-3.5 w-3.5 text-[#6B7280] dark:text-[#A8B0C5]" aria-hidden="true" />
                  <Avatar name="Aarav" initials="AA" color="#0EA5E9" size="xs" />
                  <div className="pl-1">
                    <p className="text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                      Kabir pays Aarav
                    </p>
                    <p className="text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">
                      Direct UPI transfer
                    </p>
                  </div>
                </div>
                <span className="tabular-nums text-base font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                  ₹1,000
                </span>
              </div>
            </motion.div>

            {/* Card 3: All settled successfully */}
            <motion.div
              animate={animateMotion ? { y: [0, -4, 0] } : undefined}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="w-[74%] self-start rounded-2xl bg-white/95 px-4 py-3 text-[#111827] shadow-[0_16px_38px_rgba(17,24,39,0.2)] backdrop-blur-md dark:border dark:border-[#303A58] dark:bg-[#1B2340]/95 dark:text-[#F5F5FC]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/12 text-[#16A34A] dark:bg-[#53D6B0]/18 dark:text-[#53D6B0]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                    All settled successfully
                  </p>
                  <p className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                    Zero pending balances
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4. Separate product statement at the bottom */}
        <div className="relative z-10 flex items-center gap-3 rounded-2xl bg-white/12 px-4 py-3.5 ring-1 ring-white/20 backdrop-blur-sm">
          <ShieldCheck className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
          <p className="text-xs font-medium leading-relaxed text-white/90">
            Exact paise calculations, simplified group transfers, and instant UPI
            settlements—zero ads, zero spreadsheets.
          </p>
        </div>
      </div>

      {/* Right Panel: Form Card */}
      <div className="relative flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-6 lg:px-14">
        <div className="absolute top-5 right-5 hidden lg:block">
          <ThemeToggle size="sm" />
        </div>
        <div className="mx-auto w-full max-w-[440px]">
          <div className="mb-8 flex items-center justify-between gap-3 lg:hidden">
            <a href="#/">
              <BrandLogo />
            </a>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
                {subtitle}
              </span>
              <ThemeToggle size="sm" />
            </div>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
