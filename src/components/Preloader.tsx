import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071D29] px-6 text-[#F7F6EF]"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C4E83D]">
              INITIALIZING PORTFOLIO
            </span>
            <div className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              HN<span className="text-[#C4E83D]">.</span>
            </div>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-[#063B46]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="h-full w-full bg-[#C4E83D]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
