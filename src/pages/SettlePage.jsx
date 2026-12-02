import { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import {
  buildUpiPaymentUri,
  formatPaymentHeadline,
} from '../utils/calculations';
import { formatINR } from '../utils/currency';
import {
  AmountText,
  Avatar,
  BottomSheet,
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ModalFooterActions,
} from '../components/ui';

export default function SettlePage() {
  const { state, overallMetrics, addSettlement, showToast } = useOrbitSplit();
  const { allPayments, rawDebtsCount, simplifiedPaymentsCount } = overallMetrics;

  const [qrPayment, setQrPayment] = useState(null);
  const [confirmPayment, setConfirmPayment] = useState(null);

  const { incoming, outgoing, thirdParty, incomingTotal, outgoingTotal } = useMemo(() => {
    const inc = [];
    const out = [];
    const other = [];
    let incSum = 0;
    let outSum = 0;

    for (const p of allPayments) {
      if (p.toId === state.currentUserId) {
        inc.push(p);
        incSum += p.amount;
      } else if (p.fromId === state.currentUserId) {
        out.push(p);
        outSum += p.amount;
      } else {
        other.push(p);
      }
    }

    return {
      incoming: inc,
      outgoing: out,
      thirdParty: other,
      incomingTotal: incSum,
      outgoingTotal: outSum,
    };
  }, [allPayments, state.currentUserId]);

  const handleCopyUpi = (upiId) => {
    if (!upiId) {
      showToast('Recipient has not added a UPI ID yet', 'info');
      return;
    }
    navigator.clipboard?.writeText(upiId);
    showToast(`Copied ${upiId}`, 'success');
  };

  const handleWhatsAppShare = (payment) => {
    const headline = formatPaymentHeadline({
      fromId: payment.fromId,
      toId: payment.toId,
      fromName: payment.fromMember?.name || 'Friend',
      toName: payment.toMember?.name || 'Friend',
      currentUserId: state.currentUserId,
    });
    const upiNote = payment.toMember?.upiId
      ? ` UPI ID: ${payment.toMember.upiId}.`
      : '';
    const text = `Hi! Quick OrbitSplit reminder for ${payment.groupEmoji} ${payment.groupName}: ${headline} ${formatINR(
      payment.amount
    )}.${upiNote}`;
    navigator.clipboard?.writeText(text);
    showToast('WhatsApp reminder copied to clipboard', 'info');
  };

  const handleConfirmSettlement = () => {
    if (!confirmPayment) return;
    addSettlement({
      groupId: confirmPayment.groupId,
      fromId: confirmPayment.fromId,
      toId: confirmPayment.toId,
      amount: confirmPayment.amount,
    });
    setConfirmPayment(null);
    setQrPayment(null);
  };

  const qrUpiUri = qrPayment
    ? buildUpiPaymentUri({
        upiId: qrPayment.toMember?.upiId || '',
        name: qrPayment.toMember?.name || 'Friend',
        amountPaise: qrPayment.amount,
        note: `OrbitSplit ${qrPayment.groupName}`,
      })
    : '';

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]">
          Settle Up
        </h1>
        <p className="mt-1 text-sm text-[#6B7280] dark:text-[#A8B0C5]">
          Review money coming to you and payments you owe across every group
        </p>
      </div>

      {/* Settlement Insight Visual: Original payment obligations -> Simplified transfers */}
      <Card variant="violet" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-10 right-10 h-32 w-32 rounded-full bg-[#8F6BFF]/14 blur-2xl dark:bg-[#9B83FF]/20"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="primary-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_6px_16px_rgba(108,76,241,0.28)]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                Original payment obligations → Simplified transfers
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
                OrbitSplit combines overlapping balances into simplified payments so
                friends make fewer transfers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-xs dark:border-[#303A58] dark:bg-[#202945] sm:self-center">
            <div className="text-center">
              <p className="tabular-nums text-lg font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                {rawDebtsCount}
              </p>
              <p className="text-[10px] font-semibold text-[#6B7280] dark:text-[#858FA8]">
                Original obligations
              </p>
            </div>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="text-center">
              <p className="tabular-nums text-lg font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                {simplifiedPaymentsCount}
              </p>
              <p className="text-[10px] font-semibold text-[#6C4CF1] dark:text-[#9B83FF]">
                Simplified payments
              </p>
            </div>
          </div>
        </div>
      </Card>

      {allPayments.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          title="All settled up 🎉"
          description="Every friend across all your groups is completely balanced at ₹0."
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Section 1: Money coming to you */}
          <section className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-[#16A34A]/20 bg-gradient-to-r from-[#ECFDF5] via-[#F7FEFA] to-white p-4 shadow-xs dark:border-[#53D6B0]/30 dark:from-[#53D6B0]/14 dark:via-[#1B2340] dark:to-[#1B2340]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#16A34A]/15 bg-white text-[#16A34A] shadow-2xs dark:border-[#53D6B0]/25 dark:bg-[#202945] dark:text-[#53D6B0]">
                  <ArrowDownLeft className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                    Money coming to you
                  </h2>
                  <p className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                    {incoming.length}{' '}
                    {incoming.length === 1 ? 'friend owes' : 'friends owe'} you
                  </p>
                </div>
              </div>
              <AmountText
                paise={incomingTotal}
                tone="positive"
                className="text-xl font-extrabold"
              />
            </div>

            {incoming.length === 0 ? (
              <Card className="py-8 text-center">
                <p className="text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                  No incoming payments pending
                </p>
                <p className="mt-1 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                  Nobody owes you money right now.
                </p>
              </Card>
            ) : (
              <div className="space-y-3">
                {incoming.map((payment, idx) => (
                  <Card
                    key={`inc-${payment.groupId}-${payment.fromId}-${idx}`}
                    staggerIndex={idx}
                    hoverLift
                    variant="elevated"
                    className="group border-[#16A34A]/20 dark:border-[#53D6B0]/30"
                  >
                    {/* Debtor Avatar -> Recipient Avatar -> Amount */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex shrink-0 items-center gap-1.5">
                          <Avatar member={payment.fromMember} size="md" />
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ECFDF5] text-[#16A34A] transition-transform group-hover:translate-x-0.5 dark:bg-[#53D6B0]/15 dark:text-[#53D6B0]">
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <Avatar member={payment.toMember} size="md" highlight />
                        </div>
                        <div className="min-w-0 pl-1">
                          <h3 className="truncate text-base font-bold text-[#111827] dark:text-[#F5F5FC]">
                            {payment.fromMember?.name || 'Friend'} pays you
                          </h3>
                          <p className="truncate text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                            {payment.groupEmoji} {payment.groupName}
                          </p>
                        </div>
                      </div>
                      <AmountText
                        paise={payment.amount}
                        tone="positive"
                        className="shrink-0 text-lg font-extrabold"
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-[#303A58]">
                      <Button
                        size="sm"
                        variant="secondary"
                        icon={MessageCircle}
                        onClick={() => handleWhatsAppShare(payment)}
                      >
                        Remind on WhatsApp
                      </Button>
                      <Button
                        size="sm"
                        variant="subtle"
                        icon={CheckCircle2}
                        onClick={() => setConfirmPayment(payment)}
                      >
                        Record Settlement
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Section 2: Money you need to pay */}
          <section className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-[#EF4444]/20 bg-gradient-to-r from-[#FEF2F2] via-[#FFF9F9] to-white p-4 shadow-xs dark:border-[#FF858E]/30 dark:from-[#FF858E]/14 dark:via-[#1B2340] dark:to-[#1B2340]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EF4444]/15 bg-white text-[#EF4444] shadow-2xs dark:border-[#FF858E]/25 dark:bg-[#202945] dark:text-[#FF858E]">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                    Money you need to pay
                  </h2>
                  <p className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                    {outgoing.length}{' '}
                    {outgoing.length === 1 ? 'transfer' : 'transfers'} pending
                  </p>
                </div>
              </div>
              <AmountText
                paise={outgoingTotal}
                tone="negative"
                className="text-xl font-extrabold"
              />
            </div>

            {outgoing.length === 0 ? (
              <Card variant="mint" className="py-8 text-center">
                <p className="text-sm font-bold text-[#16A34A] dark:text-[#53D6B0]">
                  You owe nothing 🎉
                </p>
                <p className="mt-1 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                  All your outgoing balances are cleared.
                </p>
              </Card>
            ) : (
              <div className="space-y-3">
                {outgoing.map((payment, idx) => {
                  const recipient = payment.toMember;
                  const upiUri = recipient?.upiId
                    ? buildUpiPaymentUri({
                        upiId: recipient.upiId,
                        name: recipient.name,
                        amountPaise: payment.amount,
                        note: `OrbitSplit ${payment.groupName}`,
                      })
                    : null;

                  return (
                    <Card
                      key={`out-${payment.groupId}-${payment.toId}-${idx}`}
                      staggerIndex={idx}
                      hoverLift
                      variant="elevated"
                      className="group border-[#EF4444]/20 dark:border-[#FF858E]/30"
                    >
                      {/* Debtor Avatar -> Recipient Avatar -> Amount */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="flex shrink-0 items-center gap-1.5">
                            <Avatar member={payment.fromMember} size="md" highlight />
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FEF2F2] text-[#EF4444] transition-transform group-hover:translate-x-0.5 dark:bg-[#FF858E]/15 dark:text-[#FF858E]">
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <Avatar member={recipient} size="md" />
                          </div>
                          <div className="min-w-0 pl-1">
                            <h3 className="truncate text-base font-bold text-[#111827] dark:text-[#F5F5FC]">
                              You pay {recipient?.name || 'Friend'}
                            </h3>
                            <p className="truncate text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                              {payment.groupEmoji} {payment.groupName}
                              {recipient?.upiId ? ` · ${recipient.upiId}` : ''}
                            </p>
                          </div>
                        </div>
                        <AmountText
                          paise={payment.amount}
                          tone="negative"
                          className="shrink-0 text-lg font-extrabold"
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-[#303A58]">
                        {upiUri ? (
                          <a
                            href={upiUri}
                            className="primary-gradient inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_rgba(108,76,241,0.25)] transition-all hover:brightness-[1.04] active:scale-[0.97]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Pay via UPI</span>
                          </a>
                        ) : null}

                        <Button
                          size="sm"
                          variant="secondary"
                          icon={QrCode}
                          onClick={() => setQrPayment(payment)}
                        >
                          Generate QR
                        </Button>

                        {recipient?.upiId ? (
                          <Button
                            size="sm"
                            variant="secondary"
                            icon={Copy}
                            onClick={() => handleCopyUpi(recipient.upiId)}
                          >
                            Copy UPI ID
                          </Button>
                        ) : null}

                        <Button
                          size="sm"
                          variant="subtle"
                          icon={CheckCircle2}
                          onClick={() => setConfirmPayment(payment)}
                        >
                          Record Settlement
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Third-party group transfers */}
      {thirdParty.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
            Other Group Transfers
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {thirdParty.map((payment, idx) => (
              <Card
                key={`other-${payment.groupId}-${payment.fromId}-${payment.toId}-${idx}`}
                hoverLift
                variant="elevated"
                className="group"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar member={payment.fromMember} size="sm" />
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6C4CF1] transition-transform group-hover:translate-x-0.5 dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <Avatar member={payment.toMember} size="sm" />
                    <div className="min-w-0 pl-1">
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
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <AmountText
                      paise={payment.amount}
                      tone="neutral"
                      className="text-base font-extrabold"
                    />
                    <Button
                      size="sm"
                      variant="subtle"
                      onClick={() => setConfirmPayment(payment)}
                    >
                      Record
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {/* Completed settlements history */}
      {state.settlements.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
            Completed Settlements
          </h2>
          <Card variant="elevated" noPadding>
            <div className="divide-y divide-slate-100 dark:divide-[#303A58]">
              {state.settlements.map((s) => {
                const group = state.groups.find((g) => g.id === s.groupId);
                const fromM = group?.members.find((m) => m.id === s.fromId);
                const toM = group?.members.find((m) => m.id === s.toId);
                const dateLabel = new Intl.DateTimeFormat('en-IN', {
                  day: 'numeric',
                  month: 'short',
                }).format(new Date(s.date));

                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-3 px-5 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#16A34A] dark:bg-[#53D6B0]/15 dark:text-[#53D6B0]">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#111827] dark:text-[#F5F5FC]">
                          {formatPaymentHeadline({
                            fromId: s.fromId,
                            toId: s.toId,
                            fromName: fromM?.name || 'Friend',
                            toName: toM?.name || 'Friend',
                            currentUserId: state.currentUserId,
                          })}
                        </p>
                        <p className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                          {group?.emoji} {group?.name} · {dateLabel}
                        </p>
                      </div>
                    </div>
                    <AmountText
                      paise={s.amount}
                      tone="positive"
                      className="text-sm font-bold"
                    />
                  </div>
                );
              })}
            </div>
          </Card>
        </section>
      ) : null}

      {/* Real Scannable UPI QR Code Modal */}
      <BottomSheet
        open={Boolean(qrPayment)}
        onClose={() => setQrPayment(null)}
        size="sm"
        title="Scan UPI QR to Pay"
        subtitle={qrPayment ? `${qrPayment.groupEmoji} ${qrPayment.groupName}` : ''}
        footer={
          qrPayment ? (
            <ModalFooterActions>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setQrPayment(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                fullWidth
                onClick={() => setConfirmPayment(qrPayment)}
              >
                Record Settlement
              </Button>
            </ModalFooterActions>
          ) : null
        }
      >
        {qrPayment ? (
          <div className="space-y-5 text-center">
            <div className="flex items-center justify-center gap-3">
              <Avatar member={qrPayment.fromMember} size="md" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <Avatar member={qrPayment.toMember} size="md" highlight />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
                {formatPaymentHeadline({
                  fromId: qrPayment.fromId,
                  toId: qrPayment.toId,
                  fromName: qrPayment.fromMember?.name || 'Friend',
                  toName: qrPayment.toMember?.name || 'Friend',
                  currentUserId: state.currentUserId,
                })}
              </p>
              <div className="mt-1">
                <AmountText
                  paise={qrPayment.amount}
                  tone="neutral"
                  className="text-3xl font-extrabold"
                />
              </div>
            </div>

            {qrPayment.toMember?.upiId ? (
              <div className="space-y-3.5">
                {/* Keep crisp white QR backing tile so mobile UPI scanners read reliably */}
                <div className="mx-auto inline-flex rounded-3xl border border-[#6C4CF1]/20 bg-white p-4 shadow-[0_12px_30px_rgba(108,76,241,0.12)] dark:border-[#9B83FF]/35 dark:shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
                  <QRCodeSVG
                    value={qrUpiUri}
                    size={172}
                    bgColor="#FFFFFF"
                    fgColor="#111827"
                    level="M"
                  />
                </div>

                {/* UPI ID & Copy action grouped together */}
                <div className="mx-auto flex max-w-xs items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#F8F9FD] px-3 py-2 dark:border-[#303A58] dark:bg-[#202945]">
                  <span className="min-w-0 truncate text-xs font-bold text-[#111827] dark:text-[#F5F5FC]">
                    {qrPayment.toMember.upiId}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyUpi(qrPayment.toMember.upiId)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#F0ECFF] px-2.5 py-1.5 text-xs font-bold text-[#5B3BE6] transition-colors hover:bg-[#E4DFFD] dark:bg-[#9B83FF]/18 dark:text-[#C4B5FD] dark:hover:bg-[#9B83FF]/28"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </button>
                </div>

                <div>
                  <a
                    href={qrUpiUri}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F0ECFF] px-4 py-2 text-xs font-bold text-[#5B3BE6] transition-colors hover:bg-[#E4DFFD] dark:bg-[#9B83FF]/18 dark:text-[#C4B5FD] dark:hover:bg-[#9B83FF]/28"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open UPI app</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FD] p-4 text-xs leading-relaxed text-[#6B7280] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5]">
                {qrPayment.toMember?.name || 'Recipient'} hasn’t added a UPI ID
                yet. You can settle directly and tap Record Settlement below.
              </div>
            )}
          </div>
        ) : null}
      </BottomSheet>

      {/* Explicit Confirmation Step Before Recording Any Settlement */}
      <ConfirmDialog
        open={Boolean(confirmPayment)}
        title="Confirm settlement?"
        summary={
          confirmPayment ? (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#6C4CF1]/20 bg-[#F8F7FF] p-3.5 dark:border-[#9B83FF]/30 dark:bg-[#202945]">
              <div className="flex min-w-0 items-center gap-2">
                <Avatar member={confirmPayment.fromMember} size="sm" />
                <ArrowRight className="h-4 w-4 shrink-0 text-[#6C4CF1] dark:text-[#9B83FF]" aria-hidden="true" />
                <Avatar member={confirmPayment.toMember} size="sm" />
                <div className="min-w-0 pl-1">
                  <p className="truncate text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                    {formatPaymentHeadline({
                      fromId: confirmPayment.fromId,
                      toId: confirmPayment.toId,
                      fromName: confirmPayment.fromMember?.name || 'Friend',
                      toName: confirmPayment.toMember?.name || 'Friend',
                      currentUserId: state.currentUserId,
                    })}
                  </p>
                  <p className="truncate text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                    {confirmPayment.groupEmoji} {confirmPayment.groupName}
                  </p>
                </div>
              </div>
              <AmountText
                paise={confirmPayment.amount}
                tone="neutral"
                className="shrink-0 text-base font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]"
              />
            </div>
          ) : null
        }
        description="Only confirm after the payment is actually completed. This updates group balances immediately."
        confirmLabel="Confirm & Record"
        cancelLabel="Not Yet"
        confirmVariant="primary"
        onConfirm={handleConfirmSettlement}
        onCancel={() => setConfirmPayment(null)}
      />
    </div>
  );
}
