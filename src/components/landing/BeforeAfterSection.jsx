import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { Avatar, Button } from '../ui';

const EXAMPLE_MEMBERS = {
  aarav: { id: 'aarav', name: 'Aarav', initials: 'AA', color: '#0EA5E9' },
  meera: { id: 'meera', name: 'Meera', initials: 'ME', color: '#EC4899' },
  kabir: { id: 'kabir', name: 'Kabir', initials: 'KA', color: '#F59E0B' },
  rohan: { id: 'rohan', name: 'Rohan', initials: 'RO', color: '#10B981' },
};

// Illustrative example: 8 overlapping pairwise obligations across a 4-person weekend trip
const BEFORE_DEBTS = [
  { from: 'meera', to: 'aarav', amount: '₹1,600' },
  { from: 'kabir', to: 'aarav', amount: '₹2,100' },
  { from: 'rohan', to: 'aarav', amount: '₹900' },
  { from: 'aarav', to: 'meera', amount: '₹500' },
  { from: 'kabir', to: 'meera', amount: '₹400' },
  { from: 'aarav', to: 'kabir', amount: '₹500' },
  { from: 'rohan', to: 'kabir', amount: '₹200' },
  { from: 'meera', to: 'rohan', amount: '₹500' },
];

// Simplified suggested transfers matching exact net balances (Aarav +3,600 | Meera -1,200 | Kabir -1,800 | Rohan -600)
const AFTER_TRANSFERS = [
  { from: 'kabir', to: 'aarav', amount: '₹1,800' },
  { from: 'meera', to: 'aarav', amount: '₹1,200' },
  { from: 'rohan', to: 'aarav', amount: '₹600' },
];

const NODE_POSITIONS = {
  aarav: { x: 220, y: 52 },
  meera: { x: 74, y: 174 },
  kabir: { x: 366, y: 174 },
  rohan: { x: 220, y: 278 },
};

