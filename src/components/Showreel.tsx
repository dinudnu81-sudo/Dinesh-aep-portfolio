import React, { useState, useRef } from 'react';
import { Film, Play, Volume2, Maximize, Activity, Upload, Trash2, Video } from 'lucide-react';
import { parseVideoUrl } from '../utils/video';
import ViewportVideo from './ViewportVideo';

interface ShowreelProps {
  videoSrc: string;
  onVideoSrcChange: (src: string, file?: File) => void;
}

export default function Showreel({ videoSrc, onVideoSrcChange }: ShowreelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileChange = (file: File) => {
    if (file && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      onVideoSrcChange(url, file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const resetToDefault = (e: React.MouseEvent) => {
    e.stopPropagation();
    onVideoSrcChange('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="relative py-24 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden select-none">
      {/* Ambient background glows */}
      <div className="absolute top-[20%] left-[-15%] w-[500px] h-[500px] bg-gold-light/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-champagne/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Header title */}
      <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
        <span className="font-mono text-[10px] text-gold-dark tracking-[0.3em] uppercase block font-semibold animate-pulse">
          // 2026 Production Highlight
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory tracking-tight leading-none">
          THE SHOWREEL
        </h2>
        <p className="font-serif italic text-base text-gold-light/60">
          A rapid, high-tempo montage showcasing dynamic pacing, keyframed motion designs, and custom color grades.
        </p>
      </div>

      {/* Widescreen Cinematic Screen Frame */}
      <div 
        className={`relative w-full aspect-[21/9] bg-black rounded-2xl overflow-hidden border transition-all duration-500 shadow-2xl group ${
          isDragging ? 'border-gold-light scale-[1.01] shadow-gold-light/10' : 'border-gold-light/10'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Cinematic Backlight Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-gold-light/10 via-champagne/15 to-gold-light/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

        {/* Video Element or YouTube/Vimeo Iframe */}
        {(() => {
          const parsed = parseVideoUrl(videoSrc);
          if (parsed.type === 'youtube' || parsed.type === 'vimeo') {
            return (
              <iframe
                src={parsed.url}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none scale-105"
                allow="autoplay; fullscreen"
                style={{ border: 'none' }}
              />
            );
          } else {
            return (
              <ViewportVideo
                src={parsed.url}
                className="absolute inset-0 w-full h-full object-cover"
              />
            );
          }
        })()}

        {/* Drag Over Visual Overlay */}
        {isDragging && (
          <div className="absolute inset-0 bg-luxury-black/90 z-30 flex flex-col items-center justify-center border-2 border-dashed border-gold-light/50 m-4 rounded-xl pointer-events-none">
            <Video className="w-12 h-12 text-gold-light animate-bounce mb-3" />
            <p className="font-mono text-xs text-gold-light tracking-widest uppercase">Drop Video to Replace Showreel</p>
          </div>
        )}

        {/* Hover Upload / Reset Controls Overlay */}
        <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none flex flex-col justify-between p-6">
          <div className="flex justify-between items-start w-full pointer-events-auto">
            <span className="font-mono text-[9px] text-gold-light/80 tracking-widest bg-luxury-black/80 px-2.5 py-1.5 rounded border border-gold-light/10 flex items-center gap-1.5 uppercase mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Live Preview Mode
            </span>

            <div className="flex flex-col items-end gap-2 max-w-[360px] w-full">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="showreel-upload"
                  className="px-3 py-1.5 rounded bg-gold-light hover:bg-white text-luxury-black text-[10px] font-mono tracking-widest transition-all duration-300 cursor-pointer flex items-center gap-1.5 uppercase font-bold shadow-lg"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File</span>
                </label>

                {videoSrc !== 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' && (
                  <button
                    onClick={resetToDefault}
                    className="px-3 py-1.5 rounded bg-red-950/80 hover:bg-red-800 text-red-200 border border-red-800/30 text-[10px] font-mono tracking-widest transition-all duration-300 cursor-pointer flex items-center gap-1.5 uppercase"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
              
              <input
                type="text"
                placeholder="Or paste YouTube / Vimeo link or local file path..."
                value={videoSrc && !videoSrc.startsWith('blob:') ? videoSrc : ''}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => {
                  onVideoSrcChange(e.target.value);
                }}
                className="w-full px-3 py-1.5 text-[10px] bg-luxury-black/95 border border-gold-light/25 rounded-md text-gold-light placeholder-gold-light/30 focus:outline-none focus:border-gold-light font-mono transition-all duration-300 text-center pointer-events-auto shadow-xl"
              />
            </div>

            <input
              id="showreel-upload"
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleFileChange(file);
                }
              }}
              className="hidden"
            />
          </div>

          <div className="w-full flex justify-between items-end">
            <div className="text-left">
              <p className="font-mono text-[10px] text-gold-light tracking-widest uppercase">PRACTICE AREA</p>
              <p className="font-serif italic text-xs text-gold-light/60">Drag any video file directly onto this screen to test playback</p>
            </div>
          </div>
        </div>

        {/* Cinematic Widescreen Letterbox Bars */}
        <div className="absolute top-0 left-0 right-0 h-4 md:h-8 bg-luxury-black/95 border-b border-white/5 pointer-events-none z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-4 md:h-8 bg-luxury-black/95 border-t border-white/5 pointer-events-none z-10" />

        {/* Screen Border Matte */}
        <div className="absolute inset-0 border-[1px] border-white/5 rounded-2xl pointer-events-none z-20" />
      </div>

      {/* Showreel Technical Spec Indicators (Footer) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 font-modern border-t border-gold-light/5 pt-8 max-w-4xl mx-auto text-center">
        <div className="space-y-1">
          <span className="text-[9px] text-gold-dark tracking-widest uppercase block font-medium">REEL VERSION</span>
          <p className="text-sm font-semibold text-ivory tracking-wide font-mono">v2.6.OFFICIAL</p>
        </div>
        <div className="space-y-1">
          <span className="text-[9px] text-gold-dark tracking-widest uppercase block font-medium">RESOLVING CODES</span>
          <p className="text-sm font-semibold text-ivory tracking-wide font-mono">DCI 4K RAW / 10-BIT</p>
        </div>
        <div className="space-y-1">
          <span className="text-[9px] text-gold-dark tracking-widest uppercase block font-medium">AUDIO CHANNELS</span>
          <p className="text-sm font-semibold text-ivory tracking-wide font-mono">5.1 SURROUND CAPABLE</p>
        </div>
        <div className="space-y-1">
          <span className="text-[9px] text-gold-dark tracking-widest uppercase block font-medium">FPS TIMELINES</span>
          <p className="text-sm font-semibold text-ivory tracking-wide font-mono">24.00fps CINEMATIC STANDARD</p>
        </div>
      </div>
    </section>
  );
}

