'use client';

import { motion } from 'framer-motion';
import { 
  Code2, FileCode, Palette, Sparkles, Layers, 
  Boxes, Box, Zap, Shapes, PenTool, 
  Server, Database, Network, Cpu, Cloud, 
  GitBranch, Container, Wrench, CheckCircle2, Gauge, Cpu as TechIcon
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolioData';

// Icon lookup map to map string names in portfolioData to Lucide icons
const ICON_MAP: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5 text-emerald-400" />,
  FileCode: <FileCode className="w-5 h-5 text-teal-400" />,
  Palette: <Palette className="w-5 h-5 text-amber-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-emerald-300" />,
  Layers: <Layers className="w-5 h-5 text-cyan-400" />,
  Boxes: <Boxes className="w-5 h-5 text-emerald-400" />,
  Box: <Box className="w-5 h-5 text-amber-400" />,
  Zap: <Zap className="w-5 h-5 text-yellow-400" />,
  Shapes: <Shapes className="w-5 h-5 text-emerald-300" />,
  PenTool: <PenTool className="w-5 h-5 text-teal-400" />,
  Server: <Server className="w-5 h-5 text-emerald-400" />,
  Database: <Database className="w-5 h-5 text-amber-400" />,
  Network: <Network className="w-5 h-5 text-teal-400" />,
  Cpu: <Cpu className="w-5 h-5 text-cyan-400" />,
  Cloud: <Cloud className="w-5 h-5 text-sky-400" />,
  GitBranch: <GitBranch className="w-5 h-5 text-orange-400" />,
  Container: <Container className="w-5 h-5 text-teal-400" />,
  Wrench: <Wrench className="w-5 h-5 text-slate-300" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
  Gauge: <Gauge className="w-5 h-5 text-amber-400" />
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-28 px-4 sm:px-8 max-w-6xl mx-auto z-10">
      {/* Glow Backdrop */}
      <div className="glow-emerald right-0 top-1/4 opacity-30 pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4"
        >
          <TechIcon className="w-3.5 h-3.5 text-amber-400" />
          <span>TECH ARSENAL</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
        >
          Skills & <span className="text-gradient">Technology Stack</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl text-gray-400 text-base"
        >
          Comprehensive toolkit for building modern 3D graphics, cloud services, and interactive web applications.
        </motion.p>
      </div>

      {/* Skills Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILL_CATEGORIES.map((cat, catIdx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-white/10 hover:border-emerald-500/40 transition-all"
          >
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{cat.category}</h3>
                <p className="text-xs font-mono text-gray-400">{cat.description}</p>
              </div>

              {/* Skills Progress List */}
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                          {ICON_MAP[skill.iconName] || <Code2 className="w-4 h-4 text-emerald-400" />}
                        </div>
                        <span className="font-semibold text-gray-200 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-gray-500">{skill.experience}</span>
                        <span className="text-xs font-mono text-emerald-400">{skill.level}%</span>
                      </div>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden p-0.5 border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 shadow-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
