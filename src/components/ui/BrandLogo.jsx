export default function BrandLogo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 24 : 28;
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="orbitLogoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6C4CF1" />
            <stop offset="1" stopColor="#8F6BFF" />
          </linearGradient>
        </defs>
        <rect
          width="28"
          height="28"
          rx="8"
          fill={light ? 'rgba(255,255,255,0.22)' : 'url(#orbitLogoGrad)'}
        />
        <circle cx="14" cy="14" r="6.5" stroke="white" strokeWidth="2" strokeDasharray="14 6" />
        <circle cx="19" cy="9.5" r="2.2" fill="white" />
      </svg>
      <span
        className={`font-extrabold tracking-tight whitespace-nowrap ${textSize} ${
          light ? 'text-white' : 'text-[#111827] dark:text-[#F5F5FC]'
        }`}
      >
        OrbitSplit
      </span>
    </span>
  );
}
