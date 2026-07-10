import React, { useState, useRef, useEffect } from 'react';
import { Sliders } from 'lucide-react';

interface BeforeAfterSliderProps {
  id: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'RAW FOOTAGE',
  afterLabel = 'CINEMATIC GRADE',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleTouchEnd);
  };

  const startDrag = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    isDragging.current = true;
    
    if ('touches' in e) {
      document.addEventListener('touchmove', handleTouchMove, { passive: true });
      document.addEventListener('touchend', handleTouchEnd);
    } else {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video rounded-xl overflow-hidden glass-card select-none cursor-ew-resize group"
      onMouseDown={startDrag}
      onTouchStart={startDrag}
    >
      {/* After image (background) */}
      <img 
        src={afterImage} 
        alt="Graded cinematic footage" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />
      <div className="absolute right-4 bottom-4 px-3 py-1.5 text-[10px] font-mono tracking-widest bg-luxury-black/70 backdrop-blur-md rounded border border-gold-light/20 text-gold-light pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-80 uppercase">
        {afterLabel}
      </div>

      {/* Before image (clipped overlay) */}
      <div 
        className="absolute inset-0 w-full h-full object-cover overflow-hidden pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img 
          src={beforeImage} 
          alt="Raw footage logs" 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none filter grayscale-[30%] brightness-90"
          style={{ width: containerRef.current?.getBoundingClientRect().width || '100%', maxWidth: 'none' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute left-4 bottom-4 px-3 py-1.5 text-[10px] font-mono tracking-widest bg-luxury-black/70 backdrop-blur-md rounded border border-white/10 text-white/75 pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-80 uppercase">
          {beforeLabel}
        </div>
      </div>

      {/* Split slider bar line */}
      <div 
        className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold-light via-gold-dark to-gold-light shadow-lg pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle grip bubble */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-luxury-black/95 border border-gold-light flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-110 pointer-events-none">
          <Sliders className="w-4 h-4 text-gold-light rotate-90" />
        </div>
      </div>
    </div>
  );
}
