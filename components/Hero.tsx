
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Badge } from './Badge';
import { Bot, Sparkles, BarChart3, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

import videoBg from './assests/Cinematic_futuristic_black_202602141615_1u2ti.mp4';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  // Transform opacity based on scroll position
  const opacity = useTransform(scrollY, [0, 800], [1, 0.1]);

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center pt-24 md:pt-32 pb-12 overflow-hidden bg-transparent">
      {/* Background Video */}
      <motion.div
        style={{ opacity }}
        className="fixed inset-0 w-full h-full z-0"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={videoBg} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30" /> {/* Overlay for readability */}
      </motion.div>

      {/* Background Large Text - Pure minimalist style */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none opacity-[0.03] z-0">
        <h1 className="text-[25vw] font-display font-black leading-none tracking-tighter whitespace-nowrap">
          ATTENDANCE
        </h1>
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-center">
        {/* Top Badges Row */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Badge icon={<Bot size={14} />} text="AI Engineering" color="gray" delay={0.1} />
          <Badge icon={<ShieldCheck size={14} />} text="Secure Ops" color="gray" delay={0.2} />
          <Badge icon={<Globe size={14} />} text="Global Scale" color="gray" delay={0.3} />
        </div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-8"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] tracking-tight text-white">
            Attendance in<br />
            <span className="text-neutral-500">Digital Era</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
            <p className="text-lg md:text-xl text-neutral-400 max-w-md font-light leading-relaxed">
              Autonomous web experiences designed for the next generation of digital commerce.
            </p>
            <div className="h-px w-12 bg-neutral-800 hidden md:block"></div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group px-8 py-4 bg-white text-black rounded-full font-display font-bold text-lg flex items-center gap-3 transition-all"
            >
              Start Building
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </motion.div>

        {/* Feature Grid Replacement for Phone */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full border-t border-neutral-900 pt-12">
          <div className="space-y-4">
            <Sparkles className="text-white w-6 h-6" />
            <h3 className="text-white font-display text-xl">Intelligent UI</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">Interfaces that adapt in real-time to user behavior and environmental context.</p>
          </div>
          <div className="space-y-4">
            <BarChart3 className="text-white w-6 h-6" />
            <h3 className="text-white font-display text-xl">Predictive Growth</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">Data-driven architectures that forecast trends and optimize conversion automatically.</p>
          </div>
          <div className="space-y-4">
            <Bot className="text-white w-6 h-6" />
            <h3 className="text-white font-display text-xl">Neural CMS</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">Manage your content through an AI-first engine that writes, tags, and organizes for you.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
