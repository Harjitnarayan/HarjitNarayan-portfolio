import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = portfolioData.navigation.map((n) => n.href.replace('#', ''));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(ids[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071D29]/95 border-b border-[#F7F6EF]/10 py-3 backdrop-blur-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        {/* Personal Logo Mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="group flex items-center gap-2.5 lg:justify-self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4E83D]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-[#C4E83D] bg-[#063B46] font-display text-sm font-extrabold text-[#C4E83D] transition-transform group-hover:-rotate-6">
            HN
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-wider text-[#F7F6EF]">
              {portfolioData.personal.name}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#A88BFF]">
              SEC · DEV · UX
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center justify-center gap-1 rounded-full border border-[#F7F6EF]/15 bg-[#063B46]/80 px-2 py-1.5 lg:flex lg:justify-self-center">
          {portfolioData.navigation.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <li key={item.href} className="flex items-center justify-center">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`relative inline-flex items-center justify-center rounded-full px-3.5 py-1.5 text-center font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4E83D] ${
                    isActive
                      ? 'bg-[#C4E83D] text-[#111111]'
                      : 'text-[#F7F6EF]/80 hover:text-[#F7F6EF]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Resume Pill + Mobile Trigger */}
        <div className="flex items-center gap-3 lg:justify-self-end">
          <a
            href={portfolioData.personal.resumeUrl}
            download={portfolioData.personal.resumeFileName}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Resume PDF"
            className="hidden items-center gap-1.5 rounded-full bg-[#C4E83D] px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#111111] transition-transform hover:-translate-y-0.5 hover:brightness-105 sm:inline-flex"
          >
            <span>RESUME</span>
            <ArrowDown className="h-3.5 w-3.5 stroke-[2.5]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F7F6EF]/20 bg-[#063B46] text-[#F7F6EF] transition-colors hover:border-[#C4E83D] hover:text-[#C4E83D] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-[#F7F6EF]/15 bg-[#071D29] lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {portfolioData.navigation.map((item) => {
                const id = item.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      className={`block rounded-lg px-4 py-2.5 text-center font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                        isActive
                          ? 'bg-[#C4E83D] text-[#111111]'
                          : 'text-[#F7F6EF]/85 hover:bg-[#063B46] hover:text-[#F7F6EF]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href={portfolioData.personal.resumeUrl}
                  download={portfolioData.personal.resumeFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C4E83D] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
                >
                  <span>RESUME</span>
                  <ArrowDown className="h-3.5 w-3.5 stroke-[2.5]" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
