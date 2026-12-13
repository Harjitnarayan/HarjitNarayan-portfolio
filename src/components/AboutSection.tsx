import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Layers, MapPin, Shield, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const { personal, education } = portfolioData;
  const primaryEdu = education[0];

  return (
    <section
      id="about"
      className="relative bg-[var(--bg-light)] py-20 text-[#111111] paper-grain sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow & Oversized Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b-2 border-[#111111]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-block rounded bg-[#063B46] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C4E83D]">
              01 // INTRODUCTION
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              {personal.aboutHeading}
            </h2>
          </div>
          <p className="max-w-sm font-serifEditorial text-xl italic text-[#063B46] sm:text-2xl">
            &ldquo;Where analytical cybersecurity thinking meets expressive visual design.&rdquo;
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Profile Photo + Personal Information Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-5"
          >
            {/* Layered Editorial Photo Card */}
            <div className="relative rounded-xl border-2 border-[#111111] bg-[#071D29] p-3 editorial-shadow-dark">
              <div
                aria-hidden="true"
                className="absolute -top-3 right-6 h-6 w-20 rotate-3 bg-[#A88BFF] border border-[#111111]"
              />
              <div className="aspect-[5/4] overflow-hidden rounded-lg bg-[#063B46]">
                <img
                  src={personal.profileImage}
                  alt={personal.profileImageAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-[#F7F6EF]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#C4E83D]">
                  {personal.name}
                </span>
                <span className="font-mono text-[11px] text-[#F7F6EF]/70">
                  SRMIST · 3RD YEAR CS
                </span>
              </div>
            </div>

            {/* Compact Personal Information Card */}
            <div className="rounded-xl border-2 border-[#111111] bg-white p-6 editorial-shadow-purple">
              <div className="mb-4 flex items-center justify-between border-b border-[#111111]/10 pb-3">
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#063B46]">
                  PERSONAL SNAPSHOT
                </h3>
                <span className="rounded-full bg-[#C4E83D] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#111111]">
                  PROFILE
                </span>
              </div>

              <dl className="space-y-3">
                {personal.personalCard.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 border-b border-dashed border-[#111111]/10 pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-[#111111]/60">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#111111] sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          {/* Right Column: Narrative + Education + Areas of Interest */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="space-y-8 lg:col-span-7"
          >
            {/* Narrative Copy */}
            <div className="space-y-5 text-base leading-relaxed text-[#111111]/85 sm:text-lg">
              {personal.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-lg font-medium text-[#111111] sm:text-xl'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Education Summary Card */}
            {primaryEdu && (
              <div className="rounded-xl border-2 border-[#111111] bg-[#063B46] p-6 text-[#F7F6EF] editorial-shadow-lime">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#C4E83D] text-[#111111]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-[#C4E83D]">
                        EDUCATION
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#F7F6EF] sm:text-xl">
                        {primaryEdu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#F7F6EF]/85">
                        {primaryEdu.institution}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88BFF] bg-[#071D29] px-3 py-1 font-mono text-xs font-semibold text-[#A88BFF]">
                    <MapPin className="h-3 w-3" />
                    {primaryEdu.status}
                  </span>
                </div>
              </div>
            )}

            {/* Areas of Interest + Design Tools */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-[#111111] bg-[#F7F6EF] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[#063B46]" />
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider">
                    AREAS OF INTEREST
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personal.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-md border border-[#111111]/25 bg-white px-2.5 py-1 text-xs font-semibold text-[#111111] transition-colors hover:border-[#063B46] hover:bg-[#C4E83D]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border-2 border-[#111111] bg-[#F7F6EF] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#063B46]" />
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider">
                    ROLES &amp; CREATIVE TOOLS
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personal.identityRoles.slice(0, 4).map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-[#111111]/20 bg-[#071D29] px-2.5 py-1 text-xs font-medium text-[#F7F6EF]"
                    >
                      {role}
                    </span>
                  ))}
                  {personal.designTools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1 rounded-md border border-[#111111] bg-[#A88BFF] px-2.5 py-1 font-mono text-xs font-bold text-[#111111]"
                    >
                      <Sparkles className="h-3 w-3" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
