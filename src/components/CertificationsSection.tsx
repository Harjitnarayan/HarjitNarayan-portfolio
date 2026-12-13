import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { TornPaperEdge } from './TornPaperEdge';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="relative bg-[#063B46] text-[#F7F6EF]">
      {/* Torn-paper top transition from Off-White Projects */}
      <TornPaperEdge fillColor="#F7F6EF" position="top" />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        {/* Oversized Editorial Heading inspired by reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded bg-[#C4E83D] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
              <Award className="h-3.5 w-3.5" />
              04 // CREDENTIALS
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#F7F6EF] sm:text-6xl lg:text-7xl">
              CERTIFICATIONS
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F7F6EF]/75 sm:text-base">
            Verified coursework, technical certifications, internship experience, and competitive hackathons.
          </p>
        </motion.div>

        {/* Clean Ruled Rows Layout (inspired by reference image 2) */}
        <div className="border-t border-[#F7F6EF]/20">
          {portfolioData.certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group grid grid-cols-1 items-center gap-2 border-b border-[#F7F6EF]/20 py-5 transition-colors hover:bg-[#071D29]/45 sm:grid-cols-12 sm:gap-4 sm:px-4"
            >
              <div className="sm:col-span-6">
                <h3 className="font-display text-lg font-bold tracking-tight text-[#F7F6EF] transition-colors group-hover:text-[#C4E83D] sm:text-xl">
                  {cert.title}
                </h3>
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

        {/* Experience & Hackathons Strip from Resume */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C4E83D] text-[#111111]">
                <Briefcase className="h-4 w-4" />
              </span>
              <h3 className="font-display text-xl font-extrabold uppercase tracking-wider text-[#F7F6EF]">
                EXPERIENCE
              </h3>
            </div>

            <div className="space-y-4">
              {portfolioData.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-[#F7F6EF]/20 bg-[#071D29]/80 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-bold text-[#F7F6EF]">
                        {exp.role}
                      </h4>
                      <p className="text-sm font-medium text-[#A88BFF]">
                        {exp.organization}
                      </p>
                    </div>
                    <div className="text-left font-mono text-[11px] text-[#C4E83D] sm:text-right">
                      <div>{exp.period}</div>
                      <div className="text-[#F7F6EF]/65">{exp.location}</div>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-1.5 border-t border-[#F7F6EF]/10 pt-3 text-xs leading-relaxed text-[#F7F6EF]/80 sm:text-sm">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4E83D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hackathons & Competitions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A88BFF] text-[#111111]">
                <Trophy className="h-4 w-4" />
              </span>
              <h3 className="font-display text-xl font-extrabold uppercase tracking-wider text-[#F7F6EF]">
                HACKATHONS
              </h3>
            </div>

            <div className="space-y-4">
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
          </motion.div>
        </div>
      </div>

      {/* Torn-paper bottom edge into Off-White Education section */}
      <TornPaperEdge fillColor="#F7F6EF" position="bottom" />
    </section>
  );
};
