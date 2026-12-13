import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Shield, Sparkles } from 'lucide-react';
import { portfolioData, SkillGroup } from '../data/portfolioData';
import { TornPaperEdge } from './TornPaperEdge';
import { ZigzagDivider } from './ZigzagDivider';

const iconMap = {
  Shield,
  Code2,
  Palette,
};

const accentStyles: Record<
  SkillGroup['accent'],
  { badgeBg: string; borderHover: string; pillBg: string; tagText: string }
> = {
  lime: {
    badgeBg: 'bg-[#C4E83D] text-[#111111]',
    borderHover: 'hover:border-[#C4E83D]',
    pillBg: 'bg-[#C4E83D]/15 border-[#C4E83D]/40 text-[#C4E83D]',
    tagText: 'text-[#C4E83D]',
  },
  purple: {
    badgeBg: 'bg-[#A88BFF] text-[#111111]',
    borderHover: 'hover:border-[#A88BFF]',
    pillBg: 'bg-[#A88BFF]/15 border-[#A88BFF]/40 text-[#A88BFF]',
    tagText: 'text-[#A88BFF]',
  },
  teal: {
    badgeBg: 'bg-[#F7F6EF] text-[#071D29]',
    borderHover: 'hover:border-[#F7F6EF]',
    pillBg: 'bg-[#F7F6EF]/15 border-[#F7F6EF]/40 text-[#F7F6EF]',
    tagText: 'text-[#F7F6EF]',
  },
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleGroups =
    selectedCategory === 'all'
      ? portfolioData.skills
      : portfolioData.skills.filter((g) => g.id === selectedCategory);

  return (
    <section id="skills" className="relative bg-[var(--bg-dark)] text-[#F7F6EF] dark-grid-subtle">
      {/* Irregular mountain-peak zigzag divider from light About section to dark Skills section */}
      <ZigzagDivider topColor="var(--bg-light)" bottomColor="var(--bg-dark)" />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-block rounded bg-[#C4E83D] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
              02 // CAPABILITIES
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F7F6EF] sm:text-5xl lg:text-6xl">
              SKILLS &amp;{' '}
              <span className="font-serifEditorial italic font-normal text-[#C4E83D]">
                TECHNOLOGIES
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#F7F6EF]/75 sm:text-base">
              A focused toolkit spanning security thinking, software development, and visual design—structured cleanly for easy updates as I grow.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                selectedCategory === 'all'
                  ? 'border-[#C4E83D] bg-[#C4E83D] text-[#111111]'
                  : 'border-[#F7F6EF]/20 bg-[#063B46] text-[#F7F6EF] hover:border-[#C4E83D]'
              }`}
            >
              All Disciplines
            </button>
            {portfolioData.skills.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === group.id}
                onClick={() => setSelectedCategory(group.id)}
                className={`rounded-lg border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  selectedCategory === group.id
                    ? 'border-[#C4E83D] bg-[#C4E83D] text-[#111111]'
                    : 'border-[#F7F6EF]/20 bg-[#063B46] text-[#F7F6EF] hover:border-[#C4E83D]'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skill Category Cards */}
        <div
          className={`grid grid-cols-1 gap-7 ${
            visibleGroups.length === 1 ? 'max-w-2xl' : 'lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = iconMap[group.iconName];
            const style = accentStyles[group.accent];

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative flex flex-col rounded-2xl border-2 border-[#F7F6EF]/15 bg-[#063B46] p-6 transition-all duration-300 ${style.borderHover} hover:-translate-y-1`}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#111111] ${style.badgeBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`font-mono text-xs font-semibold uppercase tracking-widest ${style.tagText}`}>
                    0{idx + 1} // CORE
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F7F6EF]">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F7F6EF]/75">
                  {group.tagline}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#F7F6EF]/15 pt-5">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-lg border border-[#F7F6EF]/10 bg-[#071D29]/70 p-3.5 transition-colors group-hover:border-[#F7F6EF]/20"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#F7F6EF]">
                          {skill.name}
                        </span>
                        <Sparkles className={`h-3.5 w-3.5 shrink-0 opacity-80 ${style.tagText}`} />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#F7F6EF]/65">
                        {skill.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Torn-paper bottom edge into Off-White Projects Gallery */}
      <TornPaperEdge fillColor="#F7F6EF" position="bottom" />
    </section>
  );
};
