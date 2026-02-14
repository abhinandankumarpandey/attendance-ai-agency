
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, UserCheck, Layers } from 'lucide-react';
import loopVideo from './assests/A_loop_video_1080p_202601192015.mp4';

export const ExplorationSection: React.FC = () => {
  return (
    <section className="relative py-24 bg-black border-t border-neutral-900 overflow-hidden">
      {/* Grid Overlay Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-neutral-900/50 hidden lg:block" />
        <div className="absolute top-0 left-2/3 w-px h-full bg-neutral-900/50 hidden lg:block" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-neutral-900/50 hidden lg:block" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top Header Row within the grid concept */}
        <div className="flex flex-wrap items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-12 text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500">
            <a href="#" className="hover:text-white transition-colors">Lab Journal</a>
            <a href="#" className="hover:text-white transition-colors">Neural Assets</a>
            <a href="#" className="hover:text-white transition-colors">Frameworks</a>
          </div>
          <div className="hidden lg:block">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-600 text-right">
              Vetted by 50+ <br />Industry Partners
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0">

          {/* Left Column: Secondary Content */}
          <div className="lg:pr-12 lg:border-r border-neutral-900 space-y-24">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="relative w-24 h-32 bg-neutral-900 border border-neutral-800 rounded-sm overflow-hidden flex items-center justify-center group">
                <BookOpen className="w-8 h-8 text-neutral-700 group-hover:text-white transition-colors duration-500" />
                <div className="absolute top-1 right-1 w-2 h-2 bg-white/20 rounded-full" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-display font-medium text-white">Design Lab Journal</h4>
                <p className="text-xs text-neutral-500 leading-relaxed uppercase tracking-widest">
                  Archiving the evolution of generative <br />interface patterns.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="w-full aspect-[4/3] bg-neutral-900 border border-neutral-800 rounded-sm overflow-hidden grayscale contrast-125">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" alt="Lead Designer" className="w-full h-full object-cover opacity-60" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-display font-medium text-white">Visionary Architecture</h4>
                <p className="text-xs text-neutral-500 leading-relaxed uppercase tracking-widest">
                  Reimagining the canvas through<br />autonomous engineering.
                </p>
                <a href="#" className="inline-block text-[10px] font-bold border-b border-neutral-800 pb-1 pt-2 hover:border-white transition-colors">Read insight</a>
              </div>
            </motion.div>
          </div>

          {/* Center Column: Primary Content */}
          <div className="lg:px-12 space-y-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h3 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] tracking-tight text-white">
                Autonomous <br />
                interface <br />
                architecture
              </h3>
              <p className="text-xs text-neutral-600 uppercase tracking-[0.4em] font-bold">FEB 25 | SYSTEM No. 812</p>

              <button className="px-10 py-5 bg-white text-black text-sm font-display font-bold rounded-sm flex items-center gap-4 hover:bg-neutral-200 transition-all active:scale-95">
                Explore Framework
                <ArrowRight size={18} />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative group overflow-hidden rounded-sm py-12 px-6 border border-neutral-800"
            >
              {/* Background Video */}
              <div className="absolute inset-0 z-0">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700">
                  <source src={loopVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />
              </div>

              <div className="relative z-10 space-y-6">
                <h3 className="text-4xl md:text-5xl font-display font-bold leading-[0.9] tracking-tight text-white">
                  Neural <br />
                  Design Ops
                </h3>
                <p className="text-xs text-neutral-400 uppercase tracking-[0.4em] font-bold mix-blend-plus-lighter">JAN 25 | SYSTEM No. 794</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Community & Metrics */}
          <div className="lg:pl-12 lg:border-l border-neutral-900 flex flex-col justify-center lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12 lg:text-right"
            >
              <div className="space-y-4">
                <div className="flex lg:justify-end -space-x-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-neutral-800 overflow-hidden grayscale">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="space-y-1">
                  <p className="text-4xl font-display font-bold text-white">500+</p>
                  <p className="text-xs text-neutral-500 uppercase tracking-[0.2em] font-bold leading-relaxed">
                    Global Partners <br />Connected Daily
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex lg:justify-end">
                  <Layers className="text-white w-8 h-8 opacity-20" />
                </div>
                <div className="space-y-1">
                  <p className="text-4xl font-display font-bold text-white">2.4k</p>
                  <p className="text-xs text-neutral-500 uppercase tracking-[0.2em] font-bold leading-relaxed">
                    Neural Assets <br />Open for Sync
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Visual element placeholder inspired by the spheres */}
            <div className="mt-24 relative w-full flex justify-center lg:justify-end pointer-events-none">
              <div className="w-48 h-48 rounded-full border border-white/5 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border border-white/10 animate-pulse" />
                <div className="absolute w-4 h-4 bg-white/40 rounded-full blur-[1px]" style={{ top: '20%', right: '10%' }} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
