'use client';

import { motion } from 'framer-motion';
import { User, Code, Briefcase, FileText, CheckCircle2, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, STATS } from '@/data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-4 sm:px-8 max-w-6xl mx-auto z-10">
      {/* Background glow node */}
      <div className="glow-emerald -right-20 top-1/3 opacity-50 pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4"
        >
          <User className="w-3.5 h-3.5 text-amber-400" />
          <span>ABOUT MOHAMMAD AMAN MEMON</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
        >
          Engineering Scalable Apps & <span className="text-gradient">AI Integrations</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl text-gray-400 text-base sm:text-lg"
        >
          Passionate Full Stack Developer specializing in modern MERN architecture, Next.js 14, multi-model AI routing, and WebGL experiences.
        </motion.p>
      </div>

      {/* Main Content Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Personal Narrative Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-500/10 to-amber-500/0 rounded-bl-full pointer-events-none" />

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{PERSONAL_INFO.title}</h3>
                <p className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed mb-6 text-base sm:text-lg font-light">
              {PERSONAL_INFO.bio}
            </p>

            {/* Education Badge */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0 mt-0.5">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-amber-400 block uppercase tracking-wider">Education</span>
                <h4 className="text-sm font-bold text-white">{PERSONAL_INFO.education.degree}</h4>
                <p className="text-xs text-gray-400">{PERSONAL_INFO.education.institution} • {PERSONAL_INFO.education.period}</p>
              </div>
            </div>

            {/* Core Competencies Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                'Next.js 14 App Router Specialist',
                'MERN Stack Architecture',
                'AI Model Routing & RAG Pipelines',
                'WebRTC & Real-time WebSockets',
                'Tailwind CSS & Glassmorphism UI',
                'System Design & Docker Containerization'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-600/20 transition-all hover:scale-105"
              data-cursor="pointer"
            >
              Get In Touch
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400/50 text-gray-300 hover:text-white font-semibold text-sm transition-all flex items-center gap-2 hover:scale-105"
              data-cursor="pointer"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Stats Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 grid grid-cols-2 gap-4"
        >
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {idx === 0 && <GraduationCap className="w-5 h-5 text-emerald-400" />}
                {idx === 1 && <Code className="w-5 h-5 text-amber-400" />}
                {idx === 2 && <Briefcase className="w-5 h-5 text-teal-400" />}
                {idx === 3 && <Sparkles className="w-5 h-5 text-amber-400" />}
              </div>

              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight block mb-1 group-hover:text-gradient">
                  {stat.value}
                </span>
                <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