export default function BeforeAfterSection() {
  const shouldReduceMotion = useReducedMotion();
  const [simplified, setSimplified] = useState(true);

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="overflow-hidden rounded-[32px] border border-[#6C4CF1]/20 bg-gradient-to-br from-[#F0ECFF]/85 via-white to-[#F7F9FF] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_54px_rgba(108,76,241,0.1)] dark:border-[#9B83FF]/30 dark:from-[#26214D] dark:via-[#1B2340] dark:to-[#1B2340] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_22px_60px_rgba(0,0,0,0.4)] sm:p-10 lg:p-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#6C4CF1] uppercase dark:text-[#9B83FF]">
              The OrbitSplit difference · Illustrative example
            </p>
            <h2
              className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#17182B] dark:text-[#F5F5FC] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Too many debts? One clear way forward.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B7280] dark:text-[#A8B0C5] sm:text-base">
              When everyone pays for different parts of a trip, friends end up
              owing each other in circles. OrbitSplit combines overlapping
              balances into clearer suggested transfers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-xs dark:border-[#303A58] dark:bg-[#202945]">
              <p className="tabular-nums text-sm font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                <span className="text-[#EF4444] dark:text-[#FF858E]">8 original obligations</span>
                <span className="mx-2 text-[#6B7280] dark:text-[#858FA8]">→</span>
                <span className="text-[#16A34A] dark:text-[#53D6B0]">3 simplified payments</span>
              </p>
            </div>

            <Button
              variant={simplified ? 'secondary' : 'primary'}
              icon={simplified ? RotateCcw : Sparkles}
              onClick={() => setSimplified((v) => !v)}
            >
              {simplified ? 'View Before (8 debts)' : 'Simplify Transfers'}
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Connected Member Graph SVG */}
          <div className="relative rounded-3xl border border-slate-200/75 bg-white/95 p-5 shadow-xs dark:border-[#303A58] dark:bg-[#151B30]/95 lg:col-span-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-[#17182B] dark:text-[#F5F5FC]">
                {simplified
                  ? 'After OrbitSplit — Simplified payment paths'
                  : 'Before OrbitSplit — Tangled pairwise obligations'}
              </span>
              <span
                className={`tabular-nums rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  simplified
                    ? 'bg-[#ECFDF5] text-[#16A34A] dark:bg-[#53D6B0]/15 dark:text-[#53D6B0]'
                    : 'bg-[#FEF2F2] text-[#EF4444] dark:bg-[#FF858E]/15 dark:text-[#FF858E]'
                }`}
              >
                {simplified ? '3 transfers' : '8 transfers'}
              </span>
            </div>

            <svg
              viewBox="0 0 440 326"
              className="mx-auto h-auto w-full max-w-[440px]"
              role="img"
              aria-label={
                simplified
                  ? 'Simplified graph showing 3 clear payments to Aarav'
                  : 'Complex graph showing 8 overlapping debts among 4 friends'
              }
            >
              <defs>
                <marker
                  id="arrowViolet"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 Z" fill="#8065F5" />
                </marker>
                <marker
                  id="arrowCoral"
                  markerWidth="7"
                  markerHeight="7"
                  refX="5"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#FF858E" fillOpacity="0.8" />
                </marker>
              </defs>

              {/* Soft orbital guide circle */}
              <circle
                cx="220"
                cy="168"
                r="116"
                stroke="#EDE9FE"
                className="dark:stroke-[#303A58]"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />

              {/* Connection Lines */}
              <AnimatePresence mode="wait">
                {simplified ? (
                  <g key="after-lines">
                    {AFTER_TRANSFERS.map((edge, idx) => {
                      const p1 = NODE_POSITIONS[edge.from];
                      const p2 = NODE_POSITIONS[edge.to];
                      const dx = p2.x - p1.x;
                      const dy = p2.y - p1.y;
                      const len = Math.hypot(dx, dy) || 1;
                      const sx = p1.x + (dx / len) * 28;
                      const sy = p1.y + (dy / len) * 28;
                      const ex = p2.x - (dx / len) * 30;
                      const ey = p2.y - (dy / len) * 30;

                      return (
                        <motion.line
                          key={`${edge.from}-${edge.to}`}
                          x1={sx}
                          y1={sy}
                          x2={ex}
                          y2={ey}
                          stroke="#8065F5"
                          strokeWidth="3"
                          strokeLinecap="round"
                          markerEnd="url(#arrowViolet)"
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { pathLength: 0, opacity: 0 }
                          }
                          animate={{ pathLength: 1, opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.45, delay: idx * 0.08 }}
                        />
                      );
                    })}
                  </g>
                ) : (
                  <g key="before-lines">
                    {BEFORE_DEBTS.map((edge, idx) => {
                      const p1 = NODE_POSITIONS[edge.from];
                      const p2 = NODE_POSITIONS[edge.to];
                      const curveOffset = idx % 2 === 0 ? 22 : -22;
                      const mx = (p1.x + p2.x) / 2 + curveOffset;
                      const my = (p1.y + p2.y) / 2 - curveOffset * 0.5;
                      return (
                        <motion.path
                          key={`${edge.from}-${edge.to}-${idx}`}
                          d={`M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`}
                          stroke="#EF4444"
                          strokeOpacity="0.55"
                          className="dark:stroke-[#FF858E]"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                          fill="none"
                          markerEnd="url(#arrowCoral)"
                          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25, delay: idx * 0.03 }}
                        />
                      );
                    })}
                  </g>
                )}
              </AnimatePresence>

              {/* Member Nodes */}
              {Object.values(EXAMPLE_MEMBERS).map((m) => {
                const pos = NODE_POSITIONS[m.id];
                return (
                  <g key={m.id}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="25"
                      fill="white"
                      className={
                        m.id === 'aarav' && simplified
                          ? 'dark:fill-[#1B2340] dark:stroke-[#53D6B0]'
                          : 'dark:fill-[#1B2340] dark:stroke-[#303A58]'
                      }
                      stroke={m.id === 'aarav' && simplified ? '#16A34A' : '#E2E8F0'}
                      strokeWidth="2.5"
                    />
                    <circle cx={pos.x} cy={pos.y} r="20" fill={m.color} />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill="white"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {m.initials}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + 40}
                      textAnchor="middle"
                      fill="#17182B"
                      className="dark:fill-[#F5F5FC]"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {m.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: Animated Transfer List Comparison */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 dark:border-[#303A58] dark:bg-[#202945]">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    simplified ? 'bg-[#16A34A] dark:bg-[#53D6B0]' : 'bg-[#EF4444] dark:bg-[#FF858E]'
                  }`}
                />
                <span className="text-sm font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                  {simplified ? 'Suggested transfers (Example)' : 'Original obligations (Example)'}
                </span>
              </div>
              <span className="text-xs font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
                Goa Weekend sample
              </span>
            </div>

            <AnimatePresence mode="wait">
              {simplified ? (
                <motion.div
                  key="after-list"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-3"
                >
                  {AFTER_TRANSFERS.map((t) => {
                    const fromM = EXAMPLE_MEMBERS[t.from];
                    const toM = EXAMPLE_MEMBERS[t.to];
                    return (
                      <div
                        key={`${t.from}-${t.to}`}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#16A34A]/20 bg-white p-4 shadow-xs dark:border-[#53D6B0]/30 dark:bg-[#202945]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Avatar member={fromM} size="sm" />
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <Avatar member={toM} size="sm" />
                          <span className="pl-1 text-sm font-bold text-[#17182B] dark:text-[#F5F5FC]">
                            {fromM.name} pays {toM.name}
                          </span>
                        </div>
                        <span className="tabular-nums text-base font-extrabold text-[#16A34A] dark:text-[#53D6B0]">
                          {t.amount}
                        </span>
                      </div>
                    );
                  })}

                  <p className="rounded-2xl border border-[#6C4CF1]/15 bg-[#F0ECFF]/70 px-4 py-3 text-xs leading-relaxed text-[#5B3BE6] dark:border-[#9B83FF]/30 dark:bg-[#9B83FF]/15 dark:text-[#C4B5FD]">
                    Five redundant back-and-forth transfers were eliminated while
                    keeping every friend’s net balance identical.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="before-list"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                >
                  {BEFORE_DEBTS.map((t, idx) => {
                    const fromM = EXAMPLE_MEMBERS[t.from];
                    const toM = EXAMPLE_MEMBERS[t.to];
                    return (
                      <div
                        key={`${t.from}-${t.to}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#EF4444]/18 bg-white px-3.5 py-2.5 shadow-2xs dark:border-[#FF858E]/30 dark:bg-[#202945]"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <Avatar member={fromM} size="xs" />
                          <ArrowRight className="h-3 w-3 shrink-0 text-[#EF4444] dark:text-[#FF858E]" />
                          <Avatar member={toM} size="xs" />
                          <span className="truncate text-xs font-bold text-[#17182B] dark:text-[#F5F5FC]">
                            {fromM.name} → {toM.name}
                          </span>
                        </div>
                        <span className="tabular-nums shrink-0 text-xs font-extrabold text-[#EF4444] dark:text-[#FF858E]">
                          {t.amount}
                        </span>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
