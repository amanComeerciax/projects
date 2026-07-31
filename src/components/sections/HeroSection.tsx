'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, ExternalLink, ChevronRight } from 'lucide-react';
import { CanvasWrapper } from '@/components/canvas/CanvasWrapper';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-28 pb-16 px-4 sm:px-8 overflow-hidden bg-grid-pattern">
      {/* Glow Radial Lights */}
      <div className="glow-emerald top-1/4 -left-32 animate-pulse-glow" />
      <div className="glow-gold bottom-1/4 -right-32 animate-pulse-glow" />

      {/* 3D R3F Canvas Container */}
      <div className="absolute inset-0 z-0 opacity-85">
        <CanvasWrapper />
      </div>

      {/* Overlay gradient mask to keep text hyper-readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950 z-0 pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-mono tracking-wide shadow-lg shadow-emerald-500/10 mb-8 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
          </span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Interactive 3D Experience</span>
        </motion.div>

        {/* Big Bold Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]"
        >
          MOHAMMAD <span className="text-gradient">AMAN MEMON</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400">
            FULL STACK & AI
          </span> ARCHITECT
        </motion.h1>

        {/* Subtitle / Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-base sm:text-xl text-gray-300 font-light mb-10 leading-relaxed text-balance"
        >
          {PERSONAL_INFO.tagline}
        </motion.p>

        {/* CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-amber-500 text-white font-semibold text-base shadow-xl shadow-emerald-600/30 hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
            data-cursor="pointer"
          >
            <span>Explore Works</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/80 border border-white/10 hover:border-emerald-500/50 text-gray-200 hover:text-white font-semibold text-base backdrop-blur-md hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
            data-cursor="pointer"
          >
            <span>Reach Out</span>
            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-emerald-400 transition-colors" />
          </a>
        </motion.div>

        {/* Quick Tech Pill Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-gray-400"
        >
          <span className="text-gray-500">Core Stack:</span>
          {['React.js', 'Next.js 14', 'TypeScript', 'MERN Architecture', 'AI Integrations', 'Three.js / R3F'].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Down Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 text-gray-400 hover:text-emerald-400 transition-colors flex flex-col items-center gap-2 group"
          data-cursor="pointer"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll Down</span>
          <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-emerald-400/40 animate-bounce">
            <ArrowDown className="w-4 h-4" />
          </div>
        </motion.a>
      </div>
    </section>
  );
}
