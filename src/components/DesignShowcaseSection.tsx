import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Film, Figma, Layout, Palette, Sparkles, X } from 'lucide-react';
import {
  DesignCategory,
  DesignShowcaseItem,
  portfolioData,
} from '../data/portfolioData';
import { TornPaperEdge } from './TornPaperEdge';

/**
 * Custom editorial artboard preview for placeholder design items without external raster files.
 */
const DesignArtboardPreview: React.FC<{ item: DesignShowcaseItem }> = ({ item }) => {
  const [c1, c2, c3] = item.palette;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5"
      style={{ backgroundColor: c1 }}
    >
      {/* Top Artboard Grid Header */}
      <div className="flex items-center justify-between">
        <span
          className="rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest"
          style={{ backgroundColor: c2, color: '#111111' }}
        >
          {item.tool}
        </span>
        <span
          className="font-mono text-[10px] uppercase tracking-widest opacity-80"
          style={{ color: c3 }}
        >
          ARTBOARD // EDITABLE
        </span>
      </div>

      {/* Category-specific Editorial Vector Composition */}
      <div className="my-4 flex flex-1 items-center justify-center">
        {item.category === 'Video Editing' ? (
          <div className="w-full space-y-2 rounded-lg border border-white/15 bg-[#071D29]/80 p-3">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#F7F6EF]/70">
              <span className="flex items-center gap-1">
                <Film className="h-3 w-3 text-[#C4E83D]" /> TIMELINE.EDIT
              </span>
              <span>00:24:12</span>
            </div>
            <div className="h-5 w-4/5 rounded bg-[#C4E83D]" />
            <div className="ml-6 h-4 w-3/4 rounded bg-[#A88BFF]" />
            <div className="h-3 w-full rounded bg-[#063B46]" />
          </div>
        ) : item.category === 'Figma Prototypes' ? (
          <div className="flex items-center gap-3">
            <div className="h-28 w-16 rounded-xl border-2 border-[#F7F6EF]/50 bg-[#071D29] p-1.5">
              <div className="h-3 w-8 rounded-full bg-[#A88BFF]" />
              <div className="mt-2 h-10 rounded bg-[#063B46]" />
              <div className="mt-1.5 h-3 w-full rounded bg-[#C4E83D]" />
            </div>
            <div className="h-0.5 w-5 bg-[#C4E83D]" />
            <div className="h-28 w-16 rounded-xl border-2 border-[#C4E83D] bg-[#F7F6EF] p-1.5">
              <div className="h-4 w-full rounded bg-[#071D29]" />
              <div className="mt-2 h-14 rounded bg-[#A88BFF]/40" />
            </div>
          </div>
        ) : item.category === 'Graphic Design' ? (
          <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-black/20 bg-[#111111] p-3">
            <span className="font-display text-5xl font-extrabold tracking-tighter text-[#C4E83D]">
              Aa.
            </span>
            <span className="absolute right-3 bottom-2 font-mono text-[10px] uppercase tracking-widest text-[#F7F6EF]/70">
              TYPE SPECIMEN
            </span>
          </div>
        ) : (
          <div className="w-full space-y-2 rounded-lg border border-black/15 bg-white/95 p-3 text-[#111111] shadow-sm">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-16 rounded bg-[#071D29]" />
              <div className="h-2.5 w-8 rounded bg-[#C4E83D]" />
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="col-span-2 h-14 rounded bg-[#063B46]" />
              <div className="h-14 rounded bg-[#A88BFF]" />
            </div>
            <div className="h-2.5 w-2/3 rounded bg-[#111111]/20" />
          </div>
        )}
      </div>

      {/* Swatches Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {item.palette.map((hex) => (
            <span
              key={hex}
              className="h-3.5 w-3.5 rounded-full border border-black/25"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
        <span
          className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase"
          style={{ color: c3 === '#111111' ? '#F7F6EF' : c3 }}
        >
          <Eye className="h-3 w-3" /> PREVIEW
        </span>
      </div>
    </div>
  );
};

export const DesignShowcaseSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<DesignCategory>('All');
  const [activeItem, setActiveItem] = useState<DesignShowcaseItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? portfolioData.designs
      : portfolioData.designs.filter((d) => d.category === activeCategory);

  return (
    <section id="designs" className="relative bg-[#063B46] text-[#F7F6EF]">
      {/* Torn-paper top transition from Off-White Projects */}
      <TornPaperEdge fillColor="#F7F6EF" position="top" />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded bg-[#A88BFF] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
              <Palette className="h-3.5 w-3.5" />
              04 // CREATIVE GALLERY
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F7F6EF] sm:text-5xl lg:text-6xl">
              CREATIVE &amp;{' '}
              <span className="font-serifEditorial italic font-normal text-[#C4E83D]">
                DESIGN SHOWCASE
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#F7F6EF]/80 sm:text-base">
              Visual explorations across UI/UX concepts, website interfaces, Figma prototypes, graphic experiments, social creatives, and video editing projects.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#C4E83D]">
            <Figma className="h-4 w-4" />
            <span>PLACEHOLDER GALLERY · SWAP IMAGES ANYTIME</span>
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          {portfolioData.designCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                activeCategory === cat
                  ? 'border-[#C4E83D] bg-[#C4E83D] text-[#111111]'
                  : 'border-[#F7F6EF]/20 bg-[#071D29]/70 text-[#F7F6EF]/85 hover:border-[#A88BFF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Masonry-Style Grid */}
        <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border-2 border-[#111111] bg-[#F7F6EF] text-[#111111] editorial-shadow-black transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`relative overflow-hidden border-b-2 border-[#111111] ${
                  item.aspect === 'tall'
                    ? 'aspect-[4/5]'
                    : item.aspect === 'wide'
                    ? 'aspect-[16/10]'
                    : 'aspect-square'
                }`}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                    <DesignArtboardPreview item={item} />
                  </div>
                )}

                <span className="absolute top-3 right-3 rounded-full border border-[#111111] bg-[#C4E83D] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#111111] opacity-0 transition-opacity group-hover:opacity-100">
                  Inspect
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-[#071D29] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C4E83D]">
                    <Layout className="h-3 w-3" />
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#063B46]">
                    {item.tool}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-extrabold tracking-tight text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#111111]/75">
                  {item.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Inspection Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D29]/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="design-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border-2 border-[#111111] bg-[#F7F6EF] text-[#111111] editorial-shadow-purple"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close design preview"
                className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#C4E83D]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/11] w-full border-b-2 border-[#111111] bg-[#071D29]">
                {activeItem.image ? (
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <DesignArtboardPreview item={activeItem} />
                )}
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#063B46] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#C4E83D]">
                    {activeItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-[#A88BFF] px-2.5 py-0.5 font-mono text-xs font-bold text-[#111111]">
                    <Sparkles className="h-3 w-3" /> {activeItem.tool}
                  </span>
                </div>
                <h3
                  id="design-modal-title"
                  className="mt-3 font-display text-2xl font-extrabold"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/80">
                  {activeItem.summary}
                </p>
                <p className="mt-4 rounded-lg border border-dashed border-[#111111]/30 bg-white px-3 py-2 font-mono text-[11px] text-[#111111]/70">
                  Placeholder Preview: Add your exported Figma or design image path inside{' '}
                  <code className="font-bold">src/data/portfolioData.ts</code> to replace this card preview.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Torn-paper bottom edge into Off-White Education section */}
      <TornPaperEdge fillColor="#F7F6EF" position="bottom" />
    </section>
  );
};
