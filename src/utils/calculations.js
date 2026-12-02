export const CATEGORIES = [
  { id: 'food', label: 'Food', emoji: '🍔', tintBg: 'bg-amber-50 dark:bg-amber-500/15', tintBorder: 'ring-amber-200/70 dark:ring-amber-400/25' },
  { id: 'stay', label: 'Stay', emoji: '🏨', tintBg: 'bg-[#F0ECFF] dark:bg-[#9B83FF]/18', tintBorder: 'ring-[#6C4CF1]/20 dark:ring-[#9B83FF]/30' },
  { id: 'travel', label: 'Travel', emoji: '🚕', tintBg: 'bg-sky-50 dark:bg-sky-500/15', tintBorder: 'ring-sky-200/70 dark:ring-sky-400/25' },
  { id: 'fun', label: 'Fun', emoji: '🎉', tintBg: 'bg-pink-50 dark:bg-pink-500/15', tintBorder: 'ring-pink-200/70 dark:ring-pink-400/25' },
  { id: 'shopping', label: 'Shopping', emoji: '🛒', tintBg: 'bg-emerald-50 dark:bg-[#53D6B0]/15', tintBorder: 'ring-emerald-200/70 dark:ring-[#53D6B0]/30' },
  { id: 'other', label: 'Other', emoji: '🧾', tintBg: 'bg-slate-100 dark:bg-[#283250]', tintBorder: 'ring-slate-200/80 dark:ring-[#303A58]' },
];

export const SPLIT_MODES = {
  EQUAL: 'EQUAL',
  EXACT: 'EXACT',
  PERCENT: 'PERCENT',
  SHARES: 'SHARES',
};

export function getCategoryMeta(categoryId) {
  return (
    CATEGORIES.find((c) => c.id === categoryId) ||
    CATEGORIES[CATEGORIES.length - 1]
  );
}

/**
 * Distribute integer paise equally across memberIds.
 * Leftover paise go to the payer (or first participant if payer is not in the split).
 */
export function computeEqualShares(amountPaise, memberIds, paidBy) {
  const total = Math.round(Number(amountPaise) || 0);
  const participants = Array.from(new Set(memberIds || [])).filter(Boolean);
  if (total <= 0 || participants.length === 0) {
    return {};
  }

  const base = Math.floor(total / participants.length);
  const remainder = total - base * participants.length;
  const remainderRecipient = participants.includes(paidBy)
    ? paidBy
    : participants[0];

  const shares = {};
  for (const id of participants) {
    shares[id] = base + (id === remainderRecipient ? remainder : 0);
  }
  return shares;
}

/**
 * Validate and normalize EXACT paise shares.
 * Exact shares must be non-negative integers and sum strictly to amountPaise.
 */
export function computeExactShares(amountPaise, exactPaiseMap) {
  const total = Math.round(Number(amountPaise) || 0);
  const shares = {};
  let sum = 0;

  for (const [memberId, rawVal] of Object.entries(exactPaiseMap || {})) {
    const val = Math.round(Number(rawVal) || 0);
    if (val < 0) {
      return {
        valid: false,
        shares: {},
        difference: total,
        error: 'Individual amounts cannot be negative.',
      };
    }
    if (val > 0) {
      shares[memberId] = val;
      sum += val;
    }
  }

  const difference = total - sum;
  if (difference !== 0) {
    return {
      valid: false,
      shares,
      difference,
      error: 'Exact shares must add up to the total bill amount.',
    };
  }

  return { valid: true, shares, difference: 0, error: null };
}

/**
 * Compute shares from percentage weights (must sum to 100%).
 * Leftover rounding paise go to the payer (or first non-zero participant).
 */
