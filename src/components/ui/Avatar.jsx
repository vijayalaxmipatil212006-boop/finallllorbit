import { getInitials } from '../../utils/currency';

const SIZE_MAP = {
  xs: 'h-7 w-7 text-[11px]',
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-[72px] w-[72px] text-xl',
};

export default function Avatar({
  member,
  name,
  initials,
  color,
  size = 'md',
  highlight = false,
  badge = null,
  className = '',
}) {
  const displayName = member?.name || name || 'You';
  const displayInitials = member?.initials || initials || getInitials(displayName);
  const bgColor = member?.color || color || '#6C4CF1';
  const sizeClasses = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white select-none ${sizeClasses} ${
        highlight
          ? 'ring-2 ring-[#6C4CF1] ring-offset-2 ring-offset-[#F6F7FB] dark:ring-[#9B83FF] dark:ring-offset-[#101426]'
          : ''
      } ${className}`}
      style={{ backgroundColor: bgColor }}
      aria-label={displayName}
      title={displayName}
    >
      <span>{displayInitials}</span>
      {badge ? (
        <span
          className="absolute -right-0.5 -bottom-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] shadow-sm dark:bg-[#202945]"
          aria-hidden="true"
        >
          {badge}
        </span>
      ) : null}
    </div>
  );
}
