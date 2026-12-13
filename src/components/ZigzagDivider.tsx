import React from 'react';

interface ZigzagDividerProps {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}

/**
 * Irregular, hand-cut mountain-peak zigzag divider transitioning seamlessly
 * between light (--bg-light) and dark (--bg-dark) sections without gaps or seams.
 */
export const ZigzagDivider: React.FC<ZigzagDividerProps> = ({
  topColor = 'var(--bg-light)',
  bottomColor = 'var(--bg-dark)',
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className={`pointer-events-none relative -my-px w-full overflow-hidden border-0 leading-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="block h-[30px] w-full sm:h-[42px] md:h-[54px]"
      >
        <path
          d="M-2,62 L-2,36 L34,12 L78,46 L116,18 L168,51 L204,8 L258,42 L294,20 L346,49 L392,10 L444,44 L486,16 L534,52 L578,7 L632,45 L674,22 L722,48 L768,11 L818,41 L862,19 L916,53 L958,9 L1012,44 L1054,17 L1106,50 L1148,13 L1196,43 L1242,21 L1292,51 L1336,8 L1388,45 L1442,19 L1442,62 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
};
