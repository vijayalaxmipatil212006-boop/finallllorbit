import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { BrandLogo, Button } from '../ui';

export default function FinalCtaAndFooter({
  isAuthenticated,
  onTryDemo,
  demoLoading,
  onNavigateSection,
}) {
  const navigate = useNavigate();

  return (
    <>
      {/* 9. Final Call To Action */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[34px] border border-transparent bg-gradient-to-br from-[#17182B] via-[#3A278F] to-[#6C4CF1] px-6 py-14 text-center text-white shadow-[0_28px_68px_rgba(23,24,43,0.28)] dark:border-[#9B83FF]/30 dark:from-[#151B30] dark:via-[#2F2178] dark:to-[#6C4CF1] dark:shadow-[0_28px_72px_rgba(0,0,0,0.5)] sm:px-12 sm:py-20">
          {/* Large subtle orbital background SVG */}
          <svg
            viewBox="0 0 800 360"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <g className="orbit-spin-slow" style={{ transformOrigin: '400px 180px' }}>
              <ellipse
                cx="400"
                cy="180"
                rx="320"
                ry="140"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
                strokeDasharray="8 8"
              />
              <circle cx="148" cy="96" r="5" fill="#86EFAC" />
              <circle cx="652" cy="264" r="5" fill="#DDD5FE" />
            </g>
            <ellipse
              cx="400"
              cy="180"
              rx="220"
              ry="96"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2
              className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.14]"
              style={{ textWrap: 'balance' }}
            >
              Good friendships shouldn't come with confusing bills.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Bring everyone together, track shared expenses and settle up without
              the awkward calculations.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                icon={ArrowRight}
                onClick={() => navigate(isAuthenticated ? '/app' : '/signup')}
                className="w-full sm:w-auto"
              >
                {isAuthenticated ? 'Open Dashboard' : 'Start Splitting for Free'}
              </Button>
              <button
                type="button"
                disabled={demoLoading}
                onClick={onTryDemo}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:bg-white/20 active:scale-[0.97] disabled:opacity-60 sm:w-auto"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{demoLoading ? 'Opening Demo...' : 'Explore the Demo'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-[#303A58] dark:bg-[#151B30]/95">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="space-y-2">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center"
            >
              <BrandLogo size="sm" />
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-[#6B7280] dark:text-[#A8B0C5]">
              OrbitSplit — Where Every Expense Finds Its Balance. Split bills.
              Settle fast. Stay friends.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#6B7280] dark:text-[#A8B0C5]">
            <button
              type="button"
              onClick={() => onNavigateSection?.('features')}
              className="transition-colors hover:text-[#17182B] dark:hover:text-[#F5F5FC]"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection?.('how-it-works')}
              className="transition-colors hover:text-[#17182B] dark:hover:text-[#F5F5FC]"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection?.('product-preview')}
              className="transition-colors hover:text-[#17182B] dark:hover:text-[#F5F5FC]"
            >
              Product preview
            </button>
            <Link to="/login" className="transition-colors hover:text-[#17182B] dark:hover:text-[#F5F5FC]">
              Login
            </Link>
            <Link to="/signup" className="transition-colors hover:text-[#17182B] dark:hover:text-[#F5F5FC]">
              Sign up
            </Link>
            <Link
              to="/app"
              className="font-bold text-[#6C4CF1] transition-colors hover:text-[#5B3BE6] dark:text-[#9B83FF] dark:hover:text-[#C4B5FD]"
            >
              Open App
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-100 px-4 py-4 text-center text-xs text-[#6B7280] dark:border-[#303A58] dark:text-[#858FA8] sm:px-6 lg:px-8">
          © {new Date().getFullYear()} OrbitSplit. All rights reserved.
        </div>
      </footer>
    </>
  );
}
