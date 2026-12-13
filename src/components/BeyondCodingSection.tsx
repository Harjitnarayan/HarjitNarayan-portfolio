import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Film, Layers, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconLookup = {
  Layers,
  Sparkles,
  Film,
  Cpu,
  Compass,
};

export const BeyondCodingSection: React.FC = () => {
  return (
    <section className="relative bg-[var(--bg-dark)] py-20 text-[#F7F6EF] dark-grid-subtle sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-block rounded bg-[#A88BFF] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
              06 // CREATIVE PULSE
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
              BEYOND{' '}
              <span className="font-serifEditorial italic font-normal text-[#C4E83D]">
                CODING
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F7F6EF]/75 sm:text-base">
            Curiosity outside the terminal fuels how I design interfaces, tell visual stories, and approach technical challenges.
          </p>
        </motion.div>

        {/* Playful Asymmetric Bento Strip */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {portfolioData.beyondCoding.map((item, idx) => {
            const Icon = iconLookup[item.iconName];
            const isHighlighted = idx % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`group flex flex-col justify-between rounded-2xl border-2 p-5 transition-transform duration-300 hover:-translate-y-1.5 ${
                  isHighlighted
                    ? 'border-[#C4E83D]/50 bg-[#063B46] lg:-rotate-1 hover:rotate-0'
                    : 'border-[#A88BFF]/50 bg-[#071D29] lg:rotate-1 hover:rotate-0'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111] ${
                        isHighlighted
                          ? 'bg-[#C4E83D] text-[#111111]'
                          : 'bg-[#A88BFF] text-[#111111]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F7F6EF]/65">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#F7F6EF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F6EF]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 h-1 w-10 rounded-full bg-[#C4E83D]/60 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
