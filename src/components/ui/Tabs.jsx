import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Tabs({ tabs = [], activeTab, onChange, className = '' }) {
  const layoutGroupId = useId();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      className={`flex items-center border-b border-slate-200/80 dark:border-[#303A58] ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative flex min-h-[44px] flex-1 items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6C4CF1] dark:focus-visible:outline-[#9B83FF] ${
              isActive
                ? 'text-[#6C4CF1] dark:text-[#9B83FF]'
                : 'text-[#6B7280] hover:text-[#111827] dark:text-[#A8B0C5] dark:hover:text-[#F5F5FC]'
            }`}
          >
            {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
            <span>{tab.label}</span>
            {isActive ? (
              <motion.span
                layoutId={`tab-underline-${layoutGroupId}`}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 450, damping: 34 }
                }
                className="absolute right-3 bottom-0 left-3 h-[2.5px] rounded-full bg-[#6C4CF1] dark:bg-[#9B83FF]"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
