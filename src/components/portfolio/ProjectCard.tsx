import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, Github } from 'lucide-react';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
  showCategory?: boolean;
  index?: number;
}

const categoryColors: Record<string, string> = {
  fullstack: 'from-pink-500 to-rose-500',
  backend: 'from-cyan-500 to-blue-500',
  frontend: 'from-green-500 to-emerald-500',
  mobile: 'from-orange-500 to-amber-500',
};

const categoryBg: Record<string, string> = {
  fullstack: 'bg-gradient-to-r from-pink-500 to-rose-500',
  backend: 'bg-gradient-to-r from-cyan-500 to-blue-500',
  frontend: 'bg-gradient-to-r from-green-500 to-emerald-500',
  mobile: 'bg-gradient-to-r from-orange-500 to-amber-500',
};

/**
 * Project card component with image, hover overlay, and smooth animations
 * Links directly to GitHub repository
 */
export function ProjectCard({ 
  project, 
  aspectRatio, 
  showCategory = true,
  index = 0 
}: ProjectCardProps) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const ratio = aspectRatio || 'landscape';
  
  const aspectRatioClasses = {
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[16/10]',
    square: 'aspect-square'
  };

  const githubUrl = project.githubUrl && project.githubUrl !== '#' 
    ? project.githubUrl 
    : 'https://github.com/sahil8303';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block relative overflow-hidden rounded-2xl sm:rounded-3xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className={cn('relative overflow-hidden bg-muted', aspectRatioClasses[ratio])}>
          {/* Loading placeholder */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 animate-pulse" />
          )}
          
          <motion.img
            src={project.coverImage}
            alt={project.title}
            className={cn(
              'absolute inset-0 w-full h-full object-cover transition-all duration-700',
              isLoaded ? 'opacity-100' : 'opacity-0',
              'group-hover:scale-110'
            )}
            loading={index < 6 ? 'eager' : 'lazy'}
            onLoad={() => setIsLoaded(true)}
          />
          
          {/* Gradient overlay - always visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
          
          {/* Animated border glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl sm:rounded-3xl"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: isHovered ? 1 : 0,
              boxShadow: isHovered ? `inset 0 0 30px rgba(34, 211, 238, 0.3), 0 0 40px rgba(168, 85, 247, 0.2)` : 'none'
            }}
            transition={{ duration: 0.3 }}
          />

          {/* GitHub Icon - Top Right */}
          <motion.div 
            className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10"
            initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              scale: isHovered ? 1 : 0.8,
              rotate: isHovered ? 0 : -180
            }}
            transition={{ duration: 0.4, type: "spring" }}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
          </motion.div>

          {/* Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 space-y-2 sm:space-y-3 overflow-hidden">
            {/* Category Badge */}
            {showCategory && (
              <motion.span 
                className={cn(
                  'inline-block px-3 py-1 text-[10px] sm:text-xs font-semibold text-white rounded-full capitalize shadow-lg',
                  categoryBg[project.category] || 'bg-gradient-to-r from-purple-500 to-cyan-500'
                )}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {project.category}
              </motion.span>
            )}
            
            {/* Title - truncated to prevent overflow */}
            <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] truncate">
              {project.title}
            </h3>
            
            {/* Description - Always visible but expands on hover */}
            <motion.p 
              className="text-white/70 text-xs sm:text-sm font-light line-clamp-2"
              initial={{ opacity: 0.7 }}
              animate={{ opacity: isHovered ? 1 : 0.7 }}
            >
              {project.description}
            </motion.p>
            
            {/* Tech Stack Tags */}
            <motion.div 
              className="flex flex-wrap gap-1.5 sm:gap-2 pt-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isHovered ? 1 : 0.6, y: isHovered ? 0 : 10 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {project.techStack?.slice(0, 4).map((tech, i) => (
                <motion.span 
                  key={tech}
                  className="px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs bg-white/10 text-white/90 rounded-full backdrop-blur-md border border-white/10"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
            
            {/* View Project Link */}
            <motion.div 
              className="flex items-center gap-2 text-cyan-400 text-xs sm:text-sm font-semibold pt-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <span>View on GitHub</span>
              <motion.div
                animate={{ x: isHovered ? [0, 5, 0] : 0 }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </div>

          {/* Corner accent */}
          <motion.div
            className={cn(
              "absolute top-0 left-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
              `bg-gradient-to-br ${categoryColors[project.category] || 'from-purple-500 to-cyan-500'}`
            )}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 0 100%)',
              filter: 'blur(30px)',
            }}
          />
        </div>
      </a>
    </motion.div>
  );
}
