import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroStatItem, portfolioData } from '../data/portfolioData';

const formatStat = (num: number, decimals = 0, suffix = '') => {
  const formatted = decimals > 0 ? num.toFixed(decimals) : Math.round(num).toString();
  return `${formatted}${suffix}`;
};

// Syne places 3, 4, 5, 7, 9 as descending oldstyle numerals; offset them so all digits align on one flat line.
const SYNE_DIGIT_OFFSET: Record<string, string> = {
  '3': '-0.105em',
  '4': '-0.105em',
  '5': '-0.105em',
  '7': '-0.105em',
  '9': '-0.105em',
};

const AnimatedStatCard: React.FC<{
  stat: HeroStatItem;
  index: number;
  onNavigate: (stat: HeroStatItem) => void;
}> = ({ stat, index, onNavigate }) => {
  const decimals = stat.decimals ?? 0;
  const suffix = stat.suffix ?? '';
  const [displayValue, setDisplayValue] = useState<string>(
    formatStat(stat.value, decimals, suffix)
  );
  const rafRef = useRef<number | null>(null);

  const runCountAnimation = (fromRatio: number, durationMs: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(formatStat(stat.value, decimals, suffix));
      return;
    }

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    const startValue = stat.value * fromRatio;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (stat.value - startValue) * eased;
      setDisplayValue(formatStat(current, decimals, suffix));

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(formatStat(stat.value, decimals, suffix));
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    runCountAnimation(0, 900 + index * 120);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stat.value]);

  const Icon = stat.external ? ArrowUpRight : ArrowRight;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.42 + index * 0.06 }}
      onMouseEnter={() => runCountAnimation(0.38, 520)}
      onFocus={() => runCountAnimation(0.38, 520)}
      onClick={() => onNavigate(stat)}
      className="group flex h-full min-h-[104px] w-full flex-col justify-center rounded-xl border-2 border-[#C4E83D] bg-[#063B46] px-4 py-4 text-left editorial-shadow-black transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A88BFF]"
    >
      <div
        aria-label={displayValue}
        className="inline-flex items-baseline font-display text-2xl font-extrabold leading-none tracking-tight text-[#C4E83D] font-lining-nums sm:text-[1.75rem]"
      >
        {displayValue.split('').map((char, i) => {
          const offset = SYNE_DIGIT_OFFSET[char];
          return (
            <span
              key={i}
              aria-hidden="true"
              className="inline-block"
              style={offset ? { transform: `translateY(${offset})` } : undefined}
            >
              {char}
            </span>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        <span className="whitespace-nowrap font-mono text-[10px] font-bold uppercase leading-none tracking-[0.08em] text-[#F7F6EF]/85">
          {stat.label}
        </span>
        <Icon className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#C4E83D] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
      </div>
    </motion.button>
  );
};

export const HeroStats: React.FC = () => {
  const handleNavigate = (stat: HeroStatItem) => {
    if (stat.external) {
      window.open(stat.href, '_blank', 'noopener,noreferrer');
      return;
    }
    const id = stat.href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mt-8 grid grid-cols-2 items-stretch gap-3.5 sm:grid-cols-4">
      {portfolioData.personal.heroStats.map((stat, idx) => (
        <AnimatedStatCard
          key={stat.id}
          stat={stat}
          index={idx}
          onNavigate={handleNavigate}
        />
      ))}
    </div>
  );
};
