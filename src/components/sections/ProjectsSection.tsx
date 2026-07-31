'use client';

import { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles, ArrowRight, Eye, LayoutGrid } from 'lucide-react';
import { PROJECTS, Project } from '@/data/portfolioData';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { GithubIcon } from '@/components/ui/Icons';
import { Badge } from '@/components/ui/badge';

const CATEGORIES = ['All', 'Fullstack', '3D & AI', 'Web Apps'];

interface TiltCardProps {
  project: Project;
  onSelect: (p: Project) => void;
  className?: string;
}

function TiltCard({ project, onSelect, className = '' }: TiltCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`glass-card rounded-3xl overflow-hidden group flex flex-col justify-between cursor-pointer border border-white/10 hover:border-white/50 transition-all duration-300 shadow-xl ${className}`}
      onClick={() => onSelect(project)}
      data-cursor="pointer"
    >
      <div>
        {/* Project Image Preview */}
        <div className="relative w-full h-52 overflow-hidden bg-zinc-900">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out grayscale hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          
          {/* Top Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <Badge variant="secondary" className="bg-black/80 border border-white/15 text-white text-xs font-mono backdrop-blur-md">
              {project.category}
            </Badge>
          </div>

          {/* Quick Hover Quick Look Overlay */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="px-4 py-2 rounded-xl bg-black/90 text-white font-semibold text-xs flex items-center gap-2 border border-white/20 shadow-xl">
              <Eye className="w-4 h-4 text-white" />
              <span>View Case Study</span>
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gray-300 transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="text-gray-400 text-sm mb-6 line-clamp-2 font-light">
            {project.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 text-[11px] font-mono"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-1 text-[11px] font-mono text-gray-500">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 pb-6 pt-2 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-white" />
          Featured Build
        </span>
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
            aria-label="GitHub"
            data-cursor="pointer"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center"
            aria-label="Live Demo"
            data-cursor="pointer"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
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
          Featured Projects & Case Studies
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
            <TiltCard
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
