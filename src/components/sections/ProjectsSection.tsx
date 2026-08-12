'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles, ArrowRight, Eye, LayoutGrid } from 'lucide-react';
import { PROJECTS, Project } from '@/data/portfolioData';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { GithubIcon } from '@/components/ui/Icons';
import { Badge } from '@/components/ui/badge';

const CATEGORIES = ['All', 'Fullstack', '3D & AI', 'Web Apps'];

interface LaptopCardProps {
  project: Project;
  onSelect: (p: Project) => void;
  className?: string;
}

function LaptopCard({ project, onSelect, className = '' }: LaptopCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Only load iframe when card is visible in viewport, unload when not
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: '200px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`group cursor-pointer ${className}`}
      onClick={() => onSelect(project)}
      data-cursor="pointer"
    >
      {/* Laptop Mockup */}
      <div className="relative">
        {/* Laptop Screen */}
        <div className="relative rounded-t-xl border-[3px] border-b-0 border-[#3a3a3a] bg-[#1a1a1a] p-[6px] pt-[6px]">
          {/* Camera Notch */}
          <div className="absolute top-[2px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1">
            <div className="w-[6px] h-[6px] rounded-full bg-[#2a2a2a] border border-[#444]" />
          </div>

          {/* Screen Bezel */}
          <div className="relative w-full aspect-[16/10] rounded-[6px] overflow-hidden bg-black">
            {/* Lazy iframe — only mounts when visible */}
            {isVisible ? (
              <iframe
                src={project.liveUrl}
                title={project.title}
                className="w-[400%] h-[400%] origin-top-left border-0 pointer-events-none bg-zinc-900"
                style={{ transform: 'scale(0.25)' }}
                loading="lazy"
              />
            ) : (
              /* Placeholder when not visible */
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-white/10 border-t-white/40 rounded-full animate-spin" />
              </div>
            )}

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <span className="px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md text-white font-semibold text-sm flex items-center gap-2 border border-white/20 shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-300">
                <Eye className="w-4 h-4" />
                View Project
              </span>
            </div>

            {/* Category badge on screen */}
            <div className="absolute top-3 left-3 z-10">
              <Badge variant="secondary" className="bg-black/70 border border-white/15 text-white text-[10px] font-mono backdrop-blur-md px-2 py-0.5">
                {project.category}
              </Badge>
            </div>
          </div>
        </div>

        {/* Laptop Base / Chin */}
        <div className="relative">
          <div className="w-full h-[3px] bg-gradient-to-b from-[#2a2a2a] to-[#333]" />
          <div
            className="relative w-[108%] -left-[4%] h-[14px] bg-gradient-to-b from-[#3a3a3a] to-[#2a2a2a] rounded-b-xl"
            style={{ clipPath: 'polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)' }}
          >
            <div className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[15%] h-[3px] bg-[#444] rounded-full" />
          </div>
        </div>

        {/* Shadow under laptop */}
        <div className="absolute -bottom-3 left-[10%] right-[10%] h-6 bg-white/5 rounded-[50%] blur-xl" />
      </div>

      {/* Content Below Laptop */}
      <div className="mt-6 px-1">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-white group-hover:text-gray-200 transition-colors truncate pr-3">
            {project.title}
          </h3>
          <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" />
        </div>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 font-light leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="px-2 py-1 text-[11px] font-mono text-gray-500">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <span className="text-xs font-mono text-gray-500 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            {project.featured ? 'Featured' : 'Project'}
          </span>
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub"
              data-cursor="pointer"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white transition-colors"
              aria-label="Live Demo"
              data-cursor="pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-16 z-10 min-h-screen w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-xs font-mono mb-4"
        >
          <FolderGit2 className="w-3.5 h-3.5 text-white" />
          <span>PORTFOLIO SHOWCASE</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
        >
          Mohammad Aman Memon&apos;s Featured Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl text-gray-400 text-base mb-6"
        >
          Fullstack web platforms, AI prompt-to-code generators, real-time analytics engines, and WebGL experiences.
        </motion.p>
      </div>

      {/* Category Filter Tabs & Layout Toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-white/10">
        {/* Category Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-white text-black shadow-lg shadow-white/10'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
              data-cursor="pointer"
            >
              {cat}
            </button>
          ))}
        </div>


      </div>
      </div>

      {/* Main Showcase Rendering */}
      {/* Main Showcase Rendering */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-32">
          {filteredProjects.map((project) => (
            <LaptopCard
              key={project.id}
              project={project}
              onSelect={(p) => setActiveModalProject(p)}
            />
          ))}
        </div>
      </div>

      {/* Modal Dialog */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
