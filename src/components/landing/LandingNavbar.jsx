import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo, Button, ThemeToggle } from '../ui';

const NAV_ITEMS = [
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'product-preview', label: 'Product preview' },
];

export default function LandingNavbar({ isAuthenticated, onNavigateSection }) {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionClick = (id) => {
    setMobileOpen(false);
    onNavigateSection?.(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/75 bg-white/85 shadow-[0_8px_30px_rgba(17,24,39,0.06)] backdrop-blur-xl dark:border-[#303A58] dark:bg-[#151B30]/90 dark:shadow-[0_10px_32px_rgba(0,0,0,0.4)]'
          : 'border-b border-transparent bg-white/55 backdrop-blur-md dark:bg-[#151B30]/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CF1] dark:focus-visible:outline-[#9B83FF]"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Landing navigation"
          className="hidden items-center gap-7 text-sm font-semibold text-[#6B7280] dark:text-[#A8B0C5] md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSectionClick(item.id)}
              className="whitespace-nowrap transition-colors hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6C4CF1] dark:hover:text-[#F5F5FC] dark:focus-visible:outline-[#9B83FF]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex shrink-0">
          <ThemeToggle size="sm" />
          {isAuthenticated ? (
            <Button size="sm" onClick={() => navigate('/app')}>
              Open Dashboard
            </Button>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex min-h-[40px] items-center rounded-xl px-3.5 text-sm font-semibold text-[#111827] whitespace-nowrap transition-colors hover:bg-[#F0ECFF]/70 hover:text-[#6C4CF1] dark:text-[#F5F5FC] dark:hover:bg-[#9B83FF]/15 dark:hover:text-[#9B83FF]"
              >
                Login
              </Link>
              <Button size="sm" onClick={() => navigate('/signup')}>
                Get Started
              </Button>
            </>
          )}
        </div>

        {/* Mobile Actions & Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle size="sm" />
          {isAuthenticated ? (
            <Button size="sm" onClick={() => navigate('/app')}>
              Dashboard
            </Button>
          ) : (
            <Button size="sm" onClick={() => navigate('/signup')}>
              Get Started
            </Button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#111827] transition-colors hover:bg-slate-50 dark:border-[#303A58] dark:bg-[#1B2340] dark:text-[#F5F5FC] dark:hover:bg-[#283250]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200/75 bg-white/95 backdrop-blur-xl dark:border-[#303A58] dark:bg-[#151B30]/95 md:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-sm font-semibold text-[#111827] hover:bg-[#F0ECFF]/70 hover:text-[#6C4CF1] dark:text-[#F5F5FC] dark:hover:bg-[#9B83FF]/15 dark:hover:text-[#9B83FF]"
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3 dark:border-[#303A58]">
                {isAuthenticated ? (
                  <Button
                    fullWidth
                    size="sm"
                    className="col-span-2"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate('/app');
                    }}
                  >
                    Open Dashboard
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="secondary"
                      fullWidth
                      size="sm"
                      onClick={() => {
                        setMobileOpen(false);
                        navigate('/login');
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      variant="primary"
                      fullWidth
                      size="sm"
                      onClick={() => {
                        setMobileOpen(false);
                        navigate('/signup');
                      }}
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
