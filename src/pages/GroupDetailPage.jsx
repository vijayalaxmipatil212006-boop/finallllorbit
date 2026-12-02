import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Pencil,
  Plus,
  Scale,
  Trash2,
  Users,
} from 'lucide-react';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import {
  formatPaymentHeadline,
  formatSplitModeLabel,
  getCategoryMeta,
} from '../utils/calculations';
import { formatINR } from '../utils/currency';
import {
  AmountText,
  Avatar,
  Button,
  Card,
  EmptyState,
} from '../components/ui';
import QuickAddBillModal from '../components/modals/QuickAddBillModal';
import ManageMembersModal from '../components/modals/ManageMembersModal';

export default function GroupDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const balancesRef = useRef(null);
  const { state, groupSummaries, deleteBill } = useOrbitSplit();

  const [addBillOpen, setAddBillOpen] = useState(false);
  const [billToEdit, setBillToEdit] = useState(null);
  const [manageMembersOpen, setManageMembersOpen] = useState(false);

  const summary = groupSummaries.find((s) => s.group.id === id);

  if (!summary) {
    return (
      <EmptyState
        title="Group not found"
        description="This group may have been removed or the link is outdated."
        actionLabel="Back to groups"
        onAction={() => navigate('/app/groups')}
      />
    );
  }

  const { group, bills, balances, simplification, myNet } = summary;
  const sortedBills = [...bills].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const scrollToBalances = () => {
    balancesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-7 pb-16">
      {/* Group Identity Header with connected orbital nodes */}
      <section className="relative overflow-hidden rounded-3xl border border-[#6C4CF1]/20 bg-gradient-to-br from-[#EFEAFF] via-white to-[#F7F5FF] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_40px_rgba(108,76,241,0.1)] dark:border-[#9B83FF]/30 dark:from-[#26214D] dark:via-[#1B2340] dark:to-[#1B2340] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_46px_rgba(0,0,0,0.35)] sm:p-8">
        <svg
          viewBox="0 0 360 180"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-6 h-48 w-72 opacity-70 dark:opacity-55"
        >
          <g className="orbit-spin-slow" style={{ transformOrigin: '230px 120px' }}>
            <circle
              cx="230"
              cy="120"
              r="96"
              stroke="#C7B9FC"
              className="dark:stroke-[#9B83FF]/45"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="144" cy="78" r="4.5" fill="#6C4CF1" fillOpacity="0.45" className="dark:fill-[#9B83FF]" />
          </g>
          <circle cx="230" cy="120" r="60" stroke="#DDD5FE" className="dark:stroke-[#8065F5]/40" strokeWidth="1.5" />
          <circle cx="272" cy="76" r="4" fill="#8F6BFF" fillOpacity="0.5" className="dark:fill-[#9B83FF]" />
        </svg>

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/app/groups')}
                aria-label="Back to groups"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#111827] shadow-xs transition-colors hover:bg-[#FAF9FF] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#F5F5FC] dark:hover:bg-[#283250]"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#6C4CF1]/15 bg-white text-3xl shadow-sm dark:border-[#9B83FF]/25 dark:bg-[#202945]">
                {group.emoji}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-wide text-[#6C4CF1] dark:text-[#9B83FF]">
                  {group.type || 'Shared Group'} · {group.members.length} members
                </p>
                <h1 className="truncate text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC] sm:text-3xl">
                  {group.name}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex -space-x-2">
                {group.members.map((m) => (
                  <Avatar
                    key={m.id}
                    member={m}
                    size="sm"
                    className="ring-2 ring-white dark:ring-[#1B2340]"
                  />
                ))}
              </div>

              <div className="hidden h-7 w-px bg-slate-200 dark:bg-[#303A58] sm:block" />

              <div>
                <p className="text-[11px] font-semibold text-[#6B7280] dark:text-[#858FA8]">
                  Total expenditure
                </p>
                <p className="tabular-nums text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  {formatINR(balances.totalGroupSpend)}
                </p>
              </div>

              <div className="hidden h-7 w-px bg-slate-200 dark:bg-[#303A58] sm:block" />

              <div>
                <p className="text-[11px] font-semibold text-[#6B7280] dark:text-[#858FA8]">
                  Your current status
                </p>
                <p
                  className={`tabular-nums text-base font-extrabold ${
                    myNet > 0
                      ? 'text-[#16A34A] dark:text-[#53D6B0]'
                      : myNet < 0
                      ? 'text-[#EF4444] dark:text-[#FF858E]'
                      : 'text-[#111827] dark:text-[#F5F5FC]'
                  }`}
                >
                  {myNet > 0
                    ? `Gets back ${formatINR(myNet)}`
                    : myNet < 0
                    ? `Owes ${formatINR(Math.abs(myNet))}`
                    : 'All settled'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            <Button
              variant="primary"
              icon={Plus}
              onClick={() => {
                setBillToEdit(null);
                setAddBillOpen(true);
              }}
            >
              Add Bill
            </Button>
            <Button
              variant="secondary"
              icon={Scale}
              onClick={scrollToBalances}
            >
              View Balances
            </Button>
            <Button
              variant="secondary"
              icon={ArrowLeftRight}
              onClick={() => navigate('/app/settle')}
            >
              Settle Up
            </Button>
            <Button
              variant="subtle"
              icon={Users}
              onClick={() => setManageMembersOpen(true)}
            >
              Manage Members
            </Button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Group Expense Activity Timeline */}
        <section className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
              Expense Activity ({sortedBills.length})
            </h2>
            <span className="text-xs font-medium text-[#6B7280] dark:text-[#858FA8]">
              Newest first
            </span>
          </div>

          {sortedBills.length === 0 ? (
            <EmptyState
              title="No expenses logged yet"
              description="Add the first shared expense in this group to start tracking balances."
              actionLabel="Add first bill"
              onAction={() => {
                setBillToEdit(null);
                setAddBillOpen(true);
              }}
            />
          ) : (
            <div className="relative space-y-3.5 pl-6 before:absolute before:top-5 before:bottom-5 before:left-2.5 before:w-0.5 before:bg-gradient-to-b before:from-[#6C4CF1]/50 before:via-[#C7B9FC] before:to-slate-200 dark:before:from-[#9B83FF]/60 dark:before:via-[#8065F5]/40 dark:before:to-[#303A58]">
              {sortedBills.map((bill, idx) => {
                const cat = getCategoryMeta(bill.category);
                const payer = group.members.find((m) => m.id === bill.paidBy);
                const myShare = bill.shares?.[state.currentUserId] || 0;
                const dateLabel = new Intl.DateTimeFormat('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                }).format(new Date(bill.date));

                return (
                  <div key={bill.id} className="relative">
                    <span className="absolute top-6 -left-[20px] h-3.5 w-3.5 rounded-full border-2 border-white bg-[#6C4CF1] shadow-[0_0_0_3px_rgba(108,76,241,0.16)] dark:border-[#101426] dark:bg-[#9B83FF] dark:shadow-[0_0_0_3px_rgba(155,131,255,0.22)]" />

                    <Card staggerIndex={idx} hoverLift variant="elevated">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="flex min-w-0 items-start gap-3.5">
                          <span
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ring-1 ${cat.tintBg} ${cat.tintBorder}`}
                          >
                            {cat.emoji}
                          </span>
                          <div className="min-w-0">
                            <h3 className="truncate text-base font-bold text-[#111827] dark:text-[#F5F5FC]">
                              {bill.title}
                            </h3>
                            <p className="mt-0.5 text-xs font-medium text-[#6B7280] dark:text-[#A8B0C5]">
                              {payer?.id === state.currentUserId
                                ? 'You paid'
                                : `${payer?.name || 'Someone'} paid`}{' '}
                              · {formatSplitModeLabel(bill.splitMode)} · {dateLabel}
                            </p>
                            {bill.note ? (
                              <p className="mt-1 text-xs text-[#6B7280] dark:text-[#858FA8]">
                                {bill.note}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 dark:border-[#303A58] sm:border-t-0 sm:pt-0">
                          <div className="sm:text-right">
                            <AmountText
                              paise={bill.amount}
                              tone="neutral"
                              className="text-lg font-extrabold"
                            />
                            <p className="tabular-nums text-xs font-semibold text-[#6C4CF1] dark:text-[#9B83FF]">
                              Your share: {myShare > 0 ? formatINR(myShare) : '₹0'}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setBillToEdit(bill);
                                setAddBillOpen(true);
                              }}
                              aria-label={`Edit ${bill.title}`}
                              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/70 bg-[#F8F9FD] text-[#6B7280] transition-colors hover:border-[#6C4CF1]/25 hover:bg-[#F0ECFF] hover:text-[#6C4CF1] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#9B83FF]/35 dark:hover:bg-[#9B83FF]/18 dark:hover:text-[#9B83FF]"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteBill(bill.id)}
                              aria-label={`Delete ${bill.title}`}
                              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/70 bg-[#F8F9FD] text-[#6B7280] transition-colors hover:border-[#EF4444]/25 hover:bg-[#EF4444]/10 hover:text-[#EF4444] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#FF858E]/35 dark:hover:bg-[#FF858E]/15 dark:hover:text-[#FF858E]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Right Column: Member Balances & Suggested Transfers */}
        <div className="space-y-6 lg:col-span-4">
          <section ref={balancesRef}>
            <Card variant="elevated" staggerIndex={1}>
              <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                Member Balances
              </h2>
              <p className="mt-0.5 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                Clear summary of who gets back or owes in this group
              </p>

              <div className="mt-4 space-y-2.5">
                {group.members.map((member) => {
                  const net = balances.balancesByMember[member.id]?.net || 0;
                  const statusText =
                    net > 0 ? 'Gets back' : net < 0 ? 'Owes' : 'Settled';

                  return (
                    <div
                      key={member.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${
                        net > 0
                          ? 'border-[#16A34A]/15 bg-[#ECFDF5]/60 dark:border-[#53D6B0]/25 dark:bg-[#53D6B0]/12'
                          : net < 0
                          ? 'border-[#EF4444]/15 bg-[#FEF2F2]/60 dark:border-[#FF858E]/25 dark:bg-[#FF858E]/12'
                          : 'border-slate-200/70 bg-[#F8F9FD] dark:border-[#303A58] dark:bg-[#202945]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Avatar member={member} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                            {member.id === state.currentUserId
                              ? `${member.name} (You)`
                              : member.name}
                          </p>
                          <p
                            className={`text-[11px] font-semibold ${
                              net > 0
                                ? 'text-[#16A34A] dark:text-[#53D6B0]'
                                : net < 0
                                ? 'text-[#EF4444] dark:text-[#FF858E]'
                                : 'text-[#6B7280] dark:text-[#858FA8]'
                            }`}
                          >
                            {statusText}
                          </p>
                        </div>
                      </div>

                      <AmountText
                        paise={net}
                        tone="auto"
                        absolute
                        className="text-sm font-extrabold"
                      />
                    </div>
                  );
                })}
              </div>
            </Card>
          </section>

          <Card variant="elevated" staggerIndex={2}>
            <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
              Suggested Transfers
            </h2>
            <p className="mt-0.5 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
              Simplified payments for {group.name}
            </p>

            {simplification.payments.length === 0 ? (
              <div className="mt-4 rounded-xl border border-[#16A34A]/20 bg-[#ECFDF5] px-4 py-4 text-center dark:border-[#53D6B0]/30 dark:bg-[#53D6B0]/12">
                <p className="text-xs font-bold text-[#16A34A] dark:text-[#53D6B0]">
                  Everyone in {group.name} is all settled!
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {simplification.payments.map((p, idx) => {
                  const fromM = group.members.find((m) => m.id === p.fromId);
                  const toM = group.members.find((m) => m.id === p.toId);
                  return (
                    <div
                      key={`${p.fromId}-${p.toId}-${idx}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-[#F8F9FD] px-3.5 py-3 transition-colors hover:border-[#6C4CF1]/25 hover:bg-[#FAF9FF] dark:border-[#303A58] dark:bg-[#202945] dark:hover:border-[#9B83FF]/35 dark:hover:bg-[#283250]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Avatar member={fromM} size="xs" />
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <Avatar member={toM} size="xs" />
                        <span className="truncate pl-0.5 text-xs font-bold text-[#111827] dark:text-[#F5F5FC]">
                          {formatPaymentHeadline({
                            fromId: p.fromId,
                            toId: p.toId,
                            fromName: fromM?.name || 'Friend',
                            toName: toM?.name || 'Friend',
                            currentUserId: state.currentUserId,
                          })}
                        </span>
                      </div>
                      <span className="tabular-nums shrink-0 text-sm font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                        {formatINR(p.amount)}
                      </span>
                    </div>
                  );
                })}

                <div className="pt-2">
                  <Button
                    variant="primary"
                    fullWidth
                    size="md"
                    onClick={() => navigate('/app/settle')}
                  >
                    Settle up in {group.name}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Floating Plus Action Button */}
      <button
        type="button"
        onClick={() => {
          setBillToEdit(null);
          setAddBillOpen(true);
        }}
        aria-label="Add Bill"
        className="primary-gradient fixed right-5 bottom-20 z-30 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_12px_28px_rgba(108,76,241,0.4)] transition-transform hover:scale-105 active:scale-95 md:right-8 md:bottom-8"
      >
        <Plus className="h-6 w-6" />
      </button>

      <QuickAddBillModal
        open={addBillOpen}
        onClose={() => {
          setAddBillOpen(false);
          setBillToEdit(null);
        }}
        defaultGroupId={group.id}
        billToEdit={billToEdit}
      />

      <ManageMembersModal
        open={manageMembersOpen}
        onClose={() => setManageMembersOpen(false)}
        group={group}
      />
    </div>
  );
}
