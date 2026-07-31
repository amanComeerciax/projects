'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Activity } from 'lucide-react';
import { Project } from '@/data/portfolioData';
import { GithubIcon } from '@/components/ui/Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/10 z-10 my-8 max-h-[90vh] flex flex-col bg-zinc-950"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/80 border border-white/20 text-gray-300 hover:text-white hover:bg-zinc-800 transition-colors"
              aria-label="Close modal"
              data-cursor="pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Scrollable Content */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
              
              {/* Thumbnail Hero Image Header */}
              <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/10 bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-mono mb-2 inline-block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                      {project.title}
                    </h3>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-sm shadow-lg shadow-white/10 hover:scale-105 transition-transform flex items-center gap-1.5"
                      data-cursor="pointer"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-zinc-900 border border-white/20 text-gray-300 hover:text-white hover:scale-105 transition-all flex items-center justify-center"
                      aria-label="GitHub Repository"
                      data-cursor="pointer"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Tagline & Detailed Description */}
              <div>
                <h4 className="text-xl font-bold text-white mb-2">{project.tagline}</h4>
                <p className="text-gray-300 text-base leading-relaxed font-light">
                  {project.longDescription}
                </p>
              </div>

              {/* Metrics Grid */}
              {project.metrics && project.metrics.length > 0 && (
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-white" />
                    <span>Project Metrics & Impact</span>
                  </h5>
                  <div className="grid grid-cols-3 gap-4">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                        <span className="text-2xl font-extrabold text-white block">{metric.value}</span>
                        <span className="text-xs text-gray-400">{metric.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Features List */}
              {project.keyFeatures && (
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>Key Architecture Features</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.keyFeatures.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Pills */}
              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-white" />
                  <span>Technologies Used</span>
                </h5>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
