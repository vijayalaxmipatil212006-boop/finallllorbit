import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Receipt,
  Search,
  User,
  Users,
  X,
} from 'lucide-react';
import { useOrbitSplit } from '../../context/OrbitSplitContext';
import { formatPaymentHeadline } from '../../utils/calculations';
import { formatINR } from '../../utils/currency';
import { Avatar, BrandLogo, Button, ThemeToggle } from '../ui';

const SIDEBAR_LINKS = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/groups', label: 'Groups', icon: Users },
  { to: '/app/bills', label: 'Bills', icon: Receipt },
  { to: '/app/settle', label: 'Settle Up', icon: ArrowLeftRight },
  { to: '/app/profile', label: 'Profile', icon: User },
];

const MOBILE_BOTTOM_LINKS = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/groups', label: 'Groups', icon: Users },
  { to: '/app/settle', label: 'Settle Up', icon: ArrowLeftRight },
  { to: '/app/profile', label: 'Profile', icon: User },
];

function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading workspace">
      <div className="skeleton-shimmer h-10 w-64 rounded-xl" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="skeleton-shimmer h-28 rounded-2xl" />
        <div className="skeleton-shimmer h-28 rounded-2xl" />
        <div className="skeleton-shimmer h-28 rounded-2xl" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="skeleton-shimmer h-80 rounded-2xl lg:col-span-8" />
        <div className="skeleton-shimmer h-80 rounded-2xl lg:col-span-4" />
      </div>
    </div>
  );
}

