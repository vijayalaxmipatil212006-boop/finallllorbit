import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Plus,
  Wallet,
} from 'lucide-react';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import {
  formatPaymentHeadline,
  formatSplitModeLabel,
  getCategoryMeta,
} from '../utils/calculations';
import { formatINR } from '../utils/currency';
import { AmountText, Avatar, Button, Card, EmptyState } from '../components/ui';
import CreateGroupModal from '../components/modals/CreateGroupModal';
import QuickAddBillModal from '../components/modals/QuickAddBillModal';

const GROUP_THEMES = [
  {
    card: 'bg-gradient-to-br from-[#F0ECFF]/90 via-white to-[#FAF9FF] border border-[#6C4CF1]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(108,76,241,0.07)] dark:from-[#9B83FF]/16 dark:via-[#1B2340] dark:to-[#1B2340] dark:border-[#9B83FF]/30 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_28px_rgba(0,0,0,0.28)]',
    arc: '#6C4CF1',
    iconBg: 'bg-white ring-1 ring-[#6C4CF1]/15 dark:bg-[#202945] dark:ring-[#9B83FF]/25',
  },
  {
    card: 'bg-gradient-to-br from-[#ECFDF5]/90 via-white to-[#F7FEFA] border border-[#16A34A]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(22,163,74,0.07)] dark:from-[#53D6B0]/14 dark:via-[#1B2340] dark:to-[#1B2340] dark:border-[#53D6B0]/30 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_28px_rgba(0,0,0,0.28)]',
    arc: '#16A34A',
    iconBg: 'bg-white ring-1 ring-[#16A34A]/15 dark:bg-[#202945] dark:ring-[#53D6B0]/25',
  },
  {
    card: 'bg-gradient-to-br from-[#EFF6FF]/90 via-white to-[#F8FAFF] border border-[#0EA5E9]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(14,165,233,0.07)] dark:from-[#38BDF8]/14 dark:via-[#1B2340] dark:to-[#1B2340] dark:border-[#38BDF8]/30 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_28px_rgba(0,0,0,0.28)]',
    arc: '#0EA5E9',
    iconBg: 'bg-white ring-1 ring-[#0EA5E9]/15 dark:bg-[#202945] dark:ring-[#38BDF8]/25',
  },
  {
    card: 'bg-gradient-to-br from-[#FFF7ED]/90 via-white to-[#FFFCF7] border border-[#F59E0B]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(245,158,11,0.07)] dark:from-[#FBBF24]/14 dark:via-[#1B2340] dark:to-[#1B2340] dark:border-[#FBBF24]/30 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_28px_rgba(0,0,0,0.28)]',
    arc: '#F59E0B',
    iconBg: 'bg-white ring-1 ring-[#F59E0B]/15 dark:bg-[#202945] dark:ring-[#FBBF24]/25',
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const {
    state,
    currentUser,
    groupSummaries,
    overallMetrics,
    searchQuery,
    setSearchQuery,
  } = useOrbitSplit();

  const [addBillOpen, setAddBillOpen] = useState(false);
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [billToEdit, setBillToEdit] = useState(null);

  const firstName = useMemo(() => {
    const trimmed = String(currentUser.name || 'Friend').trim();
    return trimmed.split(/\s+/)[0] || 'Friend';
  }, [currentUser.name]);

  const todayFormatted = useMemo(() => {
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date());
  }, []);

  const query = searchQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!query) return groupSummaries;
    return groupSummaries.filter(
      (item) =>
        item.group.name.toLowerCase().includes(query) ||
        item.group.members.some((m) => m.name.toLowerCase().includes(query))
    );
  }, [groupSummaries, query]);

  const recentBills = useMemo(() => {
    const sorted = [...state.bills].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    const enriched = sorted.map((bill) => {
      const group = state.groups.find((g) => g.id === bill.groupId);
      const payer = group?.members.find((m) => m.id === bill.paidBy);
      const myShare = bill.shares?.[state.currentUserId] || 0;
      return { bill, group, payer, myShare };
    });

    if (!query) return enriched.slice(0, 6);
    return enriched
      .filter(
        ({ bill, group, payer }) =>
          bill.title.toLowerCase().includes(query) ||
          group?.name.toLowerCase().includes(query) ||
          payer?.name.toLowerCase().includes(query)
      )
      .slice(0, 8);
  }, [state.bills, state.groups, state.currentUserId, query]);

  const attentionItems = useMemo(() => {
    const mine = overallMetrics.allPayments.filter(
      (p) => p.fromId === state.currentUserId || p.toId === state.currentUserId
    );
    const list = mine.length > 0 ? mine : overallMetrics.allPayments;
    return list.slice(0, 3);
  }, [overallMetrics.allPayments, state.currentUserId]);

  return (
    <div className="space-y-8">
      {/* A. Welcome Hero with OrbitSplit signature orbital rings */}
      <section className="relative overflow-hidden rounded-3xl border border-[#6C4CF1]/20 bg-gradient-to-br from-[#EFEAFF] via-white to-[#F7F5FF] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_40px_rgba(108,76,241,0.1)] dark:border-[#9B83FF]/30 dark:from-[#26214D] dark:via-[#1B2340] dark:to-[#1B2340] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_46px_rgba(0,0,0,0.35)] sm:p-8">
        <div
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#8F6BFF]/14 blur-3xl dark:bg-[#9B83FF]/20"
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 420 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 -right-8 h-60 w-[400px] opacity-75 dark:opacity-55"
        >
          <g className="orbit-spin-slow" style={{ transformOrigin: '270px 110px' }}>
            <ellipse
              cx="270"
              cy="110"
              rx="145"
              ry="78"
              stroke="#C7B9FC"
              className="dark:stroke-[#9B83FF]/45"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="150" cy="66" r="5" fill="#6C4CF1" fillOpacity="0.55" className="dark:fill-[#9B83FF]" />
            <circle cx="385" cy="148" r="4.5" fill="#16A34A" fillOpacity="0.5" className="dark:fill-[#53D6B0]" />
          </g>
          <g className="orbit-spin-reverse" style={{ transformOrigin: '270px 110px' }}>
            <ellipse
              cx="270"
              cy="110"
              rx="92"
              ry="50"
              stroke="#DDD5FE"
              className="dark:stroke-[#8065F5]/40"
              strokeWidth="1.5"
            />
            <circle cx="352" cy="86" r="5" fill="#8F6BFF" fillOpacity="0.65" className="dark:fill-[#9B83FF]" />
          </g>
          <circle cx="270" cy="110" r="14" fill="#6C4CF1" fillOpacity="0.12" className="dark:fill-[#9B83FF]/20" />
          <circle cx="270" cy="110" r="5" fill="#6C4CF1" fillOpacity="0.5" className="dark:fill-[#9B83FF]" />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#6C4CF1] dark:text-[#9B83FF]">
              {todayFormatted}
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC] sm:text-3xl">
              Good morning, {firstName} 👋
            </h1>
            <p className="mt-1.5 text-sm text-[#6B7280] dark:text-[#A8B0C5] sm:text-base">
              Your shared expenses, balances, and instant UPI settle-ups in one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="md"
              icon={Plus}
              onClick={() => setCreateGroupOpen(true)}
            >
              New Group
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={Plus}
              onClick={() => {
                setBillToEdit(null);
                setAddBillOpen(true);
              }}
            >
              Quick Add Bill
            </Button>
          </div>
        </div>
      </section>

      {/* B. Financial Overview — Your Money at a Glance */}
      <section aria-labelledby="money-at-a-glance-heading">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="money-at-a-glance-heading"
            className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]"
          >
            Your Money at a Glance
          </h2>
          <span className="text-xs font-medium text-[#6B7280] dark:text-[#858FA8]">
            Calculated per group without cross-group netting
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card variant="mint" hoverLift staggerIndex={0} className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-[#16A34A]/10 blur-xl dark:bg-[#53D6B0]/15"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#16A34A] uppercase dark:text-[#53D6B0]">
                  You will receive
                </p>
                <div className="mt-2">
                  <AmountText
                    paise={overallMetrics.youGet}
                    tone="positive"
                    className="text-3xl font-extrabold"
                  />
                </div>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#16A34A]/15 bg-white text-[#16A34A] shadow-xs dark:border-[#53D6B0]/25 dark:bg-[#202945] dark:text-[#53D6B0]">
                <ArrowDownLeft className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p className="relative z-10 mt-3.5 text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
              Total owed back to you from groups where you paid ahead.
            </p>
          </Card>

          <Card variant="coral" hoverLift staggerIndex={1} className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-[#EF4444]/10 blur-xl dark:bg-[#FF858E]/15"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#EF4444] uppercase dark:text-[#FF858E]">
                  You need to pay
                </p>
                <div className="mt-2">
                  <AmountText
                    paise={overallMetrics.youOwe}
                    tone="negative"
                    className="text-3xl font-extrabold"
                  />
                </div>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#EF4444]/15 bg-white text-[#EF4444] shadow-xs dark:border-[#FF858E]/25 dark:bg-[#202945] dark:text-[#FF858E]">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p className="relative z-10 mt-3.5 text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
              Outstanding share you owe across your active groups.
            </p>
          </Card>

          <Card variant="violet" hoverLift staggerIndex={2} className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-[#6C4CF1]/12 blur-xl dark:bg-[#9B83FF]/18"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#6C4CF1] uppercase dark:text-[#9B83FF]">
                  Total group spending
                </p>
                <div className="mt-2">
                  <AmountText
                    paise={overallMetrics.totalSpend}
                    tone="neutral"
                    className="text-3xl font-extrabold text-[#111827] dark:text-[#F5F5FC]"
                  />
                </div>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#6C4CF1]/15 bg-white text-[#6C4CF1] shadow-xs dark:border-[#9B83FF]/25 dark:bg-[#202945] dark:text-[#9B83FF]">
                <Wallet className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p className="relative z-10 mt-3.5 text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
              {state.bills.length} shared expenses across {state.groups.length}{' '}
              {state.groups.length === 1 ? 'group' : 'groups'}.
            </p>
          </Card>
        </div>
      </section>

      {/* C. Your Groups + D. Needs Your Attention */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
              Your Groups
            </h2>
            <button
              type="button"
              onClick={() => navigate('/app/groups')}
              className="text-xs font-bold text-[#6C4CF1] hover:underline dark:text-[#9B83FF]"
            >
              View all groups
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filteredGroups.map(({ group, bills, balances, myNet }, idx) => {
              const theme = GROUP_THEMES[idx % GROUP_THEMES.length];
              return (
                <Card
                  key={group.id}
                  staggerIndex={idx}
                  onClick={() => navigate(`/app/groups/${group.id}`)}
                  className={`relative overflow-hidden ${theme.card}`}
                >
                  <svg
                    viewBox="0 0 120 80"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 -right-2 h-20 w-28 opacity-45"
                  >
                    <circle
                      cx="96"
                      cy="16"
                      r="46"
                      stroke={theme.arc}
                      strokeOpacity="0.26"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                  </svg>

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-sm ${theme.iconBg}`}
                      >
                        {group.emoji}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[#111827] dark:text-[#F5F5FC]">
                          {group.name}
                        </h3>
                        <p className="text-xs font-medium text-[#6B7280] dark:text-[#A8B0C5]">
                          {group.members.length} members · {bills.length}{' '}
                          {bills.length === 1 ? 'bill' : 'bills'}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 -space-x-2">
                      {group.members.slice(0, 4).map((m) => (
                        <Avatar
                          key={m.id}
                          member={m}
                          size="xs"
                          className="ring-2 ring-white dark:ring-[#1B2340]"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-5 flex items-end justify-between border-t border-slate-200/70 pt-3.5 dark:border-[#303A58]">
                    <div>
                      <p className="text-[11px] font-medium text-[#6B7280] dark:text-[#858FA8]">
                        Total expenditure
                      </p>
                      <p className="tabular-nums text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                        {formatINR(balances.totalGroupSpend)}
                      </p>
                    </div>

                    <span
                      className={`tabular-nums inline-flex items-center rounded-xl px-2.5 py-1 text-xs font-bold ${
                        myNet > 0
                          ? 'bg-[#16A34A]/12 text-[#16A34A] dark:bg-[#53D6B0]/15 dark:text-[#53D6B0]'
                          : myNet < 0
                          ? 'bg-[#EF4444]/12 text-[#EF4444] dark:bg-[#FF858E]/15 dark:text-[#FF858E]'
                          : 'bg-slate-100 text-[#6B7280] dark:bg-[#283250] dark:text-[#A8B0C5]'
                      }`}
                    >
                      {myNet > 0
                        ? `Gets back ${formatINR(myNet)}`
                        : myNet < 0
                        ? `Owes ${formatINR(Math.abs(myNet))}`
                        : 'Settled'}
                    </span>
                  </div>
                </Card>
              );
            })}

            <button
              type="button"
              onClick={() => setCreateGroupOpen(true)}
              className="flex min-h-[164px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300/90 bg-white/65 p-5 text-center transition-all hover:border-[#6C4CF1] hover:bg-white hover:shadow-[0_12px_30px_rgba(108,76,241,0.1)] dark:border-[#303A58] dark:bg-[#1B2340]/60 dark:hover:border-[#9B83FF] dark:hover:bg-[#202945] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
                <Plus className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">New Group</span>
              <span className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                Start a trip, flat, or dinner split
              </span>
            </button>
          </div>
        </section>

        <section className="space-y-4 lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
              Needs Your Attention
            </h2>
            {attentionItems.length > 0 ? (
              <button
                type="button"
                onClick={() => navigate('/app/settle')}
                className="text-xs font-bold text-[#6C4CF1] hover:underline dark:text-[#9B83FF]"
              >
                Settle all
              </button>
            ) : null}
          </div>

          {attentionItems.length === 0 ? (
            <Card variant="mint" className="py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A]/12 text-[#16A34A] dark:bg-[#53D6B0]/15 dark:text-[#53D6B0]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                All caught up!
              </h3>
              <p className="mt-1 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                No pending settlements across your groups.
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {attentionItems.map((payment, idx) => {
                const isYouPaying = payment.fromId === state.currentUserId;
                const isYouReceiving = payment.toId === state.currentUserId;

                return (
                  <Card
                    key={`${payment.groupId}-${payment.fromId}-${payment.toId}-${idx}`}
                    staggerIndex={idx}
                    hoverLift
                    variant="elevated"
                    className="group"
                  >
                    {/* Visually connected Debtor -> Recipient -> Amount layout */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <Avatar member={payment.fromMember} size="sm" />
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6C4CF1] transition-transform group-hover:translate-x-0.5 dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <Avatar member={payment.toMember} size="sm" />
                      </div>
                      <AmountText
                        paise={payment.amount}
                        tone={
                          isYouPaying
                            ? 'negative'
                            : isYouReceiving
                            ? 'positive'
                            : 'neutral'
                        }
                        className="shrink-0 text-base font-extrabold"
                      />
                    </div>

                    <div className="mt-3">
                      <p className="truncate text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                        {formatPaymentHeadline({
                          fromId: payment.fromId,
                          toId: payment.toId,
                          fromName: payment.fromMember?.name || 'Friend',
                          toName: payment.toMember?.name || 'Friend',
                          currentUserId: state.currentUserId,
                        })}
                      </p>
                      <p className="truncate text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                        {payment.groupEmoji} {payment.groupName}
                      </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-[#303A58]">
                      <span className="text-[11px] font-medium text-[#6B7280] dark:text-[#858FA8]">
                        {isYouPaying
                          ? 'Ready for UPI transfer'
                          : isYouReceiving
                          ? 'Awaiting friend transfer'
                          : 'Group transfer'}
                      </span>
                      <Button
                        size="sm"
                        variant={isYouPaying ? 'primary' : 'subtle'}
                        icon={ArrowRight}
                        onClick={() => navigate('/app/settle')}
                      >
                        {isYouPaying ? 'Pay now' : 'Settle up'}
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* E. Recent Bills */}
      <section>
        <div className="mb-3.5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
              Recent Bills
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">
              Click any expense to edit its split or view full group activity
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/app/bills')}
            className="text-xs font-bold text-[#6C4CF1] hover:underline dark:text-[#9B83FF]"
          >
            View all bills
          </button>
        </div>

        {recentBills.length === 0 ? (
          <EmptyState
            title={query ? 'No matching bills' : 'No bills added yet'}
            description={
              query
                ? 'Try a different description, group name, or member.'
                : 'Add your first shared expense to start tracking balances.'
            }
            actionLabel={query ? 'Clear search' : 'Quick Add Bill'}
            onAction={() => {
              if (query) {
                setSearchQuery('');
              } else {
                setBillToEdit(null);
                setAddBillOpen(true);
              }
            }}
          />
        ) : (
          <Card variant="elevated" noPadding staggerIndex={3}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-bold tracking-wide text-[#6B7280] dark:border-[#303A58] dark:bg-[#202945]/90 dark:text-[#858FA8]">
                    <th className="py-3.5 pr-3 pl-5">EXPENSE</th>
                    <th className="px-3 py-3.5">GROUP</th>
                    <th className="px-3 py-3.5">PAID BY</th>
                    <th className="px-3 py-3.5 text-right">TOTAL</th>
                    <th className="px-3 py-3.5 text-right">YOUR SHARE</th>
                    <th className="py-3.5 pr-5 pl-3 text-right">DATE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm dark:divide-[#303A58]">
                  {recentBills.map(({ bill, group, payer, myShare }) => {
                    const cat = getCategoryMeta(bill.category);
                    const dateLabel = new Intl.DateTimeFormat('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    }).format(new Date(bill.date));

                    return (
                      <tr
                        key={bill.id}
                        onClick={() => {
                          setBillToEdit(bill);
                          setAddBillOpen(true);
                        }}
                        className="cursor-pointer transition-colors hover:bg-[#F0ECFF]/35 dark:hover:bg-[#283250]/60"
                      >
                        <td className="py-3.5 pr-3 pl-5">
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base ring-1 ${cat.tintBg} ${cat.tintBorder}`}
                              aria-hidden="true"
                            >
                              {cat.emoji}
                            </span>
                            <div>
                              <p className="font-bold text-[#111827] dark:text-[#F5F5FC]">
                                {bill.title}
                              </p>
                              <p className="text-[11px] text-[#6B7280] dark:text-[#858FA8]">
                                {cat.label} · {formatSplitModeLabel(bill.splitMode)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-xs font-semibold text-[#6B7280] whitespace-nowrap dark:text-[#A8B0C5]">
                          {group?.emoji} {group?.name}
                        </td>
                        <td className="px-3 py-3.5 text-xs font-semibold text-[#111827] whitespace-nowrap dark:text-[#F5F5FC]">
                          {payer?.id === state.currentUserId
                            ? `${payer?.name} (You)`
                            : payer?.name || 'Friend'}
                        </td>
                        <td className="tabular-nums px-3 py-3.5 text-right font-extrabold text-[#111827] whitespace-nowrap dark:text-[#F5F5FC]">
                          {formatINR(bill.amount)}
                        </td>
                        <td className="tabular-nums px-3 py-3.5 text-right text-xs font-bold text-[#6C4CF1] whitespace-nowrap dark:text-[#9B83FF]">
                          {myShare > 0 ? formatINR(myShare) : '—'}
                        </td>
                        <td className="py-3.5 pr-5 pl-3 text-right text-xs font-medium text-[#6B7280] whitespace-nowrap dark:text-[#858FA8]">
                          {dateLabel}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </section>

      <QuickAddBillModal
        open={addBillOpen}
        onClose={() => {
          setAddBillOpen(false);
          setBillToEdit(null);
        }}
        billToEdit={billToEdit}
      />
      <CreateGroupModal
        open={createGroupOpen}
        onClose={() => setCreateGroupOpen(false)}
      />
    </div>
  );
}
