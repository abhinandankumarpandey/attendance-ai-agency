
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import videoBg from './assests/Cinematic_futuristic_black_202602141615_1u2ti.mp4';

export const FeatureSection: React.FC = () => {
  return (
    <section className="relative py-24 md:py-40 bg-black overflow-hidden px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        {/* Left Side: Headline and Geometric Visual */}
        <div className="space-y-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white max-w-md"
          >
            Discover our <br />
            <span className="text-neutral-600">future-proof</span> <br />
            systems
          </motion.h2>

          {/* Abstract Wireframe Visual */}
          <div className="relative group">
            <div className="relative w-full aspect-square max-w-lg mx-auto bg-black border border-neutral-900 rounded-sm flex items-center justify-center p-8 overflow-hidden z-0">
              {/* Video Background */}
              <div className="absolute inset-0 z-[-1]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover opacity-80"
                >
                  <source src={videoBg} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/60" /> {/* Darker overlay for text contrast */}
              </div>

              {/* Decorative Grid Lines */}
              <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

              {/* Corner Accents */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-white/40 rounded-full" />
              <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-white/40 rounded-full" />
              <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-white/40 rounded-full" />
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-white/40 rounded-full" />

              {/* Center Symbol (Wing/Bar Motif) */}
              <div className="relative flex items-end gap-1.5 z-10">
                {[12, 24, 48, 64, 48, 24, 12].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: h * 1.5 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 1, ease: "circOut" }}
                    className="w-1.5 md:w-2 bg-white rounded-full opacity-80"
                  />
                ))}
              </div>

              {/* Inner perspective borders */}
              <div className="absolute inset-12 border border-neutral-800 pointer-events-none" />
              <div className="absolute inset-24 border border-neutral-800 pointer-events-none" />

              {/* Subtle Glow beneath the bars */}
              <div className="absolute bottom-[40%] left-1/2 -translate-x-1/2 w-32 h-32 bg-white/5 blur-3xl rounded-full" />
            </div>

            <div className="mt-8 flex items-center justify-between text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold text-neutral-600 border-t border-neutral-900 pt-4">
              <span>MODEL: v2.5.0-ALPHA</span>
              <span className="text-white">ATTENDANCE // NEURAL ENGINE</span>
            </div>
          </div>
        </div>

        {/* Right Side: Description and Action */}
        <div className="lg:pt-48 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <h3 className="text-3xl md:text-5xl font-display font-medium text-white">
              Neural Systems
            </h3>

            <p className="text-lg md:text-xl text-neutral-500 leading-relaxed font-light">
              Attendance builds at the frontier of human-machine interaction. Our core methodologies span Generative UI, Predictive User Flows, and Neural Content Engines—technologies that redefine how brands connect, evolve, and scale in the automated era.
            </p>

            <p className="text-sm md:text-base text-neutral-600 leading-relaxed max-w-lg">
              We don't just design websites; we architect digital organisms that learn from every interaction. By integrating deep learning into the presentation layer, we ensure your brand remains relevant and performant in the decades ahead.
            </p>

            <motion.button
              whileHover={{ x: 10 }}
              className="flex items-center gap-3 text-white font-display text-lg group pt-4"
            >
              <span className="border-b border-neutral-700 group-hover:border-white transition-colors pb-1">Learn more</span>
              <div className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUpRight size={20} />
              </div>
            </motion.button>
          </motion.div>

          {/* Minimalist Sub-features */}
          <div className="grid grid-cols-2 gap-8 pt-12 border-t border-neutral-900">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest text-neutral-600">Cognitive UX</p>
              <p className="text-white text-sm">Self-optimizing flows based on intent.</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest text-neutral-600">Elastic Branding</p>
              <p className="text-white text-sm">Visuals that shift to match user sentiment.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
