import { useEffect, useMemo, useState } from 'react';
import { Check, Divide, Hash, Percent, Scale } from 'lucide-react';
import { useOrbitSplit } from '../../context/OrbitSplitContext';
import {
  CATEGORIES,
  SPLIT_MODES,
  computeEqualShares,
  computeExactShares,
  computePercentShares,
  computeRatioShares,
} from '../../utils/calculations';
import { formatINR, paiseToRupees, rupeesToPaise } from '../../utils/currency';
import { Avatar, BottomSheet, Button, ModalFooterActions } from '../ui';

const MODE_OPTIONS = [
  { id: SPLIT_MODES.EQUAL, label: 'Equal', hint: 'Split evenly', icon: Scale },
  { id: SPLIT_MODES.EXACT, label: 'Exact ₹', hint: 'Enter rupees', icon: Hash },
  { id: SPLIT_MODES.PERCENT, label: 'Percent', hint: 'Total 100%', icon: Percent },
  { id: SPLIT_MODES.SHARES, label: 'Shares', hint: 'By ratio', icon: Divide },
];

function toDateInputValue(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  if (Number.isNaN(date.getTime())) return new Date().toISOString().slice(0, 10);
  return date.toISOString().slice(0, 10);
}

export default function QuickAddBillModal({
  open,
  onClose,
  defaultGroupId = null,
  billToEdit = null,
}) {
  const { state, currentUser, addBill, updateBill } = useOrbitSplit();
  const isEditing = Boolean(billToEdit);

  const [groupId, setGroupId] = useState(
    defaultGroupId || state.activeGroupId || state.groups[0]?.id || ''
  );
  const [title, setTitle] = useState('');
  const [amountRupees, setAmountRupees] = useState('');
  const [category, setCategory] = useState('food');
  const [paidBy, setPaidBy] = useState(currentUser.id);
  const [dateValue, setDateValue] = useState(toDateInputValue());
  const [splitMode, setSplitMode] = useState(SPLIT_MODES.EQUAL);
  const [selectedIds, setSelectedIds] = useState([]);
  const [customValues, setCustomValues] = useState({});
  const [note, setNote] = useState('');

  const selectedGroup = useMemo(
    () => state.groups.find((g) => g.id === groupId) || state.groups[0] || null,
    [state.groups, groupId]
  );

  useEffect(() => {
    if (!open) return;

    if (billToEdit) {
      const grp =
        state.groups.find((g) => g.id === billToEdit.groupId) || state.groups[0];
      setGroupId(billToEdit.groupId);
      setTitle(billToEdit.title || '');
      setAmountRupees(String(paiseToRupees(billToEdit.amount)));
      setCategory(billToEdit.category || 'food');
      setPaidBy(billToEdit.paidBy || currentUser.id);
      setDateValue(toDateInputValue(billToEdit.date));
      setSplitMode(billToEdit.splitMode || SPLIT_MODES.EQUAL);
      setNote(billToEdit.note || '');

      const memberIds = (grp?.members || []).map((m) => m.id);
      const shareKeys = Object.keys(billToEdit.shares || {}).filter(
        (id) => (billToEdit.shares?.[id] || 0) > 0
      );
      setSelectedIds(shareKeys.length > 0 ? shareKeys : memberIds);

      const vals = {};
      if (billToEdit.splitMode === SPLIT_MODES.EXACT) {
        memberIds.forEach((id) => {
          const p = billToEdit.shares?.[id] || 0;
          vals[id] = p > 0 ? String(paiseToRupees(p)) : '0';
        });
      } else if (billToEdit.splitMode === SPLIT_MODES.PERCENT) {
        memberIds.forEach((id) => {
          const p = billToEdit.shares?.[id] || 0;
          const pct = billToEdit.amount > 0 ? (p / billToEdit.amount) * 100 : 0;
          vals[id] = String(Math.round(pct * 100) / 100);
        });
      } else if (billToEdit.splitMode === SPLIT_MODES.SHARES) {
        const nonZero = memberIds
          .map((id) => billToEdit.shares?.[id] || 0)
          .filter((v) => v > 0);
        const minShare = nonZero.length > 0 ? Math.min(...nonZero) : 1;
        memberIds.forEach((id) => {
          const p = billToEdit.shares?.[id] || 0;
          vals[id] = p > 0 ? String(Math.max(1, Math.round(p / minShare))) : '0';
        });
      } else {
        memberIds.forEach((id) => {
          vals[id] = '1';
        });
      }
      setCustomValues(vals);
      return;
    }

    const targetGroupId =
      defaultGroupId || state.activeGroupId || state.groups[0]?.id || '';
    const grp = state.groups.find((g) => g.id === targetGroupId) || state.groups[0];
    setGroupId(targetGroupId);
    setTitle('');
    setAmountRupees('');
    setCategory('food');
    setPaidBy(
      grp?.members.some((m) => m.id === currentUser.id)
        ? currentUser.id
        : grp?.members[0]?.id || currentUser.id
    );
    setDateValue(toDateInputValue());
    setSplitMode(SPLIT_MODES.EQUAL);
    setNote('');

    const ids = (grp?.members || []).map((m) => m.id);
    setSelectedIds(ids);
    const defaults = {};
    ids.forEach((id) => {
      defaults[id] = '1';
    });
    setCustomValues(defaults);
  }, [open, billToEdit, defaultGroupId, state.activeGroupId, state.groups, currentUser.id]);

  const handleGroupChange = (nextGroupId) => {
    setGroupId(nextGroupId);
    const grp = state.groups.find((g) => g.id === nextGroupId);
    if (!grp) return;
    const ids = grp.members.map((m) => m.id);
    setSelectedIds(ids);
    if (!ids.includes(paidBy)) {
      setPaidBy(ids[0]);
    }
    const vals = {};
    ids.forEach((id, idx) => {
      if (splitMode === SPLIT_MODES.SHARES) vals[id] = '1';
      else if (splitMode === SPLIT_MODES.PERCENT) {
        const even = Math.floor(100 / ids.length);
        const rem = 100 - even * ids.length;
        vals[id] = String(even + (idx === 0 ? rem : 0));
      } else vals[id] = '';
    });
    setCustomValues(vals);
  };

  const handleModeChange = (nextMode) => {
    setSplitMode(nextMode);
    if (!selectedGroup) return;
    const nextVals = {};
    const count = selectedGroup.members.length || 1;
    const totalPaise = rupeesToPaise(amountRupees);

    selectedGroup.members.forEach((m, idx) => {
      if (nextMode === SPLIT_MODES.SHARES) {
        nextVals[m.id] = '1';
      } else if (nextMode === SPLIT_MODES.PERCENT) {
        const even = Math.floor(100 / count);
        const rem = 100 - even * count;
        nextVals[m.id] = String(even + (idx === 0 ? rem : 0));
      } else if (nextMode === SPLIT_MODES.EXACT && totalPaise > 0) {
        const equalPreview = computeEqualShares(
          totalPaise,
          selectedGroup.members.map((x) => x.id),
          paidBy
        );
        nextVals[m.id] = String(paiseToRupees(equalPreview[m.id] || 0));
      } else {
        nextVals[m.id] = '';
      }
    });
    setCustomValues(nextVals);
  };

  const toggleParticipant = (memberId) => {
    setSelectedIds((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId]
    );
  };

  const preview = useMemo(() => {
    const amountPaise = rupeesToPaise(amountRupees);
    const members = selectedGroup?.members || [];
    const hasTitle = title.trim().length > 0;

    if (amountPaise <= 0 || members.length === 0) {
      return {
        amountPaise,
        validAllocation: false,
        canSave: false,
        shares: {},
        allocatedPaise: 0,
        remainingPaise: amountPaise,
        allocatedPercent: 0,
        participantCount: 0,
        statusMessage: amountPaise <= 0 ? 'Enter bill amount to preview shares' : '',
      };
    }

    if (splitMode === SPLIT_MODES.EQUAL) {
      const shares = computeEqualShares(amountPaise, selectedIds, paidBy);
      const participantCount = Object.keys(shares).length;
      const validAllocation = participantCount > 0;
      const allocatedPaise = Object.values(shares).reduce((a, x) => a + x, 0);
      return {
        amountPaise,
        validAllocation,
        canSave: hasTitle && validAllocation,
        shares,
        allocatedPaise,
        remainingPaise: amountPaise - allocatedPaise,
        allocatedPercent: validAllocation ? 100 : 0,
        participantCount,
        statusMessage: validAllocation
          ? 'All shares balanced'
          : 'Select at least one person',
      };
    }

    if (splitMode === SPLIT_MODES.EXACT) {
      const exactMap = {};
      members.forEach((m) => {
        exactMap[m.id] = rupeesToPaise(customValues[m.id] || 0);
      });
      const res = computeExactShares(amountPaise, exactMap);
      const allocatedPaise = Object.values(exactMap).reduce((a, x) => a + x, 0);
      const participantCount = Object.values(exactMap).filter((v) => v > 0).length;
      const allocatedPercent = Math.min(100, Math.round((allocatedPaise / amountPaise) * 100));
      return {
        amountPaise,
        validAllocation: res.valid,
        canSave: hasTitle && res.valid,
        shares: res.shares,
        allocatedPaise,
        remainingPaise: amountPaise - allocatedPaise,
        allocatedPercent,
        participantCount,
        statusMessage: res.valid
          ? 'Exact amounts match bill total'
          : res.difference > 0
          ? `${formatINR(res.difference)} remaining to allocate`
          : `Over-allocated by ${formatINR(Math.abs(res.difference))}`,
      };
    }

    if (splitMode === SPLIT_MODES.PERCENT) {
      const pctMap = {};
      members.forEach((m) => {
        pctMap[m.id] = parseFloat(customValues[m.id] || '0') || 0;
      });
      const totalPct = Object.values(pctMap).reduce((a, x) => a + x, 0);
      const res = computePercentShares(amountPaise, pctMap, paidBy);
      const allocatedPaise = res.valid
        ? amountPaise
        : Math.round((amountPaise * totalPct) / 100);
      const participantCount = Object.values(pctMap).filter((v) => v > 0).length;
      return {
        amountPaise,
        validAllocation: res.valid,
        canSave: hasTitle && res.valid,
        shares: res.shares,
        allocatedPaise,
        remainingPaise: amountPaise - allocatedPaise,
        allocatedPercent: Math.min(100, Math.round(totalPct)),
        participantCount,
        statusMessage: res.valid
          ? '100% allocated'
          : totalPct < 100
          ? `${(100 - totalPct).toFixed(1).replace(/\.0$/, '')}% remaining`
          : `Over 100% by ${(totalPct - 100).toFixed(1).replace(/\.0$/, '')}%`,
      };
    }

    const weightsMap = {};
    members.forEach((m) => {
      weightsMap[m.id] = parseFloat(customValues[m.id] || '0') || 0;
    });
    const res = computeRatioShares(amountPaise, weightsMap, paidBy);
    const allocatedPaise = res.valid ? amountPaise : 0;
    const participantCount = Object.values(weightsMap).filter((v) => v > 0).length;
    return {
      amountPaise,
      validAllocation: res.valid,
      canSave: hasTitle && res.valid,
      shares: res.shares,
      allocatedPaise,
      remainingPaise: amountPaise - allocatedPaise,
      allocatedPercent: res.valid ? 100 : 0,
      participantCount,
      statusMessage: res.valid
        ? 'Ratio shares balanced'
        : 'Give at least one member a share > 0',
    };
  }, [amountRupees, customValues, paidBy, selectedGroup, selectedIds, splitMode, title]);

  const handleSubmit = (e) => {
    e?.preventDefault?.();
    if (!selectedGroup || !preview.canSave) return;

    const payload = {
      groupId: selectedGroup.id,
      title: title.trim(),
      amount: preview.amountPaise,
      category,
      paidBy,
      date: new Date(`${dateValue}T12:00:00`).toISOString(),
      splitMode,
      shares: preview.shares,
      note: note.trim(),
    };

    if (isEditing && billToEdit) {
      updateBill(billToEdit.id, payload);
    } else {
      addBill(payload);
    }
    onClose?.();
  };

  const isOverAllocated = preview.remainingPaise < 0;

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      size="md"
      title={isEditing ? 'Edit bill' : 'Add a bill'}
      subtitle="Split accurately and review every friend’s share before saving"
      footer={
        <ModalFooterActions>
          <Button variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            fullWidth
            disabled={!preview.canSave}
            onClick={handleSubmit}
          >
            {isEditing ? 'Save Changes' : 'Save Bill'}
          </Button>
        </ModalFooterActions>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Section: Expense Details */}
        <div className="space-y-3">
          <p className="text-[11px] font-bold tracking-wider text-[#6B7280] uppercase dark:text-[#A8B0C5]">
            Expense details
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="bill-group"
                className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
              >
                Group
              </label>
              <select
                id="bill-group"
                value={selectedGroup?.id || ''}
                disabled={isEditing}
                onChange={(e) => handleGroupChange(e.target.value)}
                className="orbit-input mt-1.5"
              >
                {state.groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.emoji} {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="bill-paid-by"
                className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
              >
                Paid by
              </label>
              <select
                id="bill-paid-by"
                value={paidBy}
                onChange={(e) => setPaidBy(e.target.value)}
                className="orbit-input mt-1.5"
              >
                {(selectedGroup?.members || []).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id === currentUser.id ? `${m.name} (You)` : m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="bill-title"
                className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
              >
                Expense description
              </label>
              <input
                id="bill-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Dinner at Thalassa"
                className="orbit-input mt-1.5"
              />
            </div>

            <div>
              <label
                htmlFor="bill-amount"
                className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
              >
                Amount
              </label>
              <div className="orbit-input-group mt-1.5">
                <span
                  aria-hidden="true"
                  className="orbit-input-prefix rupee-symbol text-base font-extrabold text-[#5B3BE6] dark:text-[#C4B5FD]"
                >
                  &#8377;
                </span>
                <input
                  id="bill-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={amountRupees}
                  onChange={(e) => setAmountRupees(e.target.value)}
                  placeholder="1200"
                  className="orbit-input-field tabular-nums text-base font-extrabold"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="bill-date"
                className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
              >
                Date
              </label>
              <input
                id="bill-date"
                type="date"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
                className="orbit-input mt-1.5"
              />
            </div>

            <div>
              <label
                htmlFor="bill-note"
                className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
              >
                Notes <span className="font-normal text-[#6B7280] dark:text-[#858FA8]">(optional)</span>
              </label>
              <input
                id="bill-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tip, taxi details, etc."
                className="orbit-input mt-1.5"
              />
            </div>
          </div>
        </div>

        {/* Category Selector */}
        <div>
          <span className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase dark:text-[#A8B0C5]">
            Category
          </span>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold transition-all ${
                  category === cat.id
                    ? 'primary-gradient text-white shadow-[0_6px_14px_rgba(108,76,241,0.25)]'
                    : 'border border-slate-200/75 bg-[#F8F9FD] text-[#6B7280] hover:border-slate-300 hover:bg-white hover:text-[#111827] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#9B83FF]/40 dark:hover:bg-[#283250] dark:hover:text-[#F5F5FC]'
                }`}
              >
                <span aria-hidden="true">{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Split Mode Selector */}
        <div>
          <span className="block text-[11px] font-bold tracking-wider text-[#6B7280] uppercase dark:text-[#A8B0C5]">
            How should this be split?
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {MODE_OPTIONS.map((mode) => {
              const Icon = mode.icon;
              const isSelected = splitMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => handleModeChange(mode.id)}
                  className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? 'border-[#6C4CF1] bg-[#F0ECFF]/85 text-[#5B3BE6] shadow-[0_6px_16px_rgba(108,76,241,0.12)] dark:border-[#9B83FF] dark:bg-[#9B83FF]/18 dark:text-[#F5F5FC] dark:shadow-[0_8px_20px_rgba(128,101,245,0.2)]'
                      : 'border-slate-200/80 bg-white text-[#6B7280] hover:border-slate-300 hover:text-[#111827] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#9B83FF]/35 dark:hover:text-[#F5F5FC]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                        isSelected
                          ? 'bg-[#6C4CF1] text-white dark:bg-[#8065F5]'
                          : 'bg-[#F6F7FB] text-[#6B7280] dark:bg-[#151B30] dark:text-[#A8B0C5]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {isSelected ? (
                      <Check className="h-3.5 w-3.5 text-[#6C4CF1] dark:text-[#9B83FF]" />
                    ) : null}
                  </div>
                  <span className="mt-2 text-xs font-bold">{mode.label}</span>
                  <span className="text-[10px] opacity-80">{mode.hint}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Per-member split inputs */}
        <div className="space-y-2">
          {(selectedGroup?.members || []).map((member) => {
            const isChecked = selectedIds.includes(member.id);
            const computedShare = preview.shares[member.id] || 0;

            return (
              <div
                key={member.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-[#F8F9FD] px-3.5 py-2.5 dark:border-[#303A58] dark:bg-[#202945]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Avatar member={member} size="xs" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#111827] dark:text-[#F5F5FC]">
                      {member.id === currentUser.id
                        ? `${member.name} (You)`
                        : member.name}
                    </p>
                    {preview.amountPaise > 0 && computedShare > 0 ? (
                      <p className="tabular-nums text-[11px] font-semibold text-[#6C4CF1] dark:text-[#9B83FF]">
                        Share: {formatINR(computedShare)}
                      </p>
                    ) : null}
                  </div>
                </div>

                {splitMode === SPLIT_MODES.EQUAL ? (
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleParticipant(member.id)}
                    aria-label={`Include ${member.name}`}
                    className="h-4 w-4 shrink-0 rounded accent-[#6C4CF1] dark:accent-[#9B83FF]"
                  />
                ) : (
                  <div className="flex shrink-0 items-center">
                    {splitMode === SPLIT_MODES.EXACT ? (
                      <div className="flex h-9 w-32 items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors focus-within:border-[#6C4CF1] focus-within:ring-2 focus-within:ring-[#6C4CF1]/15 dark:border-[#303A58] dark:bg-[#151B30] dark:focus-within:border-[#9B83FF] dark:focus-within:ring-[#9B83FF]/20">
                        <span
                          aria-hidden="true"
                          className="rupee-symbol flex shrink-0 items-center justify-center border-r border-slate-200/80 bg-[#F0ECFF]/45 px-2.5 text-xs font-extrabold text-[#5B3BE6] select-none dark:border-[#303A58] dark:bg-[#9B83FF]/15 dark:text-[#C4B5FD]"
                        >
                          &#8377;
                        </span>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          inputMode="decimal"
                          value={customValues[member.id] ?? ''}
                          onChange={(e) =>
                            setCustomValues((prev) => ({
                              ...prev,
                              [member.id]: e.target.value,
                            }))
                          }
                          aria-label={`${member.name} exact amount in rupees`}
                          className="tabular-nums min-w-0 flex-1 bg-transparent px-2.5 py-1 text-right text-sm font-semibold text-[#111827] placeholder:text-[#6B7280] focus:outline-none dark:text-[#F5F5FC] dark:placeholder:text-[#858FA8]"
                        />
                      </div>
                    ) : (
                      <div className="flex h-9 w-28 items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors focus-within:border-[#6C4CF1] focus-within:ring-2 focus-within:ring-[#6C4CF1]/15 dark:border-[#303A58] dark:bg-[#151B30] dark:focus-within:border-[#9B83FF] dark:focus-within:ring-[#9B83FF]/20">
                        <input
                          type="number"
                          min="0"
                          step={splitMode === SPLIT_MODES.SHARES ? '1' : '0.01'}
                          inputMode="decimal"
                          value={customValues[member.id] ?? ''}
                          onChange={(e) =>
                            setCustomValues((prev) => ({
                              ...prev,
                              [member.id]: e.target.value,
                            }))
                          }
                          aria-label={`${member.name} split value`}
                          className="tabular-nums min-w-0 flex-1 bg-transparent px-2.5 py-1 text-right text-sm font-semibold text-[#111827] placeholder:text-[#6B7280] focus:outline-none dark:text-[#F5F5FC] dark:placeholder:text-[#858FA8]"
                        />
                        <span
                          aria-hidden="true"
                          className="flex shrink-0 items-center justify-center border-l border-slate-200/80 bg-[#F8F9FD] px-2.5 text-xs font-bold text-[#6B7280] select-none dark:border-[#303A58] dark:bg-[#283250] dark:text-[#A8B0C5]"
                        >
                          {splitMode === SPLIT_MODES.PERCENT ? '%' : '×'}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Calculation Preview */}
        <div className="rounded-2xl border border-[#6C4CF1]/20 bg-gradient-to-br from-[#F0ECFF]/80 via-[#FAF9FF] to-white p-4 dark:border-[#9B83FF]/30 dark:from-[#9B83FF]/14 dark:via-[#202945] dark:to-[#1B2340]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#111827] dark:text-[#F5F5FC]">
              Live split preview
            </span>
            <span
              className={`text-xs font-bold ${
                preview.validAllocation
                  ? 'text-[#16A34A] dark:text-[#53D6B0]'
                  : isOverAllocated
                  ? 'text-[#EF4444] dark:text-[#FF858E]'
                  : 'text-[#6C4CF1] dark:text-[#9B83FF]'
              }`}
            >
              {preview.statusMessage}
            </span>
          </div>

          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white ring-1 ring-slate-200/70 dark:bg-[#151B30] dark:ring-[#303A58]">
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                preview.validAllocation
                  ? 'bg-[#16A34A] dark:bg-[#53D6B0]'
                  : isOverAllocated
                  ? 'bg-[#EF4444] dark:bg-[#FF858E]'
                  : 'bg-[#6C4CF1] dark:bg-[#9B83FF]'
              }`}
              style={{
                width: `${Math.max(0, Math.min(100, preview.allocatedPercent))}%`,
              }}
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200/60 bg-white/95 px-3 py-2 dark:border-[#303A58] dark:bg-[#151B30]">
              <p className="text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">Total bill</p>
              <p className="tabular-nums font-bold text-[#111827] dark:text-[#F5F5FC]">
                {formatINR(preview.amountPaise)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/60 bg-white/95 px-3 py-2 dark:border-[#303A58] dark:bg-[#151B30]">
              <p className="text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">Participants</p>
              <p className="tabular-nums font-bold text-[#111827] dark:text-[#F5F5FC]">
                {preview.participantCount} people
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/60 bg-white/95 px-3 py-2 dark:border-[#303A58] dark:bg-[#151B30]">
              <p className="text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">Allocated</p>
              <p className="tabular-nums font-bold text-[#111827] dark:text-[#F5F5FC]">
                {formatINR(preview.allocatedPaise)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/60 bg-white/95 px-3 py-2 dark:border-[#303A58] dark:bg-[#151B30]">
              <p className="text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">Remaining</p>
              <p
                className={`tabular-nums font-bold ${
                  preview.remainingPaise === 0
                    ? 'text-[#16A34A] dark:text-[#53D6B0]'
                    : 'text-[#EF4444] dark:text-[#FF858E]'
                }`}
              >
                {formatINR(preview.remainingPaise)}
              </p>
            </div>
          </div>
        </div>
      </form>
    </BottomSheet>
  );
}
