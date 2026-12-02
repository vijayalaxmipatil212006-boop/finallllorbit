import { useEffect, useState } from 'react';
import {
  Monitor,
  Moon,
  QrCode,
  RotateCcw,
  Save,
  ShieldCheck,
  Smartphone,
  Sun,
} from 'lucide-react';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import { useTheme } from '../context/ThemeContext';
import { getInitials } from '../utils/currency';
import { Avatar, Button, Card, ConfirmDialog } from '../components/ui';

const THEME_OPTIONS = [
  { id: 'light', label: 'Light', hint: 'Clean daylight', icon: Sun },
  { id: 'dark', label: 'Dark', hint: 'Deep navy glow', icon: Moon },
  { id: 'system', label: 'System', hint: 'Match device', icon: Monitor },
];

export default function ProfilePage() {
  const { currentUser, authUser, state, overallMetrics, updateCurrentUser, resetDemo } =
    useOrbitSplit();
  const { themePreference, resolvedTheme, setTheme } = useTheme();

  const [name, setName] = useState(currentUser.name || 'Santosh');
  const [upiId, setUpiId] = useState(currentUser.upiId || '');
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    setName(currentUser.name || 'Santosh');
    setUpiId(currentUser.upiId || '');
  }, [currentUser.name, currentUser.upiId]);

  const handleSave = (e) => {
    e.preventDefault();
    updateCurrentUser({ name, upiId });
  };

  const handleConfirmReset = () => {
    resetDemo();
    setConfirmOpen(false);
  };

  const previewMember = {
    ...currentUser,
    name: name.trim() || 'Santosh',
    initials: getInitials(name.trim() || 'Santosh'),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]">
          Profile
        </h1>
        <p className="mt-1 text-sm text-[#6B7280] dark:text-[#A8B0C5]">
          Manage your display name, UPI ID, and appearance preferences
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Profile Identity & Settings Form */}
        <Card variant="elevated" noPadding staggerIndex={0} className="overflow-hidden lg:col-span-7">
          {/* A. Gradient banner */}
          <div className="relative z-0 h-20 overflow-hidden bg-gradient-to-r from-[#6C4CF1] via-[#7E5DF8] to-[#8F6BFF]">
            <svg
              viewBox="0 0 360 80"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            >
              <circle cx="300" cy="40" r="66" stroke="white" strokeDasharray="5 5" strokeWidth="1.5" />
              <circle cx="300" cy="40" r="38" stroke="white" strokeWidth="1.5" />
              <circle cx="64" cy="14" r="30" stroke="white" strokeDasharray="4 4" strokeWidth="1.25" />
            </svg>
          </div>

          <div className="relative z-10 px-6 pt-5 pb-6">
            {/* B. Profile identity */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar
                member={previewMember}
                size="xl"
                highlight
                className="shrink-0 ring-4 ring-[#F0ECFF] dark:ring-[#9B83FF]/25"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="break-words text-xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]">
                  {previewMember.name}
                </h2>
                <p className="break-all text-sm font-medium text-[#4B5563] dark:text-[#A8B0C5]">
                  {authUser?.email || 'Account active'}
                </p>
                {upiId.trim() ? (
                  <p className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-[#F0ECFF]/80 px-2.5 py-1 text-xs font-semibold text-[#5B3BE6] dark:bg-[#9B83FF]/18 dark:text-[#C4B5FD]">
                    <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{upiId.trim()}</span>
                  </p>
                ) : null}
              </div>
            </div>

            {/* C. Profile statistics */}
            <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-slate-200/70 bg-[#F8F9FD] p-3.5 text-center dark:border-[#303A58] dark:bg-[#202945]">
              <div>
                <p className="tabular-nums text-lg font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  {state.groups.length}
                </p>
                <p className="text-[11px] font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
                  Active groups
                </p>
              </div>
              <div className="border-x border-slate-200/80 dark:border-[#303A58]">
                <p className="tabular-nums text-lg font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  {state.bills.length}
                </p>
                <p className="text-[11px] font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
                  Bills logged
                </p>
              </div>
              <div>
                <p className="tabular-nums text-lg font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                  {overallMetrics.simplifiedPaymentsCount}
                </p>
                <p className="text-[11px] font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
                  Pending transfers
                </p>
              </div>
            </div>

            {/* D. Profile form */}
            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-xs font-bold tracking-wide text-[#111827] dark:text-[#F5F5FC]"
                >
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Santosh"
                  maxLength={36}
                  className="orbit-input mt-1.5"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-upi"
                  className="block text-xs font-bold tracking-wide text-[#111827] dark:text-[#F5F5FC]"
                >
                  UPI ID
                </label>
                <div className="orbit-input-group mt-1.5">
                  <span
                    aria-hidden="true"
                    className="orbit-input-prefix text-[#6B7280] dark:text-[#A8B0C5]"
                  >
                    <Smartphone className="h-4 w-4" />
                  </span>
                  <input
                    id="profile-upi"
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="santosh@okaxis"
                    maxLength={64}
                    className="orbit-input-field"
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#6B7280] dark:text-[#858FA8]">
                  Used when friends generate QR codes or tap Pay via UPI to settle with you.
                </p>
              </div>

              <div className="pt-1">
                <Button type="submit" variant="primary" icon={Save}>
                  Save changes
                </Button>
              </div>
            </form>
          </div>
        </Card>

        {/* Right: Appearance, UPI Card Preview & Sample Data Management */}
        <div className="space-y-6 lg:col-span-5">
          {/* Theme Preference Selector */}
          <Card variant="elevated" staggerIndex={1}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  Appearance
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                  Choose Light, Dark, or match your device settings
                </p>
              </div>
              <span className="rounded-lg bg-[#F0ECFF] px-2.5 py-1 text-[11px] font-bold text-[#5B3BE6] capitalize dark:bg-[#9B83FF]/18 dark:text-[#C4B5FD]">
                {resolvedTheme} active
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Theme preference"
              className="mt-4 grid grid-cols-3 gap-2.5"
            >
              {THEME_OPTIONS.map((option) => {
                const Icon = option.icon;
                const selected = themePreference === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setTheme(option.id)}
                    className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 text-center transition-all ${
                      selected
                        ? 'border-[#6C4CF1] bg-[#F0ECFF]/85 text-[#5B3BE6] shadow-xs dark:border-[#9B83FF] dark:bg-[#9B83FF]/20 dark:text-[#F5F5FC]'
                        : 'border-slate-200/80 bg-[#F8F9FD] text-[#6B7280] hover:border-slate-300 hover:text-[#111827] dark:border-[#303A58] dark:bg-[#202945] dark:text-[#A8B0C5] dark:hover:border-[#414F75] dark:hover:text-[#F5F5FC]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        selected ? 'text-[#6C4CF1] dark:text-[#9B83FF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold">{option.label}</span>
                    <span className="text-[10px] opacity-80">{option.hint}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card variant="violet" staggerIndex={2}>
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6C4CF1] shadow-2xs ring-1 ring-[#6C4CF1]/15 dark:bg-[#202945] dark:text-[#9B83FF] dark:ring-[#9B83FF]/25">
                <QrCode className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  Friend Payment Preview
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                  How your identity appears on Settle Up cards
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#6C4CF1]/15 bg-white p-4 shadow-xs dark:border-[#9B83FF]/25 dark:bg-[#202945]">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar member={previewMember} size="md" highlight />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                    {previewMember.name}
                  </p>
                  <p className="truncate text-xs font-medium text-[#6C4CF1] dark:text-[#9B83FF]">
                    {upiId.trim() || 'No UPI ID set yet'}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#16A34A] dark:bg-[#53D6B0]/15 dark:text-[#53D6B0]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Ready
              </span>
            </div>
          </Card>

          <Card variant="elevated" staggerIndex={3}>
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F9FD] text-[#6B7280] ring-1 ring-slate-200/80 dark:bg-[#202945] dark:text-[#A8B0C5] dark:ring-[#303A58]">
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[#111827] dark:text-[#F5F5FC]">
                  Sample Trip Data
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
                  Want a fresh start? Restore the sample Goa Trip and Flat 402
                  groups with clean bills and balanced settlements.
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-[#303A58]">
              <Button
                variant="secondary"
                fullWidth
                icon={RotateCcw}
                onClick={() => setConfirmOpen(true)}
              >
                Reset sample data
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Reset sample trips & bills?"
        description="This restores the default Goa Trip and Flat 402 groups and replaces your current bill edits."
        confirmLabel="Reset data"
        cancelLabel="Cancel"
        confirmVariant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
