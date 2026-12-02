import { useMemo, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import { CATEGORIES, formatSplitModeLabel, getCategoryMeta } from '../utils/calculations';
import { formatINR } from '../utils/currency';
import { AmountText, Button, Card, EmptyState } from '../components/ui';
import QuickAddBillModal from '../components/modals/QuickAddBillModal';

export default function BillsPage() {
  const { state, searchQuery, deleteBill } = useOrbitSplit();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [addBillOpen, setAddBillOpen] = useState(false);
  const [billToEdit, setBillToEdit] = useState(null);

  const query = searchQuery.trim().toLowerCase();

  const filteredBills = useMemo(() => {
    return [...state.bills]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .map((bill) => {
        const group = state.groups.find((g) => g.id === bill.groupId);
        const payer = group?.members.find((m) => m.id === bill.paidBy);
        const myShare = bill.shares?.[state.currentUserId] || 0;
        return { bill, group, payer, myShare };
      })
      .filter(({ bill, group, payer }) => {
        if (selectedCategory !== 'all' && bill.category !== selectedCategory) {
          return false;
        }
        if (!query) return true;
        return (
          bill.title.toLowerCase().includes(query) ||
          group?.name.toLowerCase().includes(query) ||
          payer?.name.toLowerCase().includes(query)
        );
      });
  }, [state.bills, state.groups, state.currentUserId, selectedCategory, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]">
            Bills
          </h1>
          <p className="mt-1 text-sm text-[#6B7280] dark:text-[#A8B0C5]">
            Every shared expense across your groups
          </p>
        </div>

        <Button
          variant="primary"
          icon={Plus}
          onClick={() => {
            setBillToEdit(null);
            setAddBillOpen(true);
          }}
        >
          Add bill
        </Button>
      </div>

      {/* Category filter bar */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold transition-all ${
            selectedCategory === 'all'
              ? 'primary-gradient text-white shadow-[0_6px_14px_rgba(108,76,241,0.24)]'
              : 'border border-slate-200/80 bg-white text-[#6B7280] hover:border-slate-300 hover:text-[#111827] dark:border-[#303A58] dark:bg-[#1B2340] dark:text-[#A8B0C5] dark:hover:border-[#414F75] dark:hover:text-[#F5F5FC]'
          }`}
        >
          All ({state.bills.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-all ${
              selectedCategory === cat.id
                ? 'primary-gradient text-white shadow-[0_6px_14px_rgba(108,76,241,0.24)]'
                : 'border border-slate-200/80 bg-white text-[#6B7280] hover:border-slate-300 hover:text-[#111827] dark:border-[#303A58] dark:bg-[#1B2340] dark:text-[#A8B0C5] dark:hover:border-[#414F75] dark:hover:text-[#F5F5FC]'
            }`}
          >
            <span aria-hidden="true">{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {filteredBills.length === 0 ? (
        <EmptyState
          title="No bills match this filter"
          description="Try switching categories or log a new expense."
          actionLabel="Add a bill"
          onAction={() => {
            setBillToEdit(null);
            setAddBillOpen(true);
          }}
        />
      ) : (
        <Card variant="elevated" noPadding staggerIndex={0}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-bold tracking-wide text-[#6B7280] dark:border-[#303A58] dark:bg-[#202945]/90 dark:text-[#858FA8]">
                  <th className="py-3.5 pr-3 pl-5">EXPENSE</th>
                  <th className="px-3 py-3.5">GROUP</th>
                  <th className="px-3 py-3.5">PAID BY</th>
                  <th className="px-3 py-3.5 text-right">TOTAL</th>
                  <th className="px-3 py-3.5 text-right">YOUR SHARE</th>
                  <th className="px-3 py-3.5 text-right">DATE</th>
                  <th className="py-3.5 pr-5 pl-3 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm dark:divide-[#303A58]">
                {filteredBills.map(({ bill, group, payer, myShare }) => {
                  const cat = getCategoryMeta(bill.category);
                  const dateLabel = new Intl.DateTimeFormat('en-IN', {
                    day: 'numeric',
                    month: 'short',
                  }).format(new Date(bill.date));

                  return (
                    <tr
                      key={bill.id}
                      className="transition-colors hover:bg-[#F0ECFF]/35 dark:hover:bg-[#283250]/60"
                    >
                      <td className="py-4 pr-3 pl-5">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base ring-1 ${cat.tintBg} ${cat.tintBorder}`}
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
                      <td className="px-3 py-4 text-xs font-semibold text-[#6B7280] whitespace-nowrap dark:text-[#A8B0C5]">
                        {group?.emoji} {group?.name}
                      </td>
                      <td className="px-3 py-4 text-xs font-semibold text-[#111827] whitespace-nowrap dark:text-[#F5F5FC]">
                        {payer?.id === state.currentUserId
                          ? `${payer?.name} (You)`
                          : payer?.name || 'Friend'}
                      </td>
                      <td className="px-3 py-4 text-right whitespace-nowrap">
                        <AmountText
                          paise={bill.amount}
                          tone="neutral"
                          className="font-extrabold"
                        />
                      </td>
                      <td className="tabular-nums px-3 py-4 text-right text-xs font-bold text-[#6C4CF1] whitespace-nowrap dark:text-[#9B83FF]">
                        {myShare > 0 ? formatINR(myShare) : '—'}
                      </td>
                      <td className="px-3 py-4 text-right text-xs text-[#6B7280] whitespace-nowrap dark:text-[#858FA8]">
                        {dateLabel}
                      </td>
                      <td className="py-4 pr-5 pl-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setBillToEdit(bill);
                              setAddBillOpen(true);
                            }}
                            aria-label={`Edit ${bill.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/70 bg-[#F8F9FD] text-[#6B7280] transition-colors hover:border-[#6C4CF1]/25 hover:bg-[#F0ECFF] hover:text-[#6C4CF1] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#9B83FF]/35 dark:hover:bg-[#9B83FF]/18 dark:hover:text-[#9B83FF]"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteBill(bill.id)}
                            aria-label={`Delete ${bill.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/70 bg-[#F8F9FD] text-[#6B7280] transition-colors hover:border-[#EF4444]/25 hover:bg-[#EF4444]/10 hover:text-[#EF4444] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#FF858E]/35 dark:hover:bg-[#FF858E]/15 dark:hover:text-[#FF858E]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <QuickAddBillModal
        open={addBillOpen}
        onClose={() => {
          setAddBillOpen(false);
          setBillToEdit(null);
        }}
        billToEdit={billToEdit}
      />
    </div>
  );
}
