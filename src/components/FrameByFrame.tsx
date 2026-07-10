import { useState, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STEPS } from '../data';
import BeforeAfterSlider from './BeforeAfterSlider';
import { Compass, FileVideo, SlidersHorizontal, Sparkles, Type, Palette, Volume2, Film, ArrowRight } from 'lucide-react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Compass,
  FileVideo,
  SlidersHorizontal,
  Sparkles,
  Type,
  Palette,
  Volume2,
  Film,
};

export default function FrameByFrame() {
  const [activeStepId, setActiveStepId] = useState<number>(1);

  const activeStep = PROCESS_STEPS.find(step => step.id === activeStepId) || PROCESS_STEPS[0];
  const IconComponent = iconMap[activeStep.iconName] || Film;

  return (
    <section className="relative py-24 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden select-none">
      {/* Background ambient gold leak */}
      <div className="absolute top-[30%] left-[10%] w-[450px] h-[450px] bg-gold-dark/5 blur-[110px] rounded-full pointer-events-none" />

      {/* Title block */}
      <div className="space-y-4 mb-16 max-w-2xl border-l border-gold-light/20 pl-6 md:pl-8">
        <span className="font-mono text-[10px] text-gold-dark tracking-[0.3em] uppercase block font-semibold">
          // The Creative Pipeline
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory tracking-tight leading-none">
          FRAME BY FRAME
        </h2>
        <p className="font-serif italic text-base text-gold-light/60 pt-2 leading-relaxed">
          From abstract concepts to final broadcast masters, take a look at the exact steps involved in carving visual masterpieces.
        </p>
      </div>

      {/* Interactive Step Navigator Row */}
      <div className="flex overflow-x-auto pb-4 gap-2 mb-12 scrollbar-none border-b border-gold-light/5">
        {PROCESS_STEPS.map((step) => {
          const StepIcon = iconMap[step.iconName] || Film;
          const isActive = step.id === activeStepId;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStepId(step.id)}
              className={`flex items-center gap-3 px-5 py-4 rounded-lg text-xs uppercase tracking-widest transition-all duration-300 font-modern shrink-0 cursor-pointer border ${
                isActive
                  ? 'bg-gold-light/5 text-gold-light border-gold-light/45 shadow-lg'
                  : 'bg-transparent text-gold-light/40 hover:text-gold-light/75 border-transparent'
              }`}
            >
              <StepIcon className={`w-4 h-4 ${isActive ? 'text-gold-light' : 'text-gold-light/30'}`} />
              <span className="font-semibold">{step.id}. {step.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Step Detail Block */}
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Step narration */}
        <div className="lg:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-gold-dark font-bold bg-gold-light/10 border border-gold-light/20 px-3 py-1.5 rounded-md">
                  STEP 0{activeStep.id}
                </span>
                <span className="text-xs font-mono text-gold-light/50 tracking-wider">CREATIVE SUITE STAGE</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl text-ivory tracking-tight flex items-center gap-3">
                <IconComponent className="w-8 h-8 text-gold-light shrink-0" />
                {activeStep.title}
              </h3>

              <p className="font-serif italic text-lg md:text-xl text-gold-light/95 leading-relaxed">
                "{activeStep.description}"
              </p>

              <p className="font-sans font-light text-base text-gold-light/70 leading-relaxed pt-2">
                {activeStep.details}
              </p>

              {/* Progress visualizer footer */}
              <div className="pt-6 flex items-center gap-4 text-xs font-mono">
                {activeStep.id < 8 ? (
                  <button
                    onClick={() => setActiveStepId(activeStep.id + 1)}
                    className="flex items-center gap-2 text-gold-light hover:text-ivory transition-colors duration-300 group cursor-pointer"
                  >
                    <span>NEXT STAGE</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </button>
                ) : (
                  <span className="text-emerald-400 font-semibold tracking-widest uppercase">
                    [ COMPOSITION COMPLETED ]
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right column: Interactive Visual Media */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              {activeStep.beforeMedia && activeStep.afterMedia ? (
                // Before/after comparison slider
                <div className="space-y-3">
                  <BeforeAfterSlider
                    id={`process-${activeStep.id}`}
                    beforeImage={activeStep.beforeMedia}
                    afterImage={activeStep.afterMedia}
                    beforeLabel={activeStep.beforeLabel}
                    afterLabel={activeStep.afterLabel}
                  />
                  <p className="font-serif italic text-xs text-gold-light/50 text-center">
                    *Swipe back and forth on the handle above to compare active renders*
                  </p>
                </div>
              ) : (
                // Elegant themed abstract placeholder image for other steps
                <div className="relative aspect-video rounded-xl overflow-hidden border border-gold-light/10 bg-luxury-black/60 group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-luxury-black/90 via-transparent to-transparent z-10" />
                  <img
                    src={
                      activeStep.id === 1
                        ? 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800' // creative desk / notes
                        : activeStep.id === 3
                        ? 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800' // timeline workspace
                        : activeStep.id === 4
                        ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800' // motion design shapes
                        : activeStep.id === 5
                        ? 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800' // typography/code details
                        : activeStep.id === 7
                        ? 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=800' // soundboard
                        : 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800' // camera lens final
                    }
                    alt={activeStep.title}
                    className="w-full h-full object-cover opacity-45 group-hover:opacity-60 transform scale-100 group-hover:scale-105 duration-[2.5s] transition-all"
                    referrerPolicy="no-referrer"
                  />

                  {/* Icon reflection centering */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20 p-6 text-center space-y-3">
                    <div className="p-4 rounded-full bg-luxury-black/80 border border-gold-light/20 text-gold-light group-hover:scale-110 transition-transform duration-500">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.25em] text-gold-light font-bold uppercase">
                      ACTIVE {activeStep.title.toUpperCase()} PROTOCOL
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
