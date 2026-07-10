import { motion } from 'motion/react';
import { Award, Film, Smile, Heart } from 'lucide-react';

export default function Creator() {
  const stats = [
    {
      id: 'stat-1',
      icon: <Film className="w-5 h-5 text-gold-light" />,
      value: '50+',
      label: 'Cinematic Videos Edited',
      desc: 'Music videos, weddings, and lyrical storytelling.'
    },
    {
      id: 'stat-2',
      icon: <Award className="w-5 h-5 text-gold-light" />,
      value: '5+',
      label: 'Elite Creative Clients',
      desc: 'Cooperating directly with premium brands and labels.'
    },
    {
      id: 'stat-3',
      icon: <Smile className="w-5 h-5 text-gold-light" />,
      value: '100%',
      label: 'Precision Delivery',
      desc: 'Frame-perfect cuts and high-quality colors.'
    },
    {
      id: 'stat-4',
      icon: <Heart className="w-5 h-5 text-gold-light" />,
      value: '60 FPS',
      label: 'Smooth Compositing',
      desc: 'Perfect After Effects and 3D kinetic renders.'
    }
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden select-none">
      {/* Background soft ambient lights */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-gold-dark/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-champagne/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="grid md:grid-cols-12 gap-12 items-center">
        {/* Creator Intro Columns (Left side: Narrative) */}
        <div className="md:col-span-7 space-y-8">
          <div className="space-y-3">
            <span className="font-mono text-[10px] text-gold-dark tracking-[0.3em] uppercase block font-semibold">
              // The Artist Behind the Suite
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory tracking-tight leading-tight">
              MEET DINESH
            </h2>
          </div>

          <div className="font-serif space-y-6 text-gold-light/80 text-lg md:text-xl leading-relaxed">
            <p className="italic">
              "For me, video editing isn't just about combining clips in a timeline—it is about carving out a heartbeat from raw files, establishing an emotional current, and pacing a visual journey that leaves a lasting impression."
            </p>
            <p className="text-base text-gold-light/70 font-sans font-light leading-relaxed">
              Based in India, I am a specialized **Creative Video Editor & Motion Designer** pursuing my Bachelor's degree in Computer Applications (B.Com). Combining computational architecture with cinematic intuition, I work with brands, wedding parties, and musical creators to craft story-driven high-end edits.
            </p>
          </div>

          {/* List of Specializations / Tags */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-gold-dark/60 tracking-widest uppercase">
              Primary Creative Services
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {[
                'After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Color Grading', 
                'Lyrical Video Editing', 'Motion Graphics', 'Wedding Films', 
                '3D Compositions', 'Talking Head Videos', 'Music Videos', 'Trailer Editing'
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full text-xs font-modern bg-ivory/5 text-gold-light/90 border border-gold-light/10 hover:border-gold-light hover:bg-gold-light/5 transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Statistic Cards (Right side: Elegant grid) */}
        <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-6 rounded-xl border border-gold-light/5 hover:border-gold-light/20 transition-all duration-500 relative group"
            >
              {/* Gold light sweep on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-light/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-gold-light/5 text-gold-light border border-gold-light/15 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div>
                  <h4 className="font-display text-2xl md:text-3xl font-bold text-ivory">
                    {stat.value}
                  </h4>
                  <p className="font-modern text-xs text-gold-light tracking-wide uppercase font-semibold">
                    {stat.label}
                  </p>
                </div>
              </div>
              <p className="font-serif italic text-xs text-gold-light/60 mt-3 pl-1 leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
