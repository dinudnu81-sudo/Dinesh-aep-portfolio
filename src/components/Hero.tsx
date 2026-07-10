import { motion } from 'motion/react';
import { ChevronDown, Play } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onShowreelClick: () => void;
}

export default function Hero({ onExploreClick, onShowreelClick }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1], // cinematic cubic-bezier
      },
    },
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between p-6 md:p-12 overflow-hidden bg-gradient-to-b from-luxury-black via-luxury-black/95 to-luxury-gray/40 select-none">
      {/* Living warm glowing ambient rings */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-light/10 blur-[130px] rounded-full animate-pulse duration-[8s] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-[500px] h-[500px] bg-champagne/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Top Navigation Frame - Minimalist Editorial */}
      <div className="relative z-20 flex justify-between items-center w-full max-w-7xl mx-auto border-b border-gold-light/5 pb-6">
        <span className="font-display tracking-[0.25em] text-sm text-gold-light font-bold">
          DINESH
        </span>
        <span className="font-mono text-[10px] text-gold-light/50 tracking-widest uppercase">
          [ CREATIVE CINEMATIC PORTFOLIO — ©2026 ]
        </span>
      </div>

      {/* Center Cinematic Opening Titles */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center max-w-5xl mx-auto py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4 md:space-y-6"
        >
          {/* Subheader category indicator */}
          <motion.div variants={wordVariants} className="flex justify-center items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-light animate-ping" />
            <span className="font-mono text-xs text-gold-dark tracking-[0.3em] uppercase">
              Now Projecting
            </span>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-7xl md:text-9xl tracking-tight leading-none text-ivory text-reflect flex flex-col select-none">
            <motion.span variants={wordVariants} className="font-normal block">
              CRAFTING
            </motion.span>
            <motion.span variants={wordVariants} className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold-dark to-champagne block">
              EMOTIONS
            </motion.span>
            <motion.span variants={wordVariants} className="font-normal text-sm sm:text-lg md:text-xl font-serif italic tracking-[0.2em] text-gold-light/60 mt-4 max-w-3xl mx-auto">
              FRAME BY FRAME.
            </motion.span>
          </h1>

          {/* Luxury Description Subtitle */}
          <motion.p
            variants={wordVariants}
            className="font-serif text-gold-light/75 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed pt-6 italic"
          >
            A curated collection of cinematic edits, lyrical storytelling, motion graphics and visual experiences crafted for creators, artists and brands.
          </motion.p>

          {/* Action Calls */}
          <motion.div variants={wordVariants} className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <button
              onClick={onShowreelClick}
              className="px-6 py-3.5 bg-gold-light hover:bg-ivory text-luxury-black font-modern text-xs tracking-[0.2em] uppercase font-bold rounded-lg transition-all duration-300 shadow-xl flex items-center justify-center gap-2 hover:scale-105 cursor-pointer"
              id="watch-showreel-hero-btn"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> WATCH SHOWREEL
            </button>
            <button
              onClick={onExploreClick}
              className="px-6 py-3.5 bg-transparent hover:bg-gold-light/5 border border-gold-light/35 hover:border-gold-light text-gold-light font-modern text-xs tracking-[0.2em] uppercase font-semibold rounded-lg transition-all duration-300 flex items-center justify-center hover:scale-105 cursor-pointer"
              id="view-portfolio-hero-btn"
            >
              VIEW WORKS
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom bar indicator */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-end border-t border-gold-light/5 pt-6 text-gold-light/40 font-modern text-[10px] tracking-wider select-none">
        <div className="flex flex-col">
          <span>CREATIVE FOCUS</span>
          <span className="text-gold-light/75 font-semibold mt-1">VIDEO EDITING / MOTION DESIGN</span>
        </div>
        <button
          onClick={onExploreClick}
          className="flex flex-col items-center gap-2 hover:text-gold-light transition-colors duration-300 cursor-pointer"
          id="scroll-indicator-btn"
        >
          <span className="animate-bounce">SCROLL TO ENTER</span>
          <ChevronDown className="w-4 h-4 text-gold-light" />
        </button>
        <div className="hidden md:flex flex-col text-right">
          <span>PLATFORMS USED</span>
          <span className="text-gold-light/75 font-semibold mt-1">DAVINCI RESOLVE / AFTER EFFECTS</span>
        </div>
      </div>
    </section>
  );
}
