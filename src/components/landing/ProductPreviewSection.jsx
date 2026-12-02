import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Divide,
  Hash,
  LayoutDashboard,
  Percent,
  QrCode,
  Receipt,
  Scale,
  Users,
  Wallet,
} from 'lucide-react';
import { Avatar } from '../ui';

const PREVIEW_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'group', label: 'Group Overview', icon: Users },
  { id: 'expense', label: 'Add Expense', icon: Receipt },
  { id: 'settle', label: 'Balance & Settlement', icon: ArrowLeftRight },
];

const DEMO_MEMBERS = {
  you: { id: 'you', name: 'Santosh', initials: 'SA', color: '#6C4CF1' },
  aarav: { id: 'aarav', name: 'Aarav', initials: 'AA', color: '#0EA5E9' },
  meera: { id: 'meera', name: 'Meera', initials: 'ME', color: '#EC4899' },
  kabir: { id: 'kabir', name: 'Kabir', initials: 'KA', color: '#F59E0B' },
};

const SPLIT_EXAMPLES = {
  EQUAL: {
    label: 'Equal',
    hint: '₹600 each across 4 members',
    shares: [
      { member: DEMO_MEMBERS.you, amount: '₹600', meta: 'Equal share' },
      { member: DEMO_MEMBERS.aarav, amount: '₹600', meta: 'Equal share' },
      { member: DEMO_MEMBERS.meera, amount: '₹600', meta: 'Equal share' },
      { member: DEMO_MEMBERS.kabir, amount: '₹600', meta: 'Equal share' },
    ],
  },
  EXACT: {
    label: 'Exact ₹',
    hint: 'Custom rupee amounts adding to ₹2,400',
    shares: [
      { member: DEMO_MEMBERS.you, amount: '₹800', meta: 'Exact entry' },
      { member: DEMO_MEMBERS.aarav, amount: '₹600', meta: 'Exact entry' },
      { member: DEMO_MEMBERS.meera, amount: '₹550', meta: 'Exact entry' },
      { member: DEMO_MEMBERS.kabir, amount: '₹450', meta: 'Exact entry' },
    ],
  },
  PERCENT: {
    label: 'Percent',
    hint: 'Weighted percentages summing to 100%',
    shares: [
      { member: DEMO_MEMBERS.you, amount: '₹960', meta: '40%' },
      { member: DEMO_MEMBERS.aarav, amount: '₹600', meta: '25%' },
      { member: DEMO_MEMBERS.meera, amount: '₹480', meta: '20%' },
      { member: DEMO_MEMBERS.kabir, amount: '₹360', meta: '15%' },
    ],
  },
  SHARES: {
    label: 'Shares',
    hint: 'Proportional 2 : 1 : 1 : 1 ratio',
    shares: [
      { member: DEMO_MEMBERS.you, amount: '₹960', meta: '2× shares' },
      { member: DEMO_MEMBERS.aarav, amount: '₹480', meta: '1× share' },
      { member: DEMO_MEMBERS.meera, amount: '₹480', meta: '1× share' },
      { member: DEMO_MEMBERS.kabir, amount: '₹480', meta: '1× share' },
    ],
  },
};

