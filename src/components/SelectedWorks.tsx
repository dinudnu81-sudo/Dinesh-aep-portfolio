import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Play, Film, Clock, ArrowUpRight, Upload, Trash2 } from 'lucide-react';
import { parseVideoUrl } from '../utils/video';
import ViewportVideo from './ViewportVideo';

interface SelectedWorksProps {
  onProjectSelect: (project: Project) => void;
  projectVideos: Record<string, string>;
  onVideoUpload: (projectId: string, file: File) => void;
  onVideoRemove: (projectId: string) => void;
  onVideoUrlChange: (projectId: string, url: string) => void;
}

export default function SelectedWorks({ 
  onProjectSelect,
  projectVideos,
  onVideoUpload,
  onVideoRemove,
  onVideoUrlChange
}: SelectedWorksProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const categories = ['All', 'Lyrical Edits', 'Wedding Films', 'Motion Graphics', 'Movie Trailers', 'Talking Head Videos'];

  // Filter projects by category
  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section className="relative py-24 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden select-none">
      {/* Background warm soft atmospheric lighting */}
      <div className="absolute top-[10%] right-[-15%] w-[600px] h-[600px] bg-champagne/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-gold-light/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gold-light/10 pb-10 mb-16">
        <div className="space-y-3">
          <span className="font-mono text-[10px] text-gold-dark tracking-[0.3em] uppercase block font-semibold">
            // Selected Masterpieces
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory tracking-tight leading-none">
            FILM ARCHIVES
          </h2>
        </div>
        <p className="font-serif italic text-base text-gold-light/60 max-w-sm md:text-right">
          A handpicked selection of emotional narratives, intricate typography tracks, and custom grades.
        </p>
      </div>

      {/* Category Filter Pills (Minimal Cinematic Layout) */}
      <div className="flex flex-wrap gap-2.5 mb-12 font-modern">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2.5 rounded text-xs uppercase tracking-widest transition-all duration-300 font-medium cursor-pointer ${
              activeCategory === cat
                ? 'bg-gold-light text-luxury-black font-semibold'
                : 'bg-ivory/5 text-gold-light hover:bg-ivory/10 border border-gold-light/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Immersive Film strip grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isHovered = hoveredProject === project.id;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col bg-luxury-gray/30 rounded-xl overflow-hidden border border-gold-light/5 hover:border-gold-light/20 transition-all duration-500 shadow-xl cursor-pointer"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => onProjectSelect(project)}
              >
                {/* Visual Media Showcase Frame */}
                <div 
                  className="relative w-full aspect-video overflow-hidden bg-luxury-black group/media"
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const file = e.dataTransfer.files?.[0];
                    if (file && file.type.startsWith('video/')) {
                      onVideoUpload(project.id, file);
                    }
                  }}
                >
                  {/* Image/GIF background or uploaded video */}
                  {projectVideos[project.id] ? (() => {
                    const parsed = parseVideoUrl(projectVideos[project.id]);
                    if (parsed.type === 'youtube' || parsed.type === 'vimeo') {
                      return (
                        <iframe
                          src={parsed.url}
                          className="w-full h-full object-cover pointer-events-none scale-110 select-none"
                          allow="autoplay; fullscreen"
                          style={{ border: 'none' }}
                        />
                      );
                    } else {
                      return (
                        <ViewportVideo
                          src={parsed.url}
                          className="w-full h-full object-cover"
                        />
                      );
                    }
                  })() : (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-105 duration-[2s] transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {/* Dynamic Playback Line Overlay (Timeline representation) */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-luxury-black/60 z-20 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isHovered ? { width: '100%' } : { width: 0 }}
                      transition={{ duration: 2.5, ease: 'linear', repeat: Infinity }}
                      className="h-full bg-gradient-to-r from-gold-dark to-gold-light"
                    />
                  </div>

                  {/* Soft Light Leak overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-luxury-black/90 via-transparent to-champagne/10 opacity-60 z-10 transition-opacity duration-500" />
                  
                  {/* Floating Action Badge / Upload Video controls */}
                  <div className="absolute inset-0 z-30 opacity-0 group-hover/media:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center bg-luxury-black/75 backdrop-blur-[3px] p-4 text-center">
                    <p className="font-mono text-[9px] text-gold-light tracking-[0.2em] uppercase font-bold mb-1">
                      {projectVideos[project.id] ? "PREVIEW ACTIVE" : "PREVIEW READY"}
                    </p>
                    <p className="font-serif italic text-[10px] text-gold-light/60 mb-3 max-w-[220px]">
                      {projectVideos[project.id] 
                        ? "Click card to open case study, or update video below." 
                        : "Upload a file or paste any YouTube/Vimeo link."}
                    </p>
                    
                    <div className="flex items-center gap-1.5 justify-center w-full max-w-[240px]">
                      <label
                        htmlFor={`upload-video-${project.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 px-2.5 py-1.5 rounded bg-gold-light hover:bg-ivory text-luxury-black text-[9px] font-mono tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 uppercase font-bold shadow-lg text-center"
                      >
                        <Upload className="w-3 h-3" />
                        <span>Upload File</span>
                      </label>
                      
                      {projectVideos[project.id] && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onVideoRemove(project.id);
                          }}
                          className="px-2 py-1.5 rounded bg-red-950/85 hover:bg-red-800 text-red-200 border border-red-800/30 transition-all duration-300 cursor-pointer flex items-center gap-1 text-[9px] font-mono tracking-wider uppercase"
                          title="Remove custom video"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>

                    <div className="w-full max-w-[240px] mt-2.5 pt-2 border-t border-gold-light/10">
                      <input
                        type="text"
                        placeholder="Or paste YouTube, Vimeo, or file path..."
                        value={projectVideos[project.id] && !projectVideos[project.id].startsWith('blob:') ? projectVideos[project.id] : ''}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => {
                          onVideoUrlChange(project.id, e.target.value);
                        }}
                        className="w-full px-2 py-1 text-[9px] bg-luxury-black/90 border border-gold-light/20 rounded text-gold-light placeholder-gold-light/40 focus:outline-none focus:border-gold-light/60 font-mono transition-all duration-300 text-center"
                      />
                    </div>

                    <input
                      id={`upload-video-${project.id}`}
                      type="file"
                      accept="video/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          onVideoUpload(project.id, file);
                        }
                      }}
                      className="hidden"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>

                  {/* Floating Action Badge */}
                  <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="p-2.5 rounded-full bg-gold-light text-luxury-black shadow-lg">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Animated Film indicator */}
                  <div className="absolute left-4 top-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded bg-luxury-black/75 backdrop-blur-md border border-white/10 text-[9px] font-mono tracking-widest text-gold-light/90">
                    <Film className="w-3 h-3 text-gold-light animate-spin-slow" />
                    <span>{project.category.toUpperCase()}</span>
                  </div>
                </div>

                {/* Info Block (Glassmorphic) */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between glass-card relative z-10">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono text-gold-dark tracking-widest uppercase">
                      <span>{project.client}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {project.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-xl text-ivory tracking-wide group-hover:text-gold-light transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="font-serif text-sm text-gold-light/60 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Click to open case study cue */}
                  <div className="pt-4 border-t border-gold-light/5 flex items-center justify-between font-modern">
                    <span className="text-[10px] text-gold-light/55 tracking-widest group-hover:text-gold-light transition-colors duration-300 uppercase">
                      OPEN CASE STUDY
                    </span>
                    <span className="text-[11px] font-mono text-gold-light/30">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
