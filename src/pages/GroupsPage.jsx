import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import { formatINR } from '../utils/currency';
import { Avatar, Button, Card, EmptyState } from '../components/ui';
import CreateGroupModal from '../components/modals/CreateGroupModal';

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

export default function GroupsPage() {
  const navigate = useNavigate();
  const { groupSummaries, searchQuery } = useOrbitSplit();
  const [createOpen, setCreateOpen] = useState(false);

  const query = searchQuery.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!query) return groupSummaries;
    return groupSummaries.filter(
      ({ group }) =>
        group.name.toLowerCase().includes(query) ||
        group.members.some((m) => m.name.toLowerCase().includes(query))
    );
  }, [groupSummaries, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]">
            Groups
          </h1>
          <p className="mt-1 text-sm text-[#6B7280] dark:text-[#A8B0C5]">
            Select any group to view its bills, balances, and suggested transfers
          </p>
        </div>

        <Button
          variant="primary"
          icon={Plus}
          onClick={() => setCreateOpen(true)}
        >
          New Group
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No groups found"
          description="Create a group for your next trip, shared apartment, or dinner."
          actionLabel="Create group"
          onAction={() => setCreateOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ group, bills, balances, myNet }, idx) => {
            const theme = GROUP_THEMES[idx % GROUP_THEMES.length];
            return (
              <Card
                key={group.id}
                staggerIndex={idx}
                onClick={() => navigate(`/app/groups/${group.id}`)}
                className={`group relative overflow-hidden ${theme.card}`}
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
                      <h2 className="truncate text-base font-bold text-[#111827] dark:text-[#F5F5FC]">
                        {group.name}
                      </h2>
                      <p className="text-xs font-medium text-[#6B7280] dark:text-[#A8B0C5]">
                        {group.members.length} members · {bills.length}{' '}
                        {bills.length === 1 ? 'bill' : 'bills'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 -space-x-2">
                    {group.members.slice(0, 4).map((member) => (
                      <Avatar
                        key={member.id}
                        member={member}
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

                  <div className="flex items-center gap-2">
                    <span
                      className={`tabular-nums rounded-xl px-2.5 py-1 text-xs font-bold ${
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
                    <ArrowRight className="h-4 w-4 text-[#6B7280] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-[#6C4CF1] group-hover:opacity-100 dark:text-[#858FA8] dark:group-hover:text-[#9B83FF]" />
                  </div>
                </div>
              </Card>
            );
          })}

          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="flex min-h-[168px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300/90 bg-white/65 p-6 text-center transition-all hover:border-[#6C4CF1] hover:bg-white hover:shadow-[0_12px_30px_rgba(108,76,241,0.1)] dark:border-[#303A58] dark:bg-[#1B2340]/60 dark:hover:border-[#9B83FF] dark:hover:bg-[#202945] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0ECFF] text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#9B83FF]">
              <Plus className="h-5 w-5" />
            </span>
            <span className="text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
              Create new group
            </span>
            <span className="text-xs text-[#6B7280] dark:text-[#A8B0C5]">
              Trips, roommates, or weekend plans
            </span>
          </button>
        </div>
      )}

      <CreateGroupModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
}