export function computePercentShares(amountPaise, percentMap, paidBy) {
  const total = Math.round(Number(amountPaise) || 0);
  const entries = Object.entries(percentMap || {})
    .map(([id, pct]) => [id, Number(pct) || 0])
    .filter(([, pct]) => pct >= 0);

  const totalPct = entries.reduce((acc, [, pct]) => acc + pct, 0);
  if (Math.abs(totalPct - 100) > 0.01) {
    return {
      valid: false,
      shares: {},
      totalPercent: totalPct,
      error: 'Percentages must total 100%.',
    };
  }

  const active = entries.filter(([, pct]) => pct > 0);
  if (active.length === 0 || total <= 0) {
    return { valid: true, shares: {}, totalPercent: totalPct, error: null };
  }

  const shares = {};
  let allocated = 0;
  for (const [id, pct] of active) {
    const paise = Math.floor((total * pct) / 100);
    shares[id] = paise;
    allocated += paise;
  }

  const remainder = total - allocated;
  if (remainder !== 0) {
    const activeIds = active.map(([id]) => id);
    const recipient = activeIds.includes(paidBy) ? paidBy : activeIds[0];
    shares[recipient] = (shares[recipient] || 0) + remainder;
  }

  return { valid: true, shares, totalPercent: 100, error: null };
}

/**
 * Compute shares from ratio weights (e.g. 2:1:1).
 * Leftover rounding paise go to the payer (or first positive-weight participant).
 */
export function computeRatioShares(amountPaise, weightsMap, paidBy) {
  const total = Math.round(Number(amountPaise) || 0);
  const active = Object.entries(weightsMap || {})
    .map(([id, w]) => [id, Number(w) || 0])
    .filter(([, w]) => w > 0);

  const totalWeight = active.reduce((acc, [, w]) => acc + w, 0);
  if (totalWeight <= 0 || total <= 0) {
    return {
      valid: false,
      shares: {},
      error: 'At least one member must have a share greater than 0.',
    };
  }

  const shares = {};
  let allocated = 0;
  for (const [id, weight] of active) {
    const paise = Math.floor((total * weight) / totalWeight);
    shares[id] = paise;
    allocated += paise;
  }

  const remainder = total - allocated;
  if (remainder !== 0) {
    const activeIds = active.map(([id]) => id);
    const recipient = activeIds.includes(paidBy) ? paidBy : activeIds[0];
    shares[recipient] = (shares[recipient] || 0) + remainder;
  }

  return { valid: true, shares, error: null };
}

/**
 * Compute per-member paid, share, settlements sent/received, and net balance in integer paise.
 * Net balance = paid - share + settlements sent - settlements received.
 * Positive = gets money, negative = owes, zero = settled. All nets sum to 0.
 */
export function computeGroupBalances(members, bills, settlements = []) {
  const balancesByMember = {};
  for (const member of members || []) {
    balancesByMember[member.id] = {
      memberId: member.id,
      paid: 0,
      share: 0,
      sent: 0,
      received: 0,
      net: 0,
    };
  }

  let totalGroupSpend = 0;

  for (const bill of bills || []) {
    const billAmount = Math.round(Number(bill.amount) || 0);
    totalGroupSpend += billAmount;
    if (balancesByMember[bill.paidBy]) {
      balancesByMember[bill.paidBy].paid += billAmount;
    }
    for (const [memberId, sharePaise] of Object.entries(bill.shares || {})) {
      if (balancesByMember[memberId]) {
        balancesByMember[memberId].share += Math.round(Number(sharePaise) || 0);
      }
    }
  }

  for (const settlement of settlements || []) {
    const amount = Math.round(Number(settlement.amount) || 0);
    if (balancesByMember[settlement.fromId]) {
      balancesByMember[settlement.fromId].sent += amount;
    }
    if (balancesByMember[settlement.toId]) {
      balancesByMember[settlement.toId].received += amount;
    }
  }

  for (const entry of Object.values(balancesByMember)) {
    entry.net = entry.paid - entry.share + entry.sent - entry.received;
  }

  return {
    balancesByMember,
    totalGroupSpend,
    netList: Object.values(balancesByMember),
  };
}

/**
 * Count pairwise unsimplified obligations across bills & settlements (after direct A<->B netting only).
 */
