import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  ShieldAlert,
  Sparkles,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';

/**
 * Interactive UI preview for StyleNest AI when no custom screenshot path is set.
 */
const StyleNestMockup: React.FC = () => {
  const [activeStyle, setActiveStyle] = useState<'Minimalist' | 'Nordic' | 'Cyber Loft'>('Minimalist');
  const styles = ['Minimalist', 'Nordic', 'Cyber Loft'] as const;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#071D29] p-4 text-[#F7F6EF] select-none sm:p-5">
      <div className="flex items-center justify-between border-b border-[#F7F6EF]/15 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#C4E83D]" />
          <span className="font-mono text-[11px] font-bold text-[#F7F6EF]">
            STYLENEST AI · 3D CANVAS
          </span>
        </div>
        <span className="rounded bg-[#A88BFF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#111111]">
          BEFORE / AFTER
        </span>
      </div>

      {/* Split AI Room Preview */}
      <div className="my-3 grid flex-1 grid-cols-2 gap-2.5">
        <div className="flex flex-col justify-between rounded-lg border border-[#F7F6EF]/15 bg-[#063B46]/60 p-3">
          <span className="font-mono text-[10px] text-[#F7F6EF]/65">ORIGINAL ROOM</span>
          <div className="my-2 flex items-center justify-center">
            <div className="h-14 w-20 rounded border border-dashed border-[#F7F6EF]/35 bg-[#071D29]/60" />
          </div>
          <span className="font-mono text-[10px] text-[#F7F6EF]/60">Upload Photo</span>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[#C4E83D]/60 bg-[#063B46] p-3">
          <span className="font-mono text-[10px] font-bold text-[#C4E83D]">
            AI REDESIGN ({activeStyle.toUpperCase()})
          </span>
          <div className="my-2 flex items-center justify-center gap-1.5">
            <Box className="h-7 w-7 text-[#C4E83D]" />
            <div className="space-y-1">
              <div className="h-2 w-12 rounded bg-[#A88BFF]" />
              <div className="h-2 w-9 rounded bg-[#F7F6EF]/80" />
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#A88BFF]">React Three Fiber 3D</span>
        </div>
      </div>

      {/* Interactive Style Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {styles.map((s) => (
            <button
              key={s}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveStyle(s);
              }}
              className={`rounded px-2 py-1 font-mono text-[10px] font-bold transition-colors ${
                activeStyle === s
                  ? 'bg-[#C4E83D] text-[#111111]'
                  : 'bg-[#F7F6EF]/10 text-[#F7F6EF]/75 hover:bg-[#F7F6EF]/20'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#F7F6EF]/55">Interactive Preview</span>
      </div>
    </div>
  );
};

/**
 * Interactive UI preview for DineDash when no custom screenshot path is set.
 */
const DineDashMockup: React.FC = () => {
  const [step, setStep] = useState<'Preparing' | 'On the Way' | 'Delivered'>('On the Way');
  const steps = ['Preparing', 'On the Way', 'Delivered'] as const;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#071D29] p-4 text-[#F7F6EF] select-none sm:p-5">
      <div className="flex items-center justify-between border-b border-[#F7F6EF]/15 pb-3">
        <div className="flex items-center gap-2">
          <Utensils className="h-4 w-4 text-[#C4E83D]" />
          <span className="font-mono text-[11px] font-bold text-[#F7F6EF]">
            DINEDASH · SEASONAL MENU
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded bg-[#C4E83D] px-2 py-0.5 font-mono text-[10px] font-bold text-[#111111]">
          <Wallet className="h-3 w-3" /> ₹2,000 WALLET
        </span>
      </div>

      {/* Menu Cards */}
      <div className="my-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-[#F7F6EF]/15 bg-[#063B46] p-3">
          <span className="rounded bg-[#A88BFF] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#111111]">
            SEASONAL
          </span>
          <div className="mt-2 font-display text-xs font-bold text-[#F7F6EF]">
            Truffle Artisan Bowl
          </div>
          <div className="mt-1 font-mono text-[11px] text-[#C4E83D]">₹349 · In Cart</div>
        </div>
        <div className="rounded-lg border border-[#F7F6EF]/15 bg-[#063B46]/70 p-3">
          <span className="rounded bg-[#071D29] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#C4E83D]">
            ADMIN SYNC
          </span>
          <div className="mt-2 font-display text-xs font-bold text-[#F7F6EF]">
            MySQL Order Ledger
          </div>
          <div className="mt-1 font-mono text-[11px] text-[#F7F6EF]/75">Live Status: {step}</div>
        </div>
      </div>

      {/* Interactive Order Tracker */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#F7F6EF]/65">
          <span>ORDER TRACKING</span>
          <span>Click stage</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {steps.map((s) => (
            <button
              key={s}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setStep(s);
              }}
              className={`rounded px-2 py-1 font-mono text-[10px] font-bold transition-colors ${
                step === s
                  ? 'bg-[#C4E83D] text-[#111111]'
                  : 'bg-[#F7F6EF]/10 text-[#F7F6EF]/75 hover:bg-[#F7F6EF]/20'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProjectVisualPreview: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }
  if (project.mockupType === 'stylenest') {
    return <StyleNestMockup />;
  }
  return <DineDashMockup />;
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [repoNotice, setRepoNotice] = useState<string | null>(null);

  const handleGithubClick = (project: ProjectItem) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      setRepoNotice(
        `${project.shortTitle}: GitHub URL is a placeholder. Set githubUrl in src/data/portfolioData.ts when ready.`
      );
      window.setTimeout(() => setRepoNotice(null), 4500);
    }
  };

  const accentBadge = (color: ProjectItem['accentColor']) => {
    if (color === 'lime') return 'bg-[#C4E83D] text-[#111111]';
    if (color === 'purple') return 'bg-[#A88BFF] text-[#111111]';
    return 'bg-[#063B46] text-[#F7F6EF]';
  };

  return (
    <section
      id="projects"
      className="relative bg-[#F7F6EF] py-20 text-[#111111] paper-grain sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-6 border-b-2 border-[#111111]/15 pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-block rounded bg-[#071D29] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C4E83D]">
              03 // SELECTED WORK
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              FEATURED{' '}
              <span className="font-serifEditorial italic font-normal text-[#063B46]">
                PROJECTS
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#111111]/75 sm:text-base">
            Practical systems spanning AI-assisted vehicle verification, student platforms, 3D AI interior design, and full-stack commerce.
          </p>
        </motion.div>

        {/* Placeholder Link Toast Notification */}
        <AnimatePresence>
          {repoNotice && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              role="status"
              className="mb-8 flex items-center justify-between gap-3 rounded-xl border-2 border-[#111111] bg-[#A88BFF] px-4 py-3 text-sm font-semibold text-[#111111] editorial-shadow-black"
            >
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{repoNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setRepoNotice(null)}
                aria-label="Dismiss notification"
                className="rounded p-1 hover:bg-[#111111]/10"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Balanced 2x2 Staggered Editorial Projects Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:pb-6">
          {portfolioData.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.1 }}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#111111] bg-white editorial-shadow-black ${
                idx % 2 === 1 ? 'lg:translate-y-5' : ''
              }`}
            >
              <div>
                {/* Preview Area */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#111111] bg-[#071D29]">
                  <ProjectVisualPreview project={project} />

                  <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span
                      className={`rounded-md border border-[#111111] px-2.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider ${accentBadge(
                        project.accentColor
                      )}`}
                    >
                      {project.number}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-7">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#063B46]">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#111111]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/80">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#111111]/20 bg-[#F7F6EF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#063B46]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Key Features */}
                  <div className="mt-5 border-t border-[#111111]/10 pt-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]/60">
                      KEY FEATURES
                    </span>
                    <ul className="mt-2 space-y-1.5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-[#111111]/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#063B46]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer Buttons */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#111111]/10 bg-[#F7F6EF]/60 px-6 py-4 sm:px-7">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#111111] bg-[#C4E83D] px-4 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#111111] transition-transform hover:-translate-y-0.5"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleGithubClick(project)}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#111111] bg-[#071D29] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#F7F6EF] transition-colors hover:bg-[#063B46]"
                >
                  <FolderGit2 className="h-4 w-4 text-[#A88BFF]" />
                  <span>GitHub</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D29]/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#111111] bg-[#F7F6EF] p-6 text-[#111111] editorial-shadow-lime sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#C4E83D]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded bg-[#063B46] px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#C4E83D]">
                {selectedProject.number} · {selectedProject.category}
              </span>
              <h3
                id="modal-project-title"
                className="mt-3 pr-10 font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-xl border-2 border-[#111111] bg-[#071D29]">
                <div className="aspect-[16/10] w-full">
                  <ProjectVisualPreview project={selectedProject} />
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#111111]/85">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#063B46]">
                  IMPLEMENTED FEATURES
                </h4>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 rounded-lg border border-[#111111]/15 bg-white p-2.5 text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#063B46]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/15 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-[#071D29] px-2.5 py-1 font-mono text-[11px] font-medium text-[#F7F6EF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#111111] bg-[#071D29] px-4 py-2 font-display text-xs font-bold uppercase text-[#F7F6EF] hover:bg-[#063B46]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-[#A88BFF]" />
                      <span>View Repo</span>
                    </a>
                  )}
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#111111] bg-[#C4E83D] px-4 py-2 font-display text-xs font-extrabold uppercase text-[#111111]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : !selectedProject.githubUrl ? (
                    <span className="inline-flex items-center rounded-lg border border-dashed border-[#111111]/40 px-3 py-2 font-mono text-[11px] text-[#111111]/70">
                      Link configurable in portfolioData.ts
                    </span>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
