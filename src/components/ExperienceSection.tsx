import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, MapPin, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { TornPaperEdge } from './TornPaperEdge';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative bg-[#063B46] text-[#F7F6EF]">
      {/* Torn-paper top transition from Off-White Projects */}
      <TornPaperEdge fillColor="#F7F6EF" position="top" />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        {/* Merged Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded bg-[#C4E83D] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
              <Briefcase className="h-3.5 w-3.5" />
              04 // EXPERIENCE &amp; CREDENTIALS
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#F7F6EF] sm:text-5xl lg:text-6xl">
              EXPERIENCE &amp;{' '}
              <span className="font-serifEditorial italic font-normal text-[#C4E83D]">
                CERTIFICATIONS
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F7F6EF]/75 sm:text-base">
            Hands-on cybersecurity internship, active student leadership, verified certifications, and hackathon participation.
          </p>
        </motion.div>

        {/* Part 1: Experience */}
        <div className="mb-16">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C4E83D] text-[#111111]">
              <Briefcase className="h-4 w-4" />
            </span>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-wider text-[#F7F6EF]">
              EXPERIENCE
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {portfolioData.experience.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="flex flex-col justify-between rounded-2xl border border-[#F7F6EF]/20 bg-[#071D29]/85 p-6 transition-colors hover:border-[#C4E83D]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#C4E83D]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C4E83D]">
                      {exp.employmentType}
                    </span>
                    <span className="font-mono text-[11px] text-[#A88BFF]">
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-xl font-extrabold text-[#F7F6EF]">
                    {exp.role}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-[#C4E83D]">
                    {exp.organization}
                  </p>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-[#F7F6EF]/10 pt-3.5 text-xs leading-relaxed text-[#F7F6EF]/80 sm:text-sm">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4E83D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-1.5 border-t border-[#F7F6EF]/10 pt-3 font-mono text-[11px] text-[#F7F6EF]/65">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A88BFF]" />
                  <span>{exp.location}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Part 2: Certifications (Ruled Rows Layout) */}
        <div className="mb-14">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A88BFF] text-[#111111]">
              <Award className="h-4 w-4" />
            </span>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-wider text-[#F7F6EF]">
              CERTIFICATIONS
            </h3>
          </div>

          <div className="border-t border-[#F7F6EF]/20">
            {portfolioData.certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group grid grid-cols-1 items-center gap-2 border-b border-[#F7F6EF]/20 py-5 transition-colors hover:bg-[#071D29]/45 sm:grid-cols-12 sm:gap-4 sm:px-4"
              >
                <div className="sm:col-span-6">
                  <h4 className="font-display text-lg font-bold tracking-tight text-[#F7F6EF] transition-colors group-hover:text-[#C4E83D] sm:text-xl">
                    {cert.title}
                  </h4>
                </div>

                <div className="sm:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F7F6EF]/70">
                    {cert.issuer}
                  </span>
                </div>

                <div className="sm:col-span-2 sm:text-right">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C4E83D]">
                    {cert.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 3: Hackathons & Competitions */}
        <div>
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F7F6EF] text-[#071D29]">
              <Trophy className="h-4 w-4" />
            </span>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-wider text-[#F7F6EF]">
              HACKATHONS &amp; COMPETITIONS
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {portfolioData.hackathons.map((hack) => (
              <div
                key={hack.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#F7F6EF]/20 bg-[#071D29]/80 p-5"
              >
                <div>
                  <span className="inline-block rounded bg-[#C4E83D]/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C4E83D]">
                    {hack.role}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#F7F6EF]">
                    {hack.name}
                  </h4>
                  <p className="text-xs text-[#F7F6EF]/70">{hack.organizer}</p>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-[#A88BFF]">
                  {hack.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Torn-paper bottom edge into Dark Navy Beyond Coding section */}
      <TornPaperEdge fillColor="#071D29" position="bottom" />
    </section>
  );
};
