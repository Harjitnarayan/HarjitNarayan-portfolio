import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Lock, Sparkles, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HeroStats } from './HeroStats';
import { TornPaperEdge } from './TornPaperEdge';

export const HeroSection: React.FC = () => {
  const { personal } = portfolioData;
  const { scrollY } = useScroll();
  const cardY = useTransform(scrollY, [0, 500], [0, 36]);
  const shapeY = useTransform(scrollY, [0, 500], [0, -28]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#071D29] pt-28 text-[#F7F6EF] dark-grid-subtle"
    >
      {/* Layered geometric deep-teal architectural backdrop */}
      <motion.div
        style={{ y: shapeY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[55%] -skew-x-6 bg-[#063B46] opacity-90 lg:w-[46%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-36 left-6 h-24 w-24 rounded-full border border-[#C4E83D]/25 sm:left-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-28 right-10 h-16 w-16 rotate-12 border-2 border-[#A88BFF]/30"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24">
        {/* Top Editorial Eyebrow Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#F7F6EF]/15 pb-5"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C4E83D] bg-[#063B46] px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#C4E83D]" />
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#C4E83D]">
              {personal.eyebrow}
            </span>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F7F6EF]/65">
            PORTFOLIO · EDITION 2026
          </span>
        </motion.div>

        {/* Asymmetric Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="bg-[#A88BFF] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111111]">
                3RD-YEAR CS STUDENT
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#F7F6EF]/70">
                SRMIST RAMAPURAM
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#F7F6EF] sm:text-6xl xl:text-[4.25rem]"
            >
              {personal.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-[#F7F6EF] sm:text-2xl lg:text-[1.75rem]"
            >
              BUILDING{' '}
              <span className="font-serifEditorial text-3xl italic font-normal text-[#C4E83D] sm:text-4xl">
                SECURE.
              </span>{' '}
              DESIGNING{' '}
              <span className="font-serifEditorial text-3xl italic font-normal text-[#A88BFF] sm:text-4xl">
                BETTER.
              </span>{' '}
              CREATING DIGITAL EXPERIENCES.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#F7F6EF]/80 sm:text-lg"
            >
              {personal.heroIntro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 rounded-lg border-2 border-[#111111] bg-[#C4E83D] px-6 py-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#111111] editorial-shadow-black transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2.5 rounded-lg border-2 border-[#A88BFF] bg-[#063B46] px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-[#F7F6EF] transition-all hover:bg-[#A88BFF] hover:text-[#111111]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            {/* Animated Hero Stats Row */}
            <HeroStats />
          </div>

          {/* Right Layered Editorial Portrait Frame */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            {/* Offset back card */}
            <div
              aria-hidden="true"
              className="absolute -top-4 -right-3 h-full w-full rounded-xl border-2 border-[#C4E83D] bg-[#063B46] sm:-top-5 sm:-right-4"
            />

            {/* Main paper frame */}
            <div className="relative rounded-xl border-2 border-[#111111] bg-[#F7F6EF] p-3 text-[#111111] editorial-shadow-purple">
              {/* Decorative masking tape strip */}
              <div
                aria-hidden="true"
                className="absolute -top-3.5 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-2 border border-[#111111]/20 bg-[#C4E83D]/90"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#071D29]">
                <img
                  src={personal.profileImage}
                  alt={personal.profileImageAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-md border border-[#F7F6EF]/20 bg-[#071D29]/90 px-3 py-2 text-[#F7F6EF]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#C4E83D]">
                    CS · CYBERSECURITY
                  </span>
                  <span className="font-mono text-[11px] text-[#F7F6EF]/75">
                    SEC · DEV · UI/UX
                  </span>
                </div>
              </div>

              {/* Torn-style bottom strip inside card */}
              <div className="mt-3 flex items-center justify-between px-1 pt-1">
                <div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#063B46]"
                  >
                    <path
                      d="M12 2C9.5 4.3 6.5 5.2 3.5 5.4C3.5 12.6 6.4 18.6 12 22C17.6 18.6 20.5 12.6 20.5 5.4C17.5 5.2 14.5 4.3 12 2Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 4.4C10 6.1 7.6 6.8 5.4 7C5.5 12.5 7.8 17.2 12 19.9C16.2 17.2 18.5 12.5 18.6 7C16.4 6.8 14 6.1 12 4.4Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                    {personal.name}
                  </span>
                </div>
                <span className="rounded bg-[#071D29] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C4E83D]">
                  FIGMA + PYTHON + WEB
                </span>
              </div>
            </div>

            {/* Static Layered Badge */}
            <div className="absolute -bottom-7 -left-3 z-20 flex items-center gap-2 rounded-lg border-2 border-[#111111] bg-[#A88BFF] px-3.5 py-2 text-[#111111] editorial-shadow-black sm:-left-6">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-wide">
                Design × Security
              </span>
            </div>
          </motion.div>
        </div>

        {/* Immediate Three-Pillar Identity Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.48 }}
          className="mt-16 grid grid-cols-1 gap-3 border-t border-[#F7F6EF]/15 pt-8 md:grid-cols-3"
        >
          {personal.pillars.map((pillar, index) => {
            const icons = [Terminal, Lock, Sparkles];
            const Icon = icons[index % icons.length];
            const accents = ['text-[#C4E83D]', 'text-[#A88BFF]', 'text-[#F7F6EF]'];
            return (
              <div
                key={pillar}
                className="flex items-center gap-3 rounded-lg border border-[#F7F6EF]/12 bg-[#063B46]/55 px-4 py-3.5"
              >
                <Icon className={`h-4 w-4 shrink-0 ${accents[index % accents.length]}`} />
                <span className="font-display text-xs font-extrabold tracking-wider text-[#F7F6EF] sm:text-sm">
                  {pillar}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Torn-paper transition into About Section (#F7F6EF) */}
      <TornPaperEdge fillColor="#F7F6EF" position="bottom" />
    </section>
  );
};
