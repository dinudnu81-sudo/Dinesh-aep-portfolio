import { motion } from 'motion/react';
import { EXPERIENCE_LIST, EDUCATION_LIST } from '../data';
import { Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section className="relative py-24 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden select-none">
      {/* Background ambient light */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-gold-light/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="grid lg:grid-cols-12 gap-16">
        {/* Experience Column (Left Side: 7 Cols) */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-3">
            <span className="font-mono text-[10px] text-gold-dark tracking-[0.3em] uppercase block font-semibold">
              // Timeline of Cuts
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight leading-none flex items-center gap-4">
              <Briefcase className="w-8 h-8 text-gold-light" /> PROFESSIONAL EXP.
            </h2>
          </div>

          <div className="space-y-12">
            {EXPERIENCE_LIST.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="relative pl-8 border-l border-gold-light/15 space-y-4 group"
              >
                {/* Timeline node bubble */}
                <div className="absolute left-[-5px] top-1.5 w-[9px] h-[9px] rounded-full bg-luxury-black border-2 border-gold-light group-hover:scale-125 transition-transform duration-300" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl text-ivory tracking-wide">
                      {exp.role}
                    </h3>
                    <p className="font-modern text-sm text-gold-light/75 font-medium mt-1">
                      {exp.company}
                    </p>
                  </div>
                  <span className="px-3 py-1 font-mono text-[10px] tracking-wider text-gold-light bg-gold-light/10 border border-gold-light/15 rounded-full w-fit">
                    {exp.period}
                  </span>
                </div>

                <p className="font-serif italic text-base text-gold-light/75 leading-relaxed pt-2">
                  {exp.description}
                </p>

                <ul className="space-y-3 pt-4 font-modern">
                  {exp.bulletPoints.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="text-sm text-gold-light/70 flex items-start gap-3 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Column (Right Side: 5 Cols) */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-3">
            <span className="font-mono text-[10px] text-gold-dark tracking-[0.3em] uppercase block font-semibold">
              // Academic Roots
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight leading-none flex items-center gap-4">
              <GraduationCap className="w-8 h-8 text-gold-light" /> EDUCATION
            </h2>
          </div>

          <div className="space-y-12">
            {EDUCATION_LIST.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                className="relative pl-8 border-l border-gold-light/15 space-y-4 group"
              >
                <div className="absolute left-[-5px] top-1.5 w-[9px] h-[9px] rounded-full bg-luxury-black border-2 border-gold-light group-hover:scale-125 transition-transform duration-300" />

                <div className="flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl text-ivory tracking-wide leading-tight">
                      {edu.degree}
                    </h3>
                    <p className="font-modern text-sm text-gold-light/75 font-medium mt-1">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="px-3 py-1 font-mono text-[10px] tracking-wider text-gold-light bg-gold-light/10 border border-gold-light/15 rounded-full w-fit">
                    {edu.period}
                  </span>
                </div>

                <p className="font-serif italic text-base text-gold-light/70 leading-relaxed pt-2">
                  {edu.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
