import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Film, Clock, Hammer, CheckCircle2, Milestone } from 'lucide-react';
import { Project } from '../types';
import BeforeAfterSlider from './BeforeAfterSlider';

interface CaseStudyModalProps {
  project: Project | null;
  projectVideos?: Record<string, string>;
  onClose: () => void;
}

export default function CaseStudyModal({ project, projectVideos = {}, onClose }: CaseStudyModalProps) {
  // Lock scroll when open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-luxury-black/95 backdrop-blur-xl p-4 md:p-8">
          {/* Close button - floating top right */}
          <button
            onClick={onClose}
            className="fixed top-4 right-4 md:top-8 md:right-8 z-50 p-3 rounded-full bg-ivory/5 hover:bg-ivory/10 border border-gold-light/20 text-gold-light hover:text-ivory hover:scale-110 transition-all duration-300 cursor-pointer"
            id="close-modal-btn"
            aria-label="Close Case Study"
          >
            <X className="w-6 h-6" />
          </button>

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="relative w-full max-w-5xl bg-luxury-gray/40 border border-gold-light/10 rounded-2xl overflow-hidden shadow-2xl my-8 glass-card"
          >
            {/* Immersive cinematic background glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-light/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Cinematic Video Embed / Highlight Frame */}
            <div className="relative w-full aspect-video bg-black">
              {projectVideos[project.id] ? (
                <video
                  src={projectVideos[project.id]}
                  controls
                  autoPlay
                  playsInline
                  className="absolute inset-0 w-full h-full object-contain"
                />
              ) : project.videoUrl ? (
                <iframe
                  src={project.videoUrl}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title={project.title}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 text-zinc-500">
                  <Film className="w-12 h-12 mb-3 text-gold-dark animate-pulse" />
                  <p className="font-mono text-xs">CINEMATIC PREVIEW GENERATING...</p>
                </div>
              )}
            </div>

            {/* Content Container */}
            <div className="p-6 md:p-10 space-y-10">
              {/* Header Details */}
              <div className="border-b border-gold-light/10 pb-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 text-[10px] font-mono tracking-widest bg-gold-light/10 text-gold-light border border-gold-light/20 rounded-full uppercase">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-mono text-gold-light/50 tracking-wider">
                    {project.year} Case Study
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-5xl text-ivory tracking-tight leading-tight">
                  {project.title}
                </h2>
                <p className="font-serif italic text-lg text-gold-light/80 mt-4 leading-relaxed max-w-3xl">
                  "{project.description}"
                </p>
              </div>

              {/* Technical Metadata Columns */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-luxury-black/30 p-6 rounded-xl border border-gold-light/5 font-modern">
                <div className="space-y-1">
                  <span className="text-[10px] text-gold-dark tracking-widest flex items-center gap-1.5 uppercase font-medium">
                    <User className="w-3.5 h-3.5" /> Client
                  </span>
                  <p className="text-sm font-medium text-ivory">{project.client}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gold-dark tracking-widest flex items-center gap-1.5 uppercase font-medium">
                    <Film className="w-3.5 h-3.5" /> Role
                  </span>
                  <p className="text-sm font-medium text-ivory">{project.role}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gold-dark tracking-widest flex items-center gap-1.5 uppercase font-medium">
                    <Calendar className="w-3.5 h-3.5" /> Year
                  </span>
                  <p className="text-sm font-medium text-ivory">{project.year}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gold-dark tracking-widest flex items-center gap-1.5 uppercase font-medium">
                    <Clock className="w-3.5 h-3.5" /> Duration
                  </span>
                  <p className="text-sm font-medium text-ivory">{project.duration}</p>
                </div>
              </div>

              {/* Detailed Explanation */}
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <h3 className="font-display text-xl text-ivory tracking-wide flex items-center gap-2">
                    <Milestone className="w-5 h-5 text-gold-dark" /> The Narrative Objective
                  </h3>
                  <p className="font-serif text-gold-light/90 leading-relaxed text-lg">
                    {project.detailedDescription}
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="font-display text-xl text-ivory tracking-wide flex items-center gap-2">
                    <Hammer className="w-5 h-5 text-gold-dark" /> Cutting Suite
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 text-xs font-mono bg-luxury-black text-gold-light border border-gold-light/10 rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Color Grading Slider */}
              <div className="space-y-4">
                <h3 className="font-display text-xl text-ivory tracking-wide">
                  Color Grading Blueprint
                </h3>
                <p className="font-serif text-sm text-gold-light/60 max-w-2xl">
                  Slide back and forth to examine the correction node pipeline. Note the conversion of flat, uncolored log footage (left) into warm, champagne twilight tones (right).
                </p>
                <BeforeAfterSlider
                  id={project.id}
                  beforeImage={project.beforeImage}
                  afterImage={project.afterImage}
                  beforeLabel="Raw flat log"
                  afterLabel="cinematic grade"
                />
              </div>

              {/* Challenges and Solutions */}
              <div className="grid md:grid-cols-2 gap-8 pt-4 border-t border-gold-light/10 font-modern">
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-red-400 font-semibold">
                    The Creative Challenges
                  </h4>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, idx) => (
                      <li key={idx} className="text-sm text-gold-light/75 flex items-start gap-3 leading-relaxed">
                        <span className="text-red-400/60 font-mono mt-0.5">[{idx + 1}]</span>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                    The Custom Solutions
                  </h4>
                  <ul className="space-y-3">
                    {project.solutions.map((solution, idx) => (
                      <li key={idx} className="text-sm text-gold-light/75 flex items-start gap-3 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Timeline Snapshot (Blueprint) */}
              {project.timelineSnapshot && (
                <div className="space-y-4 pt-6 border-t border-gold-light/10">
                  <h3 className="font-display text-xl text-ivory tracking-wide">
                    The Timeline Blueprint
                  </h3>
                  <p className="font-serif text-sm text-gold-light/60 max-w-2xl">
                    A snapshot representing the nested composition tracks and keyframed waveforms in the editor timeline.
                  </p>
                  <div className="rounded-xl overflow-hidden border border-gold-light/10 relative group">
                    <img
                      src={project.timelineSnapshot}
                      alt="Editor timeline map"
                      className="w-full object-cover max-h-[300px] filter saturate-[20%] opacity-50 group-hover:opacity-80 transition-opacity duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              )}

              {/* Action Button */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-3 font-modern text-xs tracking-widest uppercase bg-gold-light hover:bg-ivory text-luxury-black font-semibold rounded-lg transition-all duration-300 shadow-xl cursor-pointer"
                >
                  Return to Film Library
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
