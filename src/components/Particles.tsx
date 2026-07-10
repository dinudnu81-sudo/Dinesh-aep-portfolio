import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface DustParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export default function Particles() {
  const [particles, setParticles] = useState<DustParticle[]>([]);

  useEffect(() => {
    // Generate static dust particles for elegant ambient drifting
    const count = 30;
    const generated: DustParticle[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage of screen width
      y: Math.random() * 100, // percentage of screen height
      size: Math.random() * 3 + 1, // 1px to 4px
      duration: Math.random() * 20 + 20, // 20s to 40s loops
      delay: Math.random() * -20, // start immediately in mid-animation
      opacity: Math.random() * 0.4 + 0.1, // subtle opacities
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-gold-light/40 blur-[0.5px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
          }}
          animate={{
            y: ['0px', '-120px', '0px'],
            x: ['0px', '40px', '0px'],
            opacity: [p.opacity, p.opacity * 1.8, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Large ambient glowing light leaks */}
      <div className="light-leak-one top-[10%] left-[-10%] opacity-35" />
      <div className="light-leak-two top-[45%] right-[-15%] opacity-20" />
      <div className="light-leak-one bottom-[15%] left-[5%] opacity-30" />
    </div>
  );
}
