import React from 'react';

interface TornPaperEdgeProps {
  fillColor: string;
  position?: 'top' | 'bottom';
  className?: string;
}

/**
 * Crisp editorial torn-paper SVG edge used to layer sections organically.
 */
export const TornPaperEdge: React.FC<TornPaperEdgeProps> = ({
  fillColor,
  position = 'bottom',
  className = '',
}) => {
  const isTop = position === 'top';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none select-none ${
        isTop ? '-mt-px rotate-180' : '-mb-px'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-11 md:h-14"
      >
        <path
          d="M-2,28 L36,14 L68,31 L104,11 L142,26 L179,15 L215,34 L256,12 L292,29 L334,10 L371,27 L410,16 L448,35 L488,12 L529,28 L567,9 L608,30 L647,14 L686,33 L727,11 L764,27 L805,15 L846,36 L887,12 L926,28 L966,10 L1007,31 L1048,14 L1086,29 L1129,9 L1168,32 L1207,15 L1249,29 L1289,11 L1328,31 L1368,14 L1405,27 L1442,16 L1442,56 L-2,56 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
};
