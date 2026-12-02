import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { useIsMobile } from '../../utils/useMediaQuery';
import { Avatar, Button } from '../ui';

const ROTATING_WORDS = [
  'Trips.',
  'Rent.',
  'Dinners.',
  'Roommates.',
  'Hostel life.',
];

function RotatingContextWord() {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <div className="mt-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#6B7280] dark:text-[#A8B0C5] sm:text-base">
        <span>Built effortlessly for</span>
        <span className="font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
          Trips · Rent · Dinners · Roommates · Hostel life
        </span>
      </div>
    );
  }

  return (
    <div className="mt-5 flex items-center gap-2.5 text-sm font-semibold text-[#6B7280] dark:text-[#A8B0C5] sm:text-base">
      <span>Built for</span>
      <div className="relative inline-flex h-8 min-w-[138px] items-center overflow-hidden rounded-xl border border-[#6C4CF1]/20 bg-[#F0ECFF]/85 px-3 dark:border-[#9B83FF]/30 dark:bg-[#9B83FF]/16">
        <AnimatePresence mode="wait">
          <motion.span
            key={ROTATING_WORDS[index]}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="font-extrabold text-[#5B3BE6] dark:text-[#C4B5FD]"
          >
            {ROTATING_WORDS[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function HeroOrbitalComposition() {
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const disableIntensive = shouldReduceMotion || isMobile;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const floatOffsetX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const floatOffsetY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e) => {
    if (disableIntensive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex min-h-[420px] w-full max-w-[540px] items-center justify-center sm:min-h-[490px]"
      style={{ perspective: 1100 }}
    >
      {/* Subtle radial glow behind orbital system */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#8F6BFF]/22 via-[#6C4CF1]/10 to-transparent blur-2xl dark:from-[#9B83FF]/26 dark:via-[#8065F5]/14"
        aria-hidden="true"
      />

      {/* 3D-inspired SVG Orbital Rings & Connected Paths */}
      <motion.div
        style={disableIntensive ? undefined : { rotateX, rotateY }}
        className="relative flex w-full flex-col items-center justify-center"
      >
        <svg
          viewBox="0 0 520 440"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="heroOrbitStroke" x1="60" y1="60" x2="460" y2="380" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6C4CF1" stopOpacity="0.55" />
              <stop offset="0.5" stopColor="#8F6BFF" stopOpacity="0.35" />
              <stop offset="1" stopColor="#16A34A" stopOpacity="0.45" />
            </linearGradient>
            <radialGradient id="heroCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8F6BFF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#6C4CF1" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="260" cy="220" r="148" fill="url(#heroCoreGlow)" />

          {/* Outer tilted perspective ring */}
          <g className="orbit-spin-slow" style={{ transformOrigin: '260px 220px' }}>
            <ellipse
              cx="260"
              cy="220"
              rx="224"
              ry="136"
              transform="rotate(-14 260 220)"
              stroke="url(#heroOrbitStroke)"
              strokeWidth="1.6"
              strokeDasharray="7 7"
            />
            <circle cx="84" cy="145" r="6" fill="#16A34A" className="dark:fill-[#53D6B0]" />
            <circle cx="84" cy="145" r="13" fill="#16A34A" fillOpacity="0.18" className="dark:fill-[#53D6B0]/25" />
            <circle cx="436" cy="292" r="5" fill="#6C4CF1" className="dark:fill-[#9B83FF]" />
          </g>

          {/* Middle crisp lavender ring */}
          <g className="orbit-spin-reverse" style={{ transformOrigin: '260px 220px' }}>
            <ellipse
              cx="260"
              cy="220"
              rx="168"
              ry="104"
              transform="rotate(12 260 220)"
              stroke="#C7B9FC"
              className="dark:stroke-[#9B83FF]/40"
              strokeWidth="1.6"
            />
            <circle cx="404" cy="170" r="5.5" fill="#16A34A" className="dark:fill-[#53D6B0]" />
            <circle cx="404" cy="170" r="12" fill="#16A34A" fillOpacity="0.15" className="dark:fill-[#53D6B0]/25" />
            <circle cx="118" cy="272" r="4.5" fill="#8F6BFF" className="dark:fill-[#9B83FF]" />
          </g>

          {/* Inner core ring & financial connection arcs */}
          <circle cx="260" cy="220" r="68" stroke="#DDD5FE" className="dark:stroke-[#8065F5]/35" strokeWidth="1.5" />
          <path
            d="M 102 128 Q 260 44 416 146"
            stroke="#6C4CF1"
            strokeOpacity="0.22"
            className="dark:stroke-[#9B83FF]/35"
            strokeWidth="1.5"
          />
          <path
            d="M 110 318 Q 260 390 408 300"
            stroke="#16A34A"
            strokeOpacity="0.24"
            className="dark:stroke-[#53D6B0]/35"
            strokeWidth="1.5"
          />
          <circle cx="260" cy="220" r="18" fill="#6C4CF1" fillOpacity="0.14" className="dark:fill-[#9B83FF]/20" />
          <circle cx="260" cy="220" r="7" fill="#6C4CF1" className="dark:fill-[#9B83FF]" />
        </svg>

        {/* Floating Member Avatars positioned cleanly on perimeter nodes */}
        <div className="pointer-events-none absolute top-4 right-8 hidden sm:flex items-center gap-2 rounded-2xl border border-white/90 bg-white/90 px-2.5 py-1.5 shadow-[0_10px_28px_rgba(17,24,39,0.08)] backdrop-blur-md dark:border-[#303A58] dark:bg-[#1B2340]/92 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
          <Avatar name="Aarav" initials="AA" color="#0EA5E9" size="xs" />
          <Avatar name="Meera" initials="ME" color="#EC4899" size="xs" />
          <Avatar name="Kabir" initials="KA" color="#F59E0B" size="xs" />
          <span className="pr-1 text-[11px] font-bold text-[#111827] dark:text-[#F5F5FC]">4 in orbit</span>
        </div>

        {/* Structured Non-Overlapping Stack of 3 Floating Demo Cards */}
        <motion.div
          style={disableIntensive ? undefined : { x: floatOffsetX, y: floatOffsetY }}
          className="relative z-10 flex w-full max-w-[440px] flex-col gap-4 px-2 py-6"
        >
          {/* CARD 1: Shared dinner */}
          <motion.div
            animate={disableIntensive ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[88%] self-start rounded-2xl border border-white/90 bg-white/95 p-4 shadow-[0_20px_48px_rgba(17,24,39,0.1)] ring-1 ring-[#6C4CF1]/12 backdrop-blur-md dark:border-[#303A58] dark:bg-[#1B2340]/92 dark:shadow-[0_20px_48px_rgba(0,0,0,0.45)] dark:ring-[#9B83FF]/25"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-xl ring-1 ring-amber-200/70 dark:bg-amber-500/15 dark:ring-amber-400/30">
                  🍽️
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                    Shared dinner
                  </p>
                  <p className="truncate text-xs font-medium text-[#6B7280] dark:text-[#A8B0C5]">
                    Paid by You · 4 members
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="tabular-nums text-lg font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  ₹2,400
                </p>
                <p className="text-[11px] font-bold text-[#6C4CF1] dark:text-[#9B83FF]">Example bill</p>
              </div>
            </div>
          </motion.div>

          {/* CARD 2: Kabir pays Aarav */}
          <motion.div
            animate={disableIntensive ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
            className="w-[90%] self-end rounded-2xl border border-white/90 bg-white/95 p-4 shadow-[0_22px_50px_rgba(108,76,241,0.16)] ring-1 ring-[#6C4CF1]/20 backdrop-blur-md dark:border-[#303A58] dark:bg-[#202945]/95 dark:shadow-[0_22px_52px_rgba(0,0,0,0.48)] dark:ring-[#9B83FF]/30"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex shrink-0 items-center gap-1.5">
                  <Avatar name="Kabir" initials="KA" color="#F59E0B" size="sm" />
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <Avatar name="Aarav" initials="AA" color="#0EA5E9" size="sm" />
                </div>
                <div className="min-w-0 pl-0.5">
                  <p className="truncate text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                    Kabir pays Aarav
                  </p>
                  <p className="truncate text-xs font-medium text-[#6B7280] dark:text-[#A8B0C5]">
                    Settlement pending
                  </p>
                </div>
              </div>
              <span className="tabular-nums shrink-0 text-lg font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                ₹1,000
              </span>
            </div>
          </motion.div>

          {/* CARD 3: All settled! */}
          <motion.div
            animate={disableIntensive ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
            className="w-[82%] self-start rounded-2xl border border-[#16A34A]/20 bg-gradient-to-r from-[#ECFDF5]/95 to-white/95 p-4 shadow-[0_18px_40px_rgba(22,163,74,0.12)] backdrop-blur-md dark:border-[#53D6B0]/30 dark:from-[#53D6B0]/16 dark:to-[#1B2340]/95 dark:shadow-[0_18px_40px_rgba(0,0,0,0.4)]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/15 text-[#16A34A] dark:bg-[#53D6B0]/20 dark:text-[#53D6B0]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  All settled!
                </p>
                <p className="text-xs font-medium text-[#6B7280] dark:text-[#A8B0C5]">
                  Balances cleared successfully.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function HeroSection({ onTryDemo, demoLoading }) {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const lines = [
    { text: 'Split bills.', accent: false },
    { text: 'Settle fast.', accent: false },
    { text: 'Stay friends.', accent: true },
  ];

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      {/* Atmospheric subtle radial mesh */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#6C4CF1]/14 blur-3xl dark:bg-[#9B83FF]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-12 right-0 h-[440px] w-[440px] rounded-full bg-[#8F6BFF]/14 blur-3xl dark:bg-[#8065F5]/16"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE */}
          <div className="lg:col-span-6">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-xs font-extrabold tracking-[0.16em] text-[#6C4CF1] uppercase dark:text-[#9B83FF]"
            >
              Shared expenses, reimagined
            </motion.p>

            <h1
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#17182B] dark:text-[#F5F5FC] sm:text-5xl lg:text-[58px] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {lines.map((line, lineIdx) => (
                <span key={line.text} className="block">
                  {line.text.split(' ').map((word, wordIdx) => {
                    const order = lineIdx * 2 + wordIdx;
                    return (
                      <motion.span
                        key={`${word}-${order}`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.34,
                          delay: shouldReduceMotion ? 0 : order * 0.075,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`mr-3 inline-block ${
                          line.accent
                            ? 'bg-gradient-to-r from-[#6C4CF1] to-[#8F6BFF] bg-clip-text text-transparent dark:from-[#9B83FF] dark:to-[#C4B5FD]'
                            : ''
                        }`}
                      >
                        {word}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <RotatingContextWord />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B7280] dark:text-[#A8B0C5] sm:text-lg">
              From spontaneous dinners to unforgettable trips, keep every shared
              expense organised and every settlement simple.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                size="lg"
                icon={ArrowRight}
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto"
              >
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="secondary"
                icon={Play}
                loading={demoLoading}
                onClick={onTryDemo}
                className="w-full sm:w-auto"
              >
                {demoLoading ? 'Opening Demo...' : 'Try Interactive Demo'}
              </Button>
            </div>

            <p className="mt-4 text-xs font-medium text-[#6B7280] dark:text-[#858FA8]">
              OrbitSplit — Where Every Expense Finds Its Balance.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-6">
            <HeroOrbitalComposition />
          </div>
        </div>
      </div>
    </section>
  );
}