export default function ProductPreviewSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [previewSplitMode, setPreviewSplitMode] = useState('EQUAL');

  const activeSplitData = SPLIT_EXAMPLES[previewSplitMode];

  return (
    <section
      id="product-preview"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-extrabold tracking-[0.16em] text-[#6C4CF1] uppercase dark:text-[#9B83FF]">
          Product preview
        </p>
        <h2
          className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#17182B] dark:text-[#F5F5FC] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          See how simple shared expenses can be.
        </h2>
        <p className="mt-3 text-base text-[#6B7280] dark:text-[#A8B0C5]">
          Explore the four core views inside OrbitSplit before creating an account.
        </p>
      </div>

      {/* Interactive Tab Selector */}
      <div className="mt-10 flex justify-center">
        <div
          role="tablist"
          aria-label="Product preview views"
          className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 shadow-sm dark:border-[#303A58] dark:bg-[#1B2340]"
        >
          {PREVIEW_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors sm:text-sm ${
                  isActive
                    ? 'text-white'
                    : 'text-[#6B7280] hover:bg-slate-100/80 hover:text-[#17182B] dark:text-[#A8B0C5] dark:hover:bg-[#283250] dark:hover:text-[#F5F5FC]'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="landing-preview-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="primary-gradient absolute inset-0 rounded-xl shadow-[0_6px_16px_rgba(108,76,241,0.28)]"
                  />
                ) : null}
                <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Immersive Showcase Frame */}
      <div className="mt-7 overflow-hidden rounded-[30px] border border-slate-200/80 bg-white/95 p-5 shadow-[0_24px_64px_rgba(17,24,39,0.09)] ring-1 ring-[#6C4CF1]/10 dark:border-[#303A58] dark:bg-[#1B2340]/95 dark:shadow-[0_24px_64px_rgba(0,0,0,0.45)] dark:ring-[#9B83FF]/20 sm:p-8">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-[#303A58]">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-300 dark:bg-rose-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-300 dark:bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-300 dark:bg-emerald-400/80" />
            <span className="ml-2 text-xs font-bold text-[#6B7280] dark:text-[#A8B0C5]">
              OrbitSplit Workspace · Sample Preview
            </span>
          </div>
          <span className="text-xs font-semibold text-[#6C4CF1] dark:text-[#9B83FF]">
            {PREVIEW_TABS.find((t) => t.id === activeTab)?.label}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' ? (
            <motion.div
              key="tab-dashboard"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-[#16A34A]/20 bg-gradient-to-br from-[#ECFDF5] to-white p-5 dark:border-[#53D6B0]/30 dark:from-[#53D6B0]/14 dark:to-[#202945]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-[#16A34A] uppercase dark:text-[#53D6B0]">
                      You will receive
                    </span>
                    <ArrowDownLeft className="h-4 w-4 text-[#16A34A] dark:text-[#53D6B0]" />
                  </div>
                  <p className="tabular-nums mt-2 text-2xl font-extrabold text-[#16A34A] dark:text-[#53D6B0]">
                    ₹3,800
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                    From groups where you paid ahead
                  </p>
                </div>

                <div className="rounded-2xl border border-[#EF4444]/20 bg-gradient-to-br from-[#FEF2F2] to-white p-5 dark:border-[#FF858E]/30 dark:from-[#FF858E]/14 dark:to-[#202945]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-[#EF4444] uppercase dark:text-[#FF858E]">
                      You need to pay
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#EF4444] dark:text-[#FF858E]" />
                  </div>
                  <p className="tabular-nums mt-2 text-2xl font-extrabold text-[#EF4444] dark:text-[#FF858E]">
                    ₹3,200
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                    Across your active shared groups
                  </p>
                </div>

                <div className="rounded-2xl border border-[#6C4CF1]/20 bg-gradient-to-br from-[#F0ECFF] to-white p-5 dark:border-[#9B83FF]/30 dark:from-[#9B83FF]/16 dark:to-[#202945]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-[#6C4CF1] uppercase dark:text-[#9B83FF]">
                      Total group spending
                    </span>
                    <Wallet className="h-4 w-4 text-[#6C4CF1] dark:text-[#9B83FF]" />
                  </div>
                  <p className="tabular-nums mt-2 text-2xl font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                    ₹36,350
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                    9 shared expenses across 2 groups
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FD] p-5 dark:border-[#303A58] dark:bg-[#151B30]/75 lg:col-span-7">
                  <p className="text-xs font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                    Active Groups
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#6C4CF1]/15 bg-white p-4 dark:border-[#9B83FF]/25 dark:bg-[#202945]">
                      <div className="flex items-center justify-between">
                        <span className="text-lg dark:text-[#F5F5FC]">🌴 Goa Trip</span>
                        <span className="tabular-nums rounded-lg bg-[#FEF2F2] px-2 py-0.5 text-xs font-bold text-[#EF4444] dark:bg-[#FF858E]/15 dark:text-[#FF858E]">
                          Owes ₹3,200
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                        4 members · 7 bills · ₹30,650 spent
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#16A34A]/15 bg-white p-4 dark:border-[#53D6B0]/25 dark:bg-[#202945]">
                      <div className="flex items-center justify-between">
                        <span className="text-lg dark:text-[#F5F5FC]">🏠 Flat 402</span>
                        <span className="tabular-nums rounded-lg bg-[#ECFDF5] px-2 py-0.5 text-xs font-bold text-[#16A34A] dark:bg-[#53D6B0]/15 dark:text-[#53D6B0]">
                          Gets ₹3,800
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                        3 members · 2 bills · ₹5,700 spent
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FD] p-5 dark:border-[#303A58] dark:bg-[#151B30]/75 lg:col-span-5">
                  <p className="text-xs font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                    Needs Your Attention
                  </p>
                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-3 shadow-2xs dark:bg-[#202945]">
                      <div className="flex items-center gap-2">
                        <Avatar member={DEMO_MEMBERS.you} size="xs" />
                        <ArrowRight className="h-3.5 w-3.5 text-[#EF4444] dark:text-[#FF858E]" />
                        <Avatar member={DEMO_MEMBERS.aarav} size="xs" />
                        <span className="text-xs font-bold text-[#17182B] dark:text-[#F5F5FC]">
                          You pay Aarav
                        </span>
                      </div>
                      <span className="tabular-nums text-xs font-extrabold text-[#EF4444] dark:text-[#FF858E]">
                        ₹3,200
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-3 shadow-2xs dark:bg-[#202945]">
                      <div className="flex items-center gap-2">
                        <Avatar member={DEMO_MEMBERS.meera} size="xs" />
                        <ArrowRight className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#53D6B0]" />
                        <Avatar member={DEMO_MEMBERS.you} size="xs" />
                        <span className="text-xs font-bold text-[#17182B] dark:text-[#F5F5FC]">
                          Rohan pays you
                        </span>
                      </div>
                      <span className="tabular-nums text-xs font-extrabold text-[#16A34A] dark:text-[#53D6B0]">
                        ₹1,900
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}

          {activeTab === 'group' ? (
            <motion.div
              key="tab-group"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="space-y-3 lg:col-span-7">
                <div className="rounded-2xl border border-[#6C4CF1]/15 bg-gradient-to-r from-[#F0ECFF] to-white p-4 dark:border-[#9B83FF]/30 dark:from-[#9B83FF]/16 dark:to-[#202945]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#6C4CF1] dark:text-[#9B83FF]">
                        Goa Trip 🌴 · 4 members
                      </p>
                      <h3 className="text-lg font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                        Expense Activity
                      </h3>
                    </div>
                    <span className="tabular-nums text-sm font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                      Total: ₹30,650
                    </span>
                  </div>
                </div>

                {[
                  { emoji: '🏨', title: 'Vagator Beach Villa', by: 'Aarav paid · Equal split', total: '₹12,000', share: '₹3,000' },
                  { emoji: '🍔', title: 'Dinner at Thalassa', by: 'You paid · Equal split', total: '₹2,400', share: '₹600' },
                  { emoji: '🚕', title: 'Airport Taxi & Scooters', by: 'Kabir paid · Ratio shares', total: '₹3,000', share: '₹750' },
                ].map((bill) => (
                  <div
                    key={bill.title}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/75 bg-[#F8F9FD] px-4 py-3.5 dark:border-[#303A58] dark:bg-[#202945]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-2xs dark:bg-[#283250]">
                        {bill.emoji}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#17182B] dark:text-[#F5F5FC]">{bill.title}</p>
                        <p className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">{bill.by}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="tabular-nums text-sm font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                        {bill.total}
                      </p>
                      <p className="tabular-nums text-[11px] font-semibold text-[#6C4CF1] dark:text-[#9B83FF]">
                        Your share: {bill.share}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FD] p-5 dark:border-[#303A58] dark:bg-[#151B30]/75 lg:col-span-5">
                <h3 className="text-sm font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                  Member Balances
                </h3>
                <div className="mt-3 space-y-2.5">
                  {[
                    { m: DEMO_MEMBERS.aarav, status: 'Gets back', amount: '₹6,400', tone: 'text-[#16A34A] bg-[#ECFDF5] dark:text-[#53D6B0] dark:bg-[#53D6B0]/15' },
                    { m: DEMO_MEMBERS.you, status: 'Owes', amount: '₹3,200', tone: 'text-[#EF4444] bg-[#FEF2F2] dark:text-[#FF858E] dark:bg-[#FF858E]/15' },
                    { m: DEMO_MEMBERS.meera, status: 'Owes', amount: '₹1,800', tone: 'text-[#EF4444] bg-[#FEF2F2] dark:text-[#FF858E] dark:bg-[#FF858E]/15' },
                    { m: DEMO_MEMBERS.kabir, status: 'Owes', amount: '₹1,400', tone: 'text-[#EF4444] bg-[#FEF2F2] dark:text-[#FF858E] dark:bg-[#FF858E]/15' },
                  ].map((row) => (
                    <div
                      key={row.m.id}
                      className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 shadow-2xs dark:bg-[#202945]"
                    >
                      <div className="flex items-center gap-2.5">
                        <Avatar member={row.m} size="xs" />
                        <div>
                          <p className="text-xs font-bold text-[#17182B] dark:text-[#F5F5FC]">{row.m.name}</p>
                          <p className="text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">{row.status}</p>
                        </div>
                      </div>
                      <span className={`tabular-nums rounded-lg px-2.5 py-1 text-xs font-extrabold ${row.tone}`}>
                        {row.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}

          {activeTab === 'expense' ? (
            <motion.div
              key="tab-expense"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-6">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-[#F8F9FD] p-4 dark:border-[#303A58] dark:bg-[#202945]">
                  <div>
                    <p className="text-xs font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
                      Sample Expense · Goa Trip 🌴
                    </p>
                    <p className="text-base font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                      Shared Seafood Dinner
                    </p>
                  </div>
                  <p className="tabular-nums text-xl font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                    ₹2,400
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[#17182B] dark:text-[#F5F5FC]">
                    Try switching split mode:
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      { id: 'EQUAL', label: 'Equal', icon: Scale },
                      { id: 'EXACT', label: 'Exact ₹', icon: Hash },
                      { id: 'PERCENT', label: 'Percent', icon: Percent },
                      { id: 'SHARES', label: 'Shares', icon: Divide },
                    ].map((m) => {
                      const Icon = m.icon;
                      const selected = previewSplitMode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPreviewSplitMode(m.id)}
                          className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                            selected
                              ? 'border-[#6C4CF1] bg-[#F0ECFF] text-[#5B3BE6] dark:border-[#9B83FF] dark:bg-[#9B83FF]/20 dark:text-[#F5F5FC]'
                              : 'border-slate-200 bg-white text-[#6B7280] hover:border-slate-300 dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#414F75]'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <Icon className="h-4 w-4" />
                            {selected ? <Check className="h-3.5 w-3.5" /> : null}
                          </div>
                          <span className="mt-1.5 text-xs font-bold">{m.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#16A34A]/20 bg-[#ECFDF5] p-3.5 dark:border-[#53D6B0]/30 dark:bg-[#53D6B0]/12">
                  <div className="flex items-center justify-between text-xs font-bold text-[#16A34A] dark:text-[#53D6B0]">
                    <span>{activeSplitData.hint}</span>
                    <span>100% allocated</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-white dark:bg-[#151B30]">
                    <div className="h-full w-full rounded-full bg-[#16A34A] dark:bg-[#53D6B0]" />
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-slate-200/80 bg-[#F8F9FD] p-5 dark:border-[#303A58] dark:bg-[#151B30]/75 lg:col-span-6">
                <p className="text-xs font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                  Live per-member share breakdown ({activeSplitData.label})
                </p>
                {activeSplitData.shares.map((item) => (
                  <div
                    key={item.member.id}
                    className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-2xs dark:bg-[#202945]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Avatar member={item.member} size="xs" />
                      <div>
                        <p className="text-sm font-bold text-[#17182B] dark:text-[#F5F5FC]">
                          {item.member.name}
                        </p>
                        <p className="text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">{item.meta}</p>
                      </div>
                    </div>
                    <span className="tabular-nums text-sm font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : null}

          {activeTab === 'settle' ? (
            <motion.div
              key="tab-settle"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="space-y-3 lg:col-span-7">
                <div className="rounded-2xl border border-[#EF4444]/20 bg-gradient-to-r from-[#FEF2F2] to-white p-4 dark:border-[#FF858E]/30 dark:from-[#FF858E]/14 dark:to-[#202945]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#EF4444] dark:text-[#FF858E]">
                        Outgoing Settlement
                      </p>
                      <h3 className="text-base font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                        You pay Aarav
                      </h3>
                    </div>
                    <span className="tabular-nums text-xl font-extrabold text-[#EF4444] dark:text-[#FF858E]">
                      ₹3,200
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="primary-gradient rounded-xl px-3 py-1.5 text-xs font-bold text-white">
                      Pay via UPI
                    </span>
                    <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#17182B] dark:border-[#303A58] dark:bg-[#283250] dark:text-[#F5F5FC]">
                      Generate QR
                    </span>
                    <span className="rounded-xl bg-[#F0ECFF] px-3 py-1.5 text-xs font-bold text-[#5B3BE6] dark:bg-[#9B83FF]/20 dark:text-[#C4B5FD]">
                      Record Settlement
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#16A34A]/20 bg-gradient-to-r from-[#ECFDF5] to-white p-4 dark:border-[#53D6B0]/30 dark:from-[#53D6B0]/14 dark:to-[#202945]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#16A34A] dark:text-[#53D6B0]">
                        Incoming Settlement
                      </p>
                      <h3 className="text-base font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                        Rohan pays you
                      </h3>
                    </div>
                    <span className="tabular-nums text-xl font-extrabold text-[#16A34A] dark:text-[#53D6B0]">
                      ₹1,900
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#17182B] dark:border-[#303A58] dark:bg-[#283250] dark:text-[#F5F5FC]">
                      Remind on WhatsApp
                    </span>
                    <span className="rounded-xl bg-[#F0ECFF] px-3 py-1.5 text-xs font-bold text-[#5B3BE6] dark:bg-[#9B83FF]/20 dark:text-[#C4B5FD]">
                      Record Settlement
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#6C4CF1]/15 bg-[#F8F7FF] p-6 text-center dark:border-[#9B83FF]/25 dark:bg-[#202945] lg:col-span-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#6C4CF1] shadow-sm ring-1 ring-[#6C4CF1]/15 dark:bg-[#283250] dark:text-[#9B83FF] dark:ring-[#9B83FF]/25">
                  <QrCode className="h-7 w-7" aria-hidden="true" />
                </span>
                <h4 className="mt-3 text-sm font-extrabold text-[#17182B] dark:text-[#F5F5FC]">
                  Instant UPI QR & Link Generation
                </h4>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
                  Every settlement card generates an exact NPCI UPI payment link
                  and scannable QR code with the recipient’s UPI ID and amount
                  pre-filled.
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