export function countRawDebts(members, bills = [], settlements = []) {
  const pairNet = {};
  const memberIds = (members || []).map((m) => m.id);

  const addDirectedDebt = (fromId, toId, amount) => {
    if (!fromId || !toId || fromId === toId || amount <= 0) return;
    const [a, b] = fromId < toId ? [fromId, toId] : [toId, fromId];
    const key = `${a}__${b}`;
    const sign = fromId === a ? 1 : -1; // + means a owes b, - means b owes a
    pairNet[key] = (pairNet[key] || 0) + sign * amount;
  };

  for (const bill of bills) {
    for (const [memberId, share] of Object.entries(bill.shares || {})) {
      if (memberId !== bill.paidBy && memberIds.includes(memberId) && memberIds.includes(bill.paidBy)) {
        addDirectedDebt(memberId, bill.paidBy, Math.round(Number(share) || 0));
      }
    }
  }

  for (const s of settlements) {
    if (memberIds.includes(s.fromId) && memberIds.includes(s.toId)) {
      // Sending a settlement reduces fromId's debt to toId
      addDirectedDebt(s.toId, s.fromId, Math.round(Number(s.amount) || 0));
    }
  }

  return Object.values(pairNet).filter((v) => Math.abs(v) > 0).length;
}

/**
 * Greedy who-owes-whom algorithm:
 * Largest debtor pays largest creditor, repeat until all balances settle to 0.
 * Also returns rawDebtsCount vs simplifiedPaymentsCount.
 */
export function simplifyDebts(balancesByMember, members = [], bills = [], settlements = []) {
  const creditors = [];
  const debtors = [];

  for (const entry of Object.values(balancesByMember || {})) {
    if (entry.net > 0) {
      creditors.push({ id: entry.memberId, amount: entry.net });
    } else if (entry.net < 0) {
      debtors.push({ id: entry.memberId, amount: Math.abs(entry.net) });
    }
  }

  const payments = [];

  while (debtors.length > 0 && creditors.length > 0) {
    debtors.sort((a, b) => b.amount - a.amount || a.id.localeCompare(b.id));
    creditors.sort((a, b) => b.amount - a.amount || a.id.localeCompare(b.id));

    const largestDebtor = debtors[0];
    const largestCreditor = creditors[0];
    const transfer = Math.min(largestDebtor.amount, largestCreditor.amount);

    if (transfer > 0) {
      payments.push({
        fromId: largestDebtor.id,
        toId: largestCreditor.id,
        amount: transfer,
      });
    }

    largestDebtor.amount -= transfer;
    largestCreditor.amount -= transfer;

    if (largestDebtor.amount <= 0) debtors.shift();
    if (largestCreditor.amount <= 0) creditors.shift();
  }

  const rawDebtsCount = countRawDebts(members, bills, settlements);

  return {
    payments,
    rawDebtsCount,
    simplifiedPaymentsCount: payments.length,
  };
}

/**
 * Format grammatically accurate payment phrase ("You pay Aarav", "Rohan pays you", "Kabir pays Aarav").
 */
export function formatPaymentHeadline({ fromId, toId, fromName, toName, currentUserId }) {
  if (fromId === currentUserId) {
    return `You pay ${toName}`;
  }
  if (toId === currentUserId) {
    return `${fromName} pays you`;
  }
  return `${fromName} pays ${toName}`;
}

/**
 * Human-friendly split mode label.
 */
export function formatSplitModeLabel(splitMode) {
  switch (splitMode) {
    case SPLIT_MODES.EQUAL:
      return 'Equal split';
    case SPLIT_MODES.EXACT:
      return 'Exact amounts';
    case SPLIT_MODES.PERCENT:
      return 'Percentage split';
    case SPLIT_MODES.SHARES:
      return 'Ratio shares';
    default:
      return 'Equal split';
  }
}

/**
 * Build standard NPCI UPI deep link URI using actual recipient UPI ID and exact amount.
 */
export function buildUpiPaymentUri({ upiId, name, amountPaise, note = 'OrbitSplit settlement' }) {
  const pa = String(upiId || '').trim();
  const pn = String(name || 'Friend').trim();
  const am = ((Math.round(Number(amountPaise) || 0)) / 100).toFixed(2);
  const tn = String(note || 'OrbitSplit settlement').trim();
  const params = new URLSearchParams({
    pa,
    pn,
    am,
    cu: 'INR',
    tn,
  });
  return `upi://pay?${params.toString()}`;
}


