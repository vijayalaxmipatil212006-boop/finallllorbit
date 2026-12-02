import { useEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import { formatINR } from '../../utils/currency';

export default function AmountText({
  paise = 0,
  tone = 'inherit',
  showSign = false,
  absolute = false,
  alwaysShowPaise = false,
  className = '',
}) {
  const targetPaise = Math.round(Number(paise) || 0);
  const shouldReduceMotion = useReducedMotion();
  const [displayPaise, setDisplayPaise] = useState(targetPaise);
  const previousRef = useRef(targetPaise);

  useEffect(() => {
    if (shouldReduceMotion) {
      previousRef.current = targetPaise;
      setDisplayPaise(targetPaise);
      return;
    }

    const from = previousRef.current;
    if (from === targetPaise) {
      setDisplayPaise(targetPaise);
      return;
    }

    const controls = animate(from, targetPaise, {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayPaise(Math.round(latest));
      },
      onComplete: () => {
        previousRef.current = targetPaise;
        setDisplayPaise(targetPaise);
      },
    });

    return () => {
      controls.stop();
      previousRef.current = targetPaise;
    };
  }, [targetPaise, shouldReduceMotion]);

  const resolvedTone = (() => {
    if (tone !== 'auto') return tone;
    if (targetPaise > 0) return 'positive';
    if (targetPaise < 0) return 'negative';
    return 'neutral';
  })();

  const toneClass =
    resolvedTone === 'positive'
      ? 'text-[#16A34A] dark:text-[#53D6B0]'
      : resolvedTone === 'negative'
      ? 'text-[#EF4444] dark:text-[#FF858E]'
      : resolvedTone === 'neutral'
      ? 'text-[#111827] dark:text-[#F5F5FC]'
      : '';

  const formatted = formatINR(displayPaise, {
    alwaysShowPaise,
    absolute: absolute || showSign,
  });

  const signPrefix =
    showSign && displayPaise !== 0 ? (displayPaise > 0 ? '+' : '-') : '';

  return (
    <span className={`tabular-nums tracking-tight ${toneClass} ${className}`}>
      {signPrefix}
      {formatted}
    </span>
  );
}
