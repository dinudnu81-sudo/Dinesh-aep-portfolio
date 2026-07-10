import React, { ComponentType, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { SPECIALIZATIONS } from '../data';
import { Sparkles, Sliders, Contrast, Layers, Compass, Music, Heart, Video, Eye, EyeOff, Move, Upload, Trash2 } from 'lucide-react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Sparkles,
  Sliders,
  Contrast,
  Layers,
  Compass,
  Music,
  Heart,
  Video
};

export default function TheCraft() {
  const [parallax, setParallax] = useState<number>(0);
  const [layers, setLayers] = useState({
    hud: true,
    fg: true,
    mid: true,
    bg: true
  });
  const [hoverOffset, setHoverOffset] = useState({ x: 0, y: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

  const [bgVideoSrc, setBgVideoSrc] = useState<string>('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4');
  const [isBgDragging, setIsBgDragging] = useState(false);
  const bgFileInputRef = useRef<HTMLInputElement>(null);

  const handleBgFileChange = (file: File) => {
    if (file && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      setBgVideoSrc(url);
    }
  };

  const handleBgDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBgDragging(true);
  };

  const handleBgDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBgDragging(false);
  };

  const handleBgDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBgDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleBgFileChange(file);
    }
  };

  const resetBgToDefault = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBgVideoSrc('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4');
    if (bgFileInputRef.current) {
      bgFileInputRef.current.value = '';
    }
  };

  const handleViewportMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40; // -20 to 20 range
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30; // -15 to 15 range
    setHoverOffset({ x, y });
  };

  const handleViewportMouseLeave = () => {
    setHoverOffset({ x: 0, y: 0 });
  };

  const tools = SPECIALIZATIONS.filter(item => item.category === 'tools');
  const services = SPECIALIZATIONS.filter(item => item.category === 'services');

  return (
    <section className="relative py-24 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden select-none">
      {/* Background radial soft light-leaks */}
      <div className="absolute top-[50%] left-[-20%] w-[500px] h-[500px] bg-gold-light/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />

      {/* Title block */}
      <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
        <span className="font-mono text-[10px] text-gold-dark tracking-[0.3em] uppercase block font-semibold">
          // Craft & Mediums
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory tracking-tight leading-tight">
          THE ART OF EDITING
        </h2>
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold-light to-transparent mx-auto mt-6" />
        <p className="font-serif italic text-base md:text-lg text-gold-light/65 leading-relaxed">
          Merging state-of-the-art visual software suite with bespoke emotional pacing and creative storytelling.
        </p>
      </div>

      {/* Grid Container */}
      <div className="space-y-16">
        {/* Tier 1: Creative Instruments */}
        <div className="space-y-8">
          <div className="flex items-center gap-4 border-b border-gold-light/10 pb-4">
            <span className="font-mono text-xs text-gold-dark font-semibold">01 /</span>
            <h3 className="font-display text-lg tracking-[0.2em] text-ivory uppercase font-bold">
              THE CREATIVE SUITE
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((item, idx) => {
              const IconComponent = iconMap[item.iconName] || Sparkles;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="glass-card p-6 rounded-xl border border-gold-light/5 hover:border-gold-light/20 transition-all duration-500 relative group flex flex-col justify-between min-h-[260px]"
                >
                  {/* Subtle radial corner shine */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold-light/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="space-y-4">
                    <div className="p-3 w-fit rounded-lg bg-gold-light/5 border border-gold-light/15 text-gold-light group-hover:bg-gold-light/10 transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-lg text-ivory tracking-wide">
                      {item.title}
                    </h4>
                    <p className="font-serif italic text-xs text-gold-light/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-6">
                    {/* Proficiency progress bar */}
                    <div className="space-y-1 font-modern">
                      <div className="flex justify-between text-[10px] text-gold-light/50 tracking-wider">
                        <span>PROFICIENCY</span>
                        <span className="font-semibold text-gold-light">{item.proficiency}%</span>
                      </div>
                      <div className="w-full h-[2px] bg-ivory/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-gold-dark to-gold-light rounded-full"
                        />
                      </div>
                    </div>
                    {/* Tiny examples tags */}
                    <div className="flex flex-wrap gap-1">
                      {item.examples.slice(0, 2).map((ex) => (
                        <span key={ex} className="text-[9px] font-mono bg-luxury-black/50 text-gold-light/40 border border-gold-light/5 px-2 py-0.5 rounded">
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tier 2: Bespoke Services */}
        <div className="space-y-8">
          <div className="flex items-center gap-4 border-b border-gold-light/10 pb-4">
            <span className="font-mono text-xs text-gold-dark font-semibold">02 /</span>
            <h3 className="font-display text-lg tracking-[0.2em] text-ivory uppercase font-bold">
              CINEMATIC CAPABILITIES
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((item, idx) => {
              const IconComponent = iconMap[item.iconName] || Compass;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="glass-card p-6 rounded-xl border border-gold-light/5 hover:border-gold-light/20 transition-all duration-500 relative group flex flex-col justify-between min-h-[260px]"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold-dark/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="space-y-4">
                    <div className="p-3 w-fit rounded-lg bg-gold-dark/5 border border-gold-dark/15 text-gold-light group-hover:bg-gold-dark/10 transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-lg text-ivory tracking-wide">
                      {item.title}
                    </h4>
                    <p className="font-serif italic text-xs text-gold-light/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-6">
                    {/* Examples tags list */}
                    <div className="space-y-1.5">
                      <span className="text-[8px] font-mono tracking-widest text-gold-dark font-bold uppercase block">Core delivery</span>
                      <div className="flex flex-wrap gap-1">
                        {item.examples.map((ex) => (
                          <span key={ex} className="text-[9px] font-mono bg-luxury-black/50 text-gold-light/80 border border-gold-light/10 px-2 py-0.5 rounded">
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tier 3: 3D Spatial Compositing Chamber */}
        <div className="mt-24 pt-16 border-t border-gold-light/10 space-y-12" id="3d-composition-chamber">
          <div className="flex items-center gap-4 border-b border-gold-light/10 pb-4">
            <span className="font-mono text-xs text-gold-dark font-semibold">03 /</span>
            <h3 className="font-display text-lg tracking-[0.2em] text-ivory uppercase font-bold">
              3D SPATIAL COMPOSITING
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Interactive Control Deck */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="font-mono text-[9px] text-gold-light/60 tracking-widest bg-gold-light/5 border border-gold-light/10 px-2.5 py-1 rounded w-fit block uppercase font-bold">
                  Multi-Plane Depth Simulation
                </span>
                <h4 className="font-serif italic text-2xl md:text-3xl text-ivory">
                  Deconstructing Z-Space
                </h4>
                <p className="font-sans text-xs text-gold-light/75 leading-relaxed">
                  In cinematic visual effects, scenes are rarely flat. Dynamic 3D compositions split visual planes to recreate physical glass lens parallax, depth of field, and tracking HUD elements floating in true virtual coordinates.
                </p>
              </div>

              {/* Layer Controls */}
              <div className="space-y-4 bg-luxury-black/40 border border-gold-light/5 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-gold-dark tracking-widest font-bold uppercase block mb-2">Scene Layer Hierarchy</span>
                
                <div className="space-y-2">
                  {/* HUD Overlay */}
                  <div className="flex items-center justify-between p-2.5 rounded bg-luxury-black/60 border border-gold-light/5 hover:border-gold-light/15 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-light" />
                      <span className="font-mono text-xs text-ivory">L1 / Camera Reticle Overlay</span>
                    </div>
                    <button 
                      onClick={() => setLayers(prev => ({ ...prev, hud: !prev.hud }))}
                      className={`p-1.5 rounded hover:bg-gold-light/10 transition-colors ${layers.hud ? 'text-gold-light' : 'text-gold-light/30'}`}
                    >
                      {layers.hud ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Foreground Atmosphere */}
                  <div className="flex items-center justify-between p-2.5 rounded bg-luxury-black/60 border border-gold-light/5 hover:border-gold-light/15 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-light/80" />
                      <span className="font-mono text-xs text-ivory">L2 / Atmospheric Light Leaks</span>
                    </div>
                    <button 
                      onClick={() => setLayers(prev => ({ ...prev, fg: !prev.fg }))}
                      className={`p-1.5 rounded hover:bg-gold-light/10 transition-colors ${layers.fg ? 'text-gold-light' : 'text-gold-light/30'}`}
                    >
                      {layers.fg ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Midground Subject */}
                  <div className="flex items-center justify-between p-2.5 rounded bg-luxury-black/60 border border-gold-light/5 hover:border-gold-light/15 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-light/50" />
                      <span className="font-mono text-xs text-ivory">L3 / Core Vector Subject</span>
                    </div>
                    <button 
                      onClick={() => setLayers(prev => ({ ...prev, mid: !prev.mid }))}
                      className={`p-1.5 rounded hover:bg-gold-light/10 transition-colors ${layers.mid ? 'text-gold-light' : 'text-gold-light/30'}`}
                    >
                      {layers.mid ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Background Plate */}
                  <div className="flex items-center justify-between p-2.5 rounded bg-luxury-black/60 border border-gold-light/5 hover:border-gold-light/15 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-light/20" />
                      <span className="font-mono text-xs text-ivory">L4 / Infinite Cosmic Backplate</span>
                    </div>
                    <button 
                      onClick={() => setLayers(prev => ({ ...prev, bg: !prev.bg }))}
                      className={`p-1.5 rounded hover:bg-gold-light/10 transition-colors ${layers.bg ? 'text-gold-light' : 'text-gold-light/30'}`}
                    >
                      {layers.bg ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Parallax control */}
              <div className="space-y-3 bg-luxury-black/40 border border-gold-light/5 p-5 rounded-xl">
                <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-gold-dark font-bold uppercase">
                  <span>CAMERA PAN OFFSET</span>
                  <span className="text-gold-light">{parallax > 0 ? `+${parallax}` : parallax}°</span>
                </div>
                <input 
                  type="range" 
                  min="-30" 
                  max="30" 
                  value={parallax} 
                  onChange={(e) => setParallax(Number(e.target.value))}
                  className="w-full accent-gold-light h-1 bg-ivory/10 rounded-full appearance-none cursor-ew-resize focus:outline-none"
                />
                <p className="font-serif italic text-[10px] text-gold-light/40 text-center">
                  Drag the slider or hover over the 3D viewport on the right to tilt the virtual camera
                </p>
              </div>

              {/* Background Video Controls */}
              <div className="space-y-4 bg-luxury-black/40 border border-gold-light/5 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-gold-dark tracking-widest font-bold uppercase block">3D BACKGROUND MEDIA</span>
                <div className="flex flex-wrap gap-2">
                  <label
                    htmlFor="bg-video-upload"
                    className="flex-1 min-w-[120px] px-3 py-2 rounded bg-gold-light hover:bg-white text-luxury-black text-[10px] font-mono tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 uppercase font-bold shadow-lg text-center"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Background</span>
                  </label>

                  {bgVideoSrc !== 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' && (
                    <button
                      onClick={resetBgToDefault}
                      className="px-3 py-2 rounded bg-red-950/80 hover:bg-red-800 text-red-200 border border-red-800/30 text-[10px] font-mono tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 uppercase"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
                <input
                  id="bg-video-upload"
                  ref={bgFileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleBgFileChange(file);
                    }
                  }}
                  className="hidden"
                />
                <p className="font-serif italic text-[9px] text-gold-light/40 leading-relaxed text-center">
                  Drag any MP4/video file directly onto the 3D viewport on the right or click "Upload Background" to set your custom background.
                </p>
              </div>
            </div>

            {/* Live 3D Viewport Frame */}
            <div className="lg:col-span-7">
              <div 
                ref={viewportRef}
                onMouseMove={handleViewportMouseMove}
                onMouseLeave={handleViewportMouseLeave}
                onDragOver={handleBgDragOver}
                onDragLeave={handleBgDragLeave}
                onDrop={handleBgDrop}
                className={`relative w-full aspect-video bg-luxury-black/90 rounded-2xl border transition-all duration-300 overflow-hidden shadow-2xl group flex items-center justify-center cursor-crosshair ${
                  isBgDragging ? 'border-gold-light scale-[1.01]' : 'border-gold-light/10'
                }`}
                style={{ perspective: '1200px' }}
              >
                {/* Visual Camera Border Grid */}
                <div className="absolute inset-4 border border-white/5 pointer-events-none z-30" />
                <div className="absolute top-4 left-4 font-mono text-[8px] text-gold-light/30 tracking-widest z-30">REC [●] 24FPS</div>
                <div className="absolute top-4 right-4 font-mono text-[8px] text-gold-light/30 tracking-widest z-30">Z-DEPTH: ACTIVE</div>
                
                {/* Drag Over Visual Overlay */}
                {isBgDragging && (
                  <div className="absolute inset-0 bg-luxury-black/90 z-40 flex flex-col items-center justify-center border-2 border-dashed border-gold-light/50 m-4 rounded-xl pointer-events-none">
                    <Video className="w-12 h-12 text-gold-light animate-bounce mb-3" />
                    <p className="font-mono text-xs text-gold-light tracking-widest uppercase font-bold">Drop Video to Replace Background</p>
                  </div>
                )}

                {/* 3D Depth Canvas */}
                <div 
                  className="absolute inset-0 transition-transform duration-300 ease-out"
                  style={{ 
                    transform: `rotateY(${(parallax + hoverOffset.x) * 0.4}deg) rotateX(${hoverOffset.y * -0.4}deg)`,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Layer 4: Background Plate */}
                  {layers.bg && (
                    <video 
                      src={bgVideoSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-[-20%] w-[140%] h-[140%] object-cover transition-all duration-300 ease-out opacity-35 pointer-events-none"
                      style={{ 
                        transform: `translateZ(-150px) scale(1.35)`,
                      }}
                    />
                  )}

                  {/* Layer 3: Core Vector Subject */}
                  {layers.mid && (
                    <div 
                      className="absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out"
                      style={{ 
                        transform: `translateZ(0px) scale(1)`,
                      }}
                    >
                      <div className="w-40 h-40 rounded-full border-4 border-gold-light/10 flex items-center justify-center relative animate-[spin_40s_linear_infinite]">
                        <div className="absolute inset-4 rounded-full border-2 border-dashed border-gold-light/20 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold-dark/20 to-gold-light/25 border border-gold-light/50 flex items-center justify-center">
                            <Layers className="w-6 h-6 text-gold-light animate-pulse" />
                          </div>
                        </div>
                        {/* Orbiting particles */}
                        <div className="absolute w-2.5 h-2.5 rounded-full bg-gold-light -top-1 left-[50%] -translate-x-[50%]" />
                        <div className="absolute w-2 h-2 rounded-full bg-gold-light -bottom-1 left-[50%] -translate-x-[50%]" />
                      </div>
                    </div>
                  )}

                  {/* Layer 2: Atmospheric Light Leaks */}
                  {layers.fg && (
                    <div 
                      className="absolute inset-[-10%] transition-all duration-300 ease-out pointer-events-none mix-blend-screen"
                      style={{ 
                        transform: `translateZ(100px) scale(0.95)`,
                        backgroundImage: `radial-gradient(circle at 70% 30%, rgba(223, 211, 195, 0.15) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(184, 134, 11, 0.1) 0%, transparent 50%)`,
                        opacity: 0.95
                      }}
                    />
                  )}

                  {/* Layer 1: Camera Reticle Overlay */}
                  {layers.hud && (
                    <div 
                      className="absolute inset-0 transition-all duration-300 ease-out pointer-events-none flex items-center justify-center"
                      style={{ 
                        transform: `translateZ(180px) scale(0.85)`,
                      }}
                    >
                      {/* Interactive Focus Corners */}
                      <div className="w-[85%] h-[85%] border border-gold-light/25 relative">
                        {/* Corner Accents */}
                        <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-gold-light" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-gold-light" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-gold-light" />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-gold-light" />
                        
                        {/* Center crosshair */}
                        <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] flex items-center justify-center">
                          <div className="w-6 h-[1px] bg-gold-light/40" />
                          <div className="h-6 w-[1px] bg-gold-light/40 absolute" />
                          <div className="w-1.5 h-1.5 rounded-full border border-gold-light" />
                        </div>

                        {/* Animated waveform indicators or visual tags */}
                        <div className="absolute bottom-4 left-4 font-mono text-[7px] text-gold-light/40 flex items-center gap-2">
                          <Move className="w-3.5 h-3.5 animate-bounce" />
                          <span>PARALLAX TILT</span>
                        </div>

                        <div className="absolute bottom-4 right-4 font-mono text-[7px] text-gold-light/40 tracking-wider">
                          X: {Math.round((parallax + hoverOffset.x) * 10)} / Y: {Math.round(hoverOffset.y * 10)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Subtitle prompt */}
                <div className="absolute bottom-6 font-mono text-[9px] text-gold-light/35 tracking-[0.2em] uppercase bg-luxury-black/90 border border-white/5 px-3 py-1.5 rounded-full pointer-events-none">
                  Hover & Move cursor inside Viewport
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
