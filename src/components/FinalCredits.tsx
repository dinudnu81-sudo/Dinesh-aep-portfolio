import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CREDITS } from '../data';
import { Mail, Instagram, Youtube, Send, X, Check, Heart, Play, Pause } from 'lucide-react';

export default function FinalCredits() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', category: 'Lyrical Edits', brief: '' });
  const [isPlayingCredits, setIsPlayingCredits] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', category: 'Lyrical Edits', brief: '' });
      setIsContactOpen(false);
    }, 2800);
  };

  return (
    <footer className="relative py-28 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden select-none border-t border-gold-light/10 mt-16">
      {/* Ambient background glows */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-light/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Theatrical Credit Roll Screen */}
      <div className="relative max-w-2xl mx-auto bg-luxury-black/60 p-8 rounded-2xl border border-gold-light/5 text-center space-y-8 overflow-hidden group">
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={() => setIsPlayingCredits(!isPlayingCredits)}
            className="p-1.5 rounded bg-ivory/5 text-gold-light/50 hover:text-gold-light border border-gold-light/10 hover:bg-ivory/10 transition-all cursor-pointer text-[10px] font-mono tracking-widest flex items-center gap-1.5"
            id="toggle-credits-play-btn"
          >
            {isPlayingCredits ? (
              <>
                <Pause className="w-3 h-3" /> PAUSE FILM CREDITS
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" /> ROLL FILM CREDITS
              </>
            )}
          </button>
        </div>

        <div className="space-y-1">
          <span className="font-mono text-[9px] tracking-[0.3em] text-gold-dark uppercase font-bold">
            // Cinematic Production Rolls
          </span>
          <h3 className="font-display text-lg tracking-[0.2em] text-ivory">
            FINAL CREDITS
          </h3>
        </div>

        {/* Animated scrolling credits pane */}
        <div className="h-[220px] overflow-hidden relative">
          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-luxury-black to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-luxury-black to-transparent z-10 pointer-events-none" />

          <motion.div
            animate={isPlayingCredits ? { y: ['120px', '-180px'] } : {}}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="space-y-6 font-modern text-xs py-4"
          >
            {CREDITS.map((credit, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                <span className="text-right text-gold-light/45 uppercase tracking-widest font-light">
                  {credit.role}
                </span>
                <span className="text-left text-ivory tracking-wider font-semibold uppercase">
                  {credit.name}
                </span>
              </div>
            ))}

            <div className="pt-6 text-[10px] font-mono text-gold-light/35 uppercase tracking-[0.35em]">
              THE END — THANK YOU FOR WATCHING
            </div>
          </motion.div>
        </div>
      </div>

      {/* Large Grand Call to Action */}
      <div className="text-center space-y-8 max-w-3xl mx-auto pt-24 pb-12">
        <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-gold-light/95 tracking-normal leading-tight">
          "Every great story starts with a conversation."
        </h2>

        {/* Master action button */}
        <div>
          <button
            onClick={() => setIsContactOpen(true)}
            className="px-8 py-4 bg-gold-light hover:bg-ivory text-luxury-black font-modern text-xs tracking-[0.25em] uppercase font-bold rounded-lg transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
            id="start-project-btn"
          >
            START YOUR PROJECT
          </button>
        </div>

        {/* Dynamic Social Links & Contacts */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-8 border-t border-gold-light/5 text-xs font-mono tracking-wider">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=dinudnu81@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gold-light/65 hover:text-gold-light transition-colors duration-300"
            id="email-contact-link"
          >
            <Mail className="w-4 h-4 text-gold-light" />
            <span>dinudnu81@gmail.com</span>
          </a>
          <span className="hidden sm:inline text-gold-light/20">|</span>
          <a
            href="https://www.instagram.com/dinesh_aep?igsh=MWQycGhiZnIyeHJpNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gold-light/65 hover:text-gold-light transition-colors duration-300"
            id="instagram-social-link"
          >
            <Instagram className="w-4 h-4 text-gold-light" />
            <span>INSTAGRAM</span>
          </a>
          <span className="hidden sm:inline text-gold-light/20">|</span>
          <a
            href="https://youtube.com/@dinesh_aep"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gold-light/65 hover:text-gold-light transition-colors duration-300"
            id="youtube-social-link"
          >
            <Youtube className="w-4 h-4 text-gold-light" />
            <span>YOUTUBE</span>
          </a>
        </div>

        <div className="pt-12 text-[10px] font-mono text-gold-light/30">
          DESIGNED WITH PASSION FOR FILM & PACING. ALL RIGHTS RESERVED ©2026.
        </div>
      </div>

      {/* Inquiry Drawer / Slide-out Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-luxury-black/90 backdrop-blur-md">
            {/* Backdrop close area */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsContactOpen(false)} />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 180 }}
              className="relative w-full max-w-md h-full bg-luxury-gray border-l border-gold-light/10 p-6 md:p-8 flex flex-col justify-between shadow-2xl z-10"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-gold-light/5">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-gold-dark tracking-widest uppercase block font-bold">
                      // Create Something Beautiful
                    </span>
                    <h3 className="font-display text-xl text-ivory tracking-wider uppercase font-semibold">
                      INQUIRY CONSOLE
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsContactOpen(false)}
                    className="p-2 rounded-full hover:bg-ivory/5 text-gold-light/50 hover:text-ivory transition-colors cursor-pointer"
                    id="close-inquiry-btn"
                    aria-label="Close Inquiry Console"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {isSent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Check className="w-6 h-6 animate-pulse" />
                    </div>
                    <h4 className="font-display text-lg text-ivory">INQUIRY DISPATCHED</h4>
                    <p className="font-serif text-sm text-gold-light/60">
                      Thank you for initiating the conversation. Dinesh will reach out to you within 24 frames (hours) with custom visual drafts.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 font-modern">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-gold-dark tracking-widest uppercase font-medium">Your Name</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Julian Alvarez"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-luxury-black/50 border border-gold-light/10 rounded-lg px-4 py-3 text-sm text-ivory focus:border-gold-light focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-gold-dark tracking-widest uppercase font-medium">Email Address</label>
                      <input
                        required
                        type="email"
                        placeholder="e.g. julian@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-luxury-black/50 border border-gold-light/10 rounded-lg px-4 py-3 text-sm text-ivory focus:border-gold-light focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-gold-dark tracking-widest uppercase font-medium">Project Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-luxury-black/50 border border-gold-light/10 rounded-lg px-4 py-3 text-sm text-ivory focus:border-gold-light focus:outline-none transition-colors"
                      >
                        <option value="Lyrical Edits">Lyrical Video Editing</option>
                        <option value="Wedding Films">Wedding Film Highlight</option>
                        <option value="Motion Graphics">Motion Graphics Ident</option>
                        <option value="Movie Trailers">Cinematic Trailer Edit</option>
                        <option value="Talking Head Videos">Social Content Suite</option>
                        <option value="Music Videos">Music Video Cut</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-gold-dark tracking-widest uppercase font-medium">Creative Brief</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Describe the mood, length, and sonic pacing you envision..."
                        value={formData.brief}
                        onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                        className="w-full bg-luxury-black/50 border border-gold-light/10 rounded-lg p-4 text-sm text-ivory focus:border-gold-light focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gold-light hover:bg-ivory text-luxury-black font-semibold text-xs tracking-widest uppercase rounded-lg transition-all duration-300 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                      id="submit-inquiry-btn"
                    >
                      <Send className="w-3.5 h-3.5" /> DISPATCH INQUIRY
                    </button>
                  </form>
                )}
              </div>

              {/* Console Footer */}
              <div className="pt-6 border-t border-gold-light/5 text-center flex items-center justify-center gap-1.5 font-mono text-[9px] text-gold-light/30">
                <Heart className="w-3 h-3 text-gold-dark" /> SECURE HANDSHAKE ACTIVE
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
