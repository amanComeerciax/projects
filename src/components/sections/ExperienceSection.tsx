'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { EXPERIENCES } from '@/data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 px-4 sm:px-8 max-w-5xl mx-auto z-10">
      {/* Background Radial Glow */}
      <div className="glow-gold left-10 bottom-10 opacity-30 pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4"
        >
          <Briefcase className="w-3.5 h-3.5 text-amber-400" />
          <span>CAREER PATH</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
        >
          Professional <span className="text-gradient">Experience</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl text-gray-400 text-base"
        >
          A history of driving frontend architecture, WebGL innovation, and high-impact engineering teams.
        </motion.p>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-12">
        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="relative"
          >
            {/* Timeline Glowing Node Dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border-2 border-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/50">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            </div>

            {/* Experience Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-emerald-500/40 transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>
                  <span className="text-sm font-semibold text-gradient-emerald block">
                    {exp.company}
                  </span>
                </div>

                <div className="flex flex-col items-end gap-1 text-xs font-mono text-gray-400">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5 text-emerald-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500">
                    <MapPin className="w-3 h-3" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                {exp.description}
              </p>

              {/* Achievements Bullet Points */}
              <div className="space-y-2 mb-6">
                {exp.achievements.map((achievement, aIdx) => (
                  <div key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                    <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Used */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
