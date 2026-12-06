import React from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#F7F6EF]/15 bg-[#071D29] py-10 text-[#F7F6EF]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="font-display text-lg font-extrabold tracking-tight text-[#F7F6EF]">
              {portfolioData.personal.name}<span className="text-[#C4E83D]">.</span>
            </div>
            <p className="mt-1 font-mono text-xs tracking-wider text-[#A88BFF]">
              {portfolioData.personal.pillars.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs text-[#F7F6EF]/60">
              Editable config: src/data/portfolioData.ts
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C4E83D]/50 bg-[#063B46] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#C4E83D] transition-colors hover:bg-[#C4E83D] hover:text-[#111111]"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
