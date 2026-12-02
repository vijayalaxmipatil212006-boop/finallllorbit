const inrWholeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Convert a rupee number or string to integer paise.
 */
export function rupeesToPaise(rupees) {
  const numeric = typeof rupees === 'string' ? parseFloat(rupees) : Number(rupees);
  if (!Number.isFinite(numeric)) return 0;
  return Math.round(numeric * 100);
}

/**
 * Convert integer paise to rupee float.
 */
export function paiseToRupees(paise) {
  return Math.round(paise) / 100;
}

/**
 * Format integer paise using Indian rupee formatting.
 * Shows decimals only when paise are non-zero unless alwaysShowPaise is true.
 */
export function formatINR(paise, { alwaysShowPaise = false, absolute = false } = {}) {
  const safePaise = Math.round(Number(paise) || 0);
  const targetPaise = absolute ? Math.abs(safePaise) : safePaise;
  const rupees = targetPaise / 100;
  const hasFractionalPaise = targetPaise % 100 !== 0;

  if (alwaysShowPaise || hasFractionalPaise) {
    return inrDecimalFormatter.format(rupees);
  }
  return inrWholeFormatter.format(rupees);
}

/**
 * Derive 1-2 clean uppercase initials from a display name.
 */
export function getInitials(name) {
  const cleaned = String(name || '').trim();
  if (!cleaned) return 'YO';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