export default function AppLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const {
    currentUser,
    isHydrating,
    searchQuery,
    setSearchQuery,
    overallMetrics,
    state,
    logout,
  } = useOrbitSplit();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  // Close mobile drawer on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  // Close notification popover on outside click
  useEffect(() => {
    if (!notifOpen) return undefined;
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, [notifOpen]);

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const pendingPayments = overallMetrics.allPayments.filter(
    (p) => p.fromId === state.currentUserId || p.toId === state.currentUserId
  );

  return (
    <div className="orbit-mesh-bg flex min-h-screen w-full text-[#111827] dark:text-[#F5F5FC]">
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-slate-200/75 bg-white/85 backdrop-blur-md transition-[width,background-color,border-color] duration-200 md:sticky md:top-0 md:flex md:h-screen dark:border-[#303A58] dark:bg-[#151B30]/95 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div
          className={`flex h-16 items-center border-b border-slate-100/90 px-4 dark:border-[#303A58] ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <button
            type="button"
            onClick={() => navigate('/app')}
            className="flex items-center focus-visible:outline-2 focus-visible:outline-[#6C4CF1] dark:focus-visible:outline-[#9B83FF]"
            aria-label="OrbitSplit Dashboard"
          >
            {collapsed ? (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="orbitCompactGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6C4CF1" />
                    <stop offset="1" stopColor="#8F6BFF" />
                  </linearGradient>
                </defs>
                <rect width="28" height="28" rx="8" fill="url(#orbitCompactGrad)" />
                <circle cx="14" cy="14" r="6.5" stroke="white" strokeWidth="2" strokeDasharray="14 6" />
                <circle cx="19" cy="9.5" r="2.2" fill="white" />
              </svg>
            ) : (
              <BrandLogo />
            )}
          </button>

          {!collapsed ? (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="hidden h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-slate-100 hover:text-[#111827] md:inline-flex dark:text-[#A8B0C5] dark:hover:bg-[#202945] dark:hover:text-[#F5F5FC]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <nav className="flex-1 space-y-1.5 px-3 py-5" aria-label="Sidebar navigation">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className="relative flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#6C4CF1] dark:focus-visible:outline-[#9B83FF]"
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="sidebar-active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-xl border border-[#6C4CF1]/15 bg-[#F0ECFF]/85 shadow-2xs dark:border-[#9B83FF]/30 dark:bg-[#9B83FF]/16"
                      />
                    ) : null}
                    <Icon
                      className={`relative z-10 h-5 w-5 shrink-0 ${
                        isActive
                          ? 'text-[#6C4CF1] dark:text-[#9B83FF]'
                          : 'text-[#6B7280] dark:text-[#A8B0C5]'
                      }`}
                      aria-hidden="true"
                    />
                    {!collapsed ? (
                      <span
                        className={`relative z-10 whitespace-nowrap ${
                          isActive
                            ? 'text-[#5B3BE6] dark:text-[#F5F5FC]'
                            : 'text-[#6B7280] dark:text-[#A8B0C5]'
                        }`}
                      >
                        {item.label}
                      </span>
                    ) : null}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-3 dark:border-[#303A58]">
          {collapsed ? (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              className="mb-2 flex min-h-[44px] w-full items-center justify-center rounded-xl text-[#6B7280] hover:bg-slate-100 hover:text-[#111827] dark:text-[#A8B0C5] dark:hover:bg-[#202945] dark:hover:text-[#F5F5FC]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? 'Logout' : undefined}
            className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#6B7280] transition-colors hover:bg-[#EF4444]/10 hover:text-[#EF4444] dark:text-[#A8B0C5] dark:hover:bg-[#FF858E]/15 dark:hover:text-[#FF858E] ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed ? <span>Logout</span> : null}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200/70 bg-white/75 px-4 backdrop-blur-xl transition-colors duration-200 sm:px-6 lg:px-8 dark:border-[#303A58] dark:bg-[#151B30]/90">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#111827] hover:bg-slate-100 md:hidden dark:text-[#F5F5FC] dark:hover:bg-[#202945]"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280] dark:text-[#858FA8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bills or groups..."
                aria-label="Search bills or groups"
                className="min-h-[40px] w-full rounded-xl border border-slate-200/80 bg-[#F8F9FD]/90 pr-3.5 pl-10 text-sm font-medium text-[#111827] placeholder:text-[#6B7280]/70 transition-all focus:border-[#6C4CF1] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#6C4CF1]/12 dark:border-[#303A58] dark:bg-[#101426] dark:text-[#F5F5FC] dark:placeholder:text-[#858FA8] dark:focus:border-[#9B83FF] dark:focus:bg-[#1B2340] dark:focus:ring-[#9B83FF]/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <ThemeToggle />

            {/* Notifications bell */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="Notifications"
                className="relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#6B7280] transition-colors hover:bg-slate-100 hover:text-[#111827] dark:text-[#A8B0C5] dark:hover:bg-[#202945] dark:hover:text-[#F5F5FC]"
              >
                <Bell className="h-5 w-5" />
                {pendingPayments.length > 0 ? (
                  <span className="absolute top-2.5 right-2.5 flex h-2 w-2 rounded-full bg-[#6C4CF1] dark:bg-[#9B83FF]" />
                ) : null}
              </button>

              <AnimatePresence>
                {notifOpen ? (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-2 w-80 rounded-2xl bg-white p-4 shadow-[0_18px_48px_rgba(17,24,39,0.16)] ring-1 ring-slate-200/70 dark:bg-[#202945] dark:shadow-[0_22px_54px_rgba(4,6,15,0.68)] dark:ring-[#303A58]"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-[#303A58]">
                      <h3 className="text-sm font-bold text-[#111827] dark:text-[#F5F5FC]">
                        Pending settle-ups
                      </h3>
                      <span className="text-xs font-semibold text-[#6C4CF1] dark:text-[#9B83FF]">
                        {pendingPayments.length} updates
                      </span>
                    </div>

                    {pendingPayments.length === 0 ? (
                      <p className="py-5 text-center text-xs text-[#6B7280] dark:text-[#A8B0C5]">
                        All your group balances are settled.
                      </p>
                    ) : (
                      <div className="mt-2 space-y-2">
                        {pendingPayments.slice(0, 4).map((p, idx) => (
                          <button
                            key={`${p.groupId}-${p.fromId}-${p.toId}-${idx}`}
                            type="button"
                            onClick={() => {
                              setNotifOpen(false);
                              navigate('/app/settle');
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-[#F6F7FB] dark:hover:bg-[#283250]"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#111827] dark:text-[#F5F5FC]">
                                {formatPaymentHeadline({
                                  fromId: p.fromId,
                                  toId: p.toId,
                                  fromName: p.fromMember?.name || 'Friend',
                                  toName: p.toMember?.name || 'Friend',
                                  currentUserId: state.currentUserId,
                                })}
                              </p>
                              <p className="truncate text-[11px] text-[#6B7280] dark:text-[#A8B0C5]">
                                {p.groupEmoji} {p.groupName}
                              </p>
                            </div>
                            <span className="tabular-nums text-xs font-extrabold text-[#6C4CF1] dark:text-[#9B83FF]">
                              {formatINR(p.amount)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 border-t border-slate-100 pt-2 dark:border-[#303A58]">
                      <Button
                        size="sm"
                        variant="subtle"
                        fullWidth
                        onClick={() => {
                          setNotifOpen(false);
                          navigate('/app/settle');
                        }}
                      >
                        Go to Settle Up
                      </Button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* User Avatar button */}
            <button
              type="button"
              onClick={() => navigate('/app/profile')}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:bg-slate-100 dark:hover:bg-[#202945]"
            >
              <Avatar member={currentUser} size="sm" />
              <span className="hidden text-sm font-semibold text-[#111827] sm:inline dark:text-[#F5F5FC]">
                {currentUser.name}
              </span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-10 lg:px-8">
          {isHydrating ? <DashboardSkeleton /> : children}
        </main>
      </div>

      {/* Mobile Hamburger Slide-Out Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#111827]/45 backdrop-blur-xs dark:bg-[#080B16]/70"
            />
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { x: '-100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative z-10 flex h-full w-72 flex-col bg-white p-4 shadow-2xl dark:border-r dark:border-[#303A58] dark:bg-[#151B30]"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-[#303A58]">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-[#6B7280] hover:bg-slate-100 dark:text-[#A8B0C5] dark:hover:bg-[#202945]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-4 flex-1 space-y-1.5">
                {SIDEBAR_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                          isActive
                            ? 'bg-[#6C4CF1]/10 text-[#6C4CF1] dark:bg-[#9B83FF]/18 dark:text-[#F5F5FC]'
                            : 'text-[#6B7280] hover:bg-slate-100 hover:text-[#111827] dark:text-[#A8B0C5] dark:hover:bg-[#202945] dark:hover:text-[#F5F5FC]'
                        }`
                      }
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#EF4444] hover:bg-[#EF4444]/10 dark:text-[#FF858E] dark:hover:bg-[#FF858E]/15"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-colors duration-200 md:hidden dark:border-[#303A58] dark:bg-[#151B30]/95"
      >
        <div className="grid grid-cols-4 items-center">
          {MOBILE_BOTTOM_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1"
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="mobile-nav-underline"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 450, damping: 32 }
                        }
                        className="absolute top-0 h-[3px] w-8 rounded-full bg-[#6C4CF1] dark:bg-[#9B83FF]"
                      />
                    ) : null}
                    <Icon
                      className={`h-5 w-5 ${
                        isActive
                          ? 'text-[#6C4CF1] dark:text-[#9B83FF]'
                          : 'text-[#6B7280] dark:text-[#A8B0C5]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-[11px] leading-none whitespace-nowrap ${
                        isActive
                          ? 'font-bold text-[#6C4CF1] dark:text-[#9B83FF]'
                          : 'font-medium text-[#6B7280] dark:text-[#A8B0C5]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
