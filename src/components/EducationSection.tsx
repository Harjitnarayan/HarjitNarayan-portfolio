import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, GraduationCap, MapPin, PlusCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { TornPaperEdge } from './TornPaperEdge';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="relative bg-[#F7F6EF] pt-20 text-[#111111] paper-grain sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-4 border-b-2 border-[#111111]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-block rounded bg-[#063B46] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C4E83D]">
              05 // ACADEMICS
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              MY LEARNING{' '}
              <span className="font-serifEditorial italic font-normal text-[#063B46]">
                JOURNEY
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#111111]/75 sm:text-base">
            Academic foundation and continuous self-driven exploration across security, systems, and design.
          </p>
        </motion.div>

        {/* Modern Editorial Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-[#063B46]/30 sm:left-4"
          />

          <div className="space-y-8">
            {portfolioData.education.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#111111] bg-[#C4E83D] sm:-left-[30px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                </span>

                <div className="rounded-2xl border-2 border-[#111111] bg-white p-6 editorial-shadow-dark sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#063B46] text-[#C4E83D]">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="inline-block rounded bg-[#A88BFF] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                          {edu.status}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-extrabold text-[#111111] sm:text-2xl">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-base font-semibold text-[#063B46]">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 font-mono text-xs text-[#111111]/70 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F7F6EF] px-2.5 py-1 border border-[#111111]/15">
                        <Calendar className="h-3.5 w-3.5 text-[#063B46]" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#063B46]" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <ul
                    className={`mt-6 grid grid-cols-1 gap-3 border-t border-[#111111]/10 pt-5 ${
                      edu.highlights.length === 1
                        ? 'md:grid-cols-1'
                        : edu.highlights.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                    }`}
                  >
                    {edu.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-[#111111]/10 bg-[#F7F6EF] p-3.5 text-sm leading-relaxed text-[#111111]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#063B46]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}

            {/* Editable Future / Previous Milestone Slot */}
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute top-5 -left-[20px] h-4 w-4 rounded-full border-2 border-dashed border-[#063B46] bg-[#F7F6EF] sm:-left-[28px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-[#111111]/25 bg-[#F7F6EF]/70 px-5 py-4 text-sm text-[#111111]/70">
                <div className="flex items-center gap-2.5">
                  <PlusCircle className="h-4 w-4 text-[#063B46]" />
                  <span>
                    Need to add prior schooling, workshops, or future internships? Add items to{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-[#063B46]">
                      education
                    </code>{' '}
                    in <code className="font-mono text-xs">src/data/portfolioData.ts</code>.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TornPaperEdge fillColor="#071D29" position="bottom" />
    </section>
  );
};
