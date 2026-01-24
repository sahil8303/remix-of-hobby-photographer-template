import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
  showCategory?: boolean;
  index?: number;
}

const categoryColors: Record<string, string> = {
  fullstack: 'bg-pink-500',
  backend: 'bg-cyan-500',
  frontend: 'bg-green-500',
  mobile: 'bg-orange-500',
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
    landscape: 'aspect-[4/3]',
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
        className="group block relative overflow-hidden rounded-xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className={cn('relative overflow-hidden bg-muted', aspectRatioClasses[ratio])}>
          {/* Loading placeholder */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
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
          
          {/* Permanent gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* External Link Icon - Top Right */}
          <motion.div 
            className="absolute top-4 right-4 z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <ExternalLink className="w-5 h-5 text-white" />
            </div>
          </motion.div>

          {/* Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 space-y-3">
            {/* Category Badge */}
            {showCategory && (
              <span className={cn(
                'inline-block px-3 py-1 text-xs font-medium text-white rounded-full capitalize',
                categoryColors[project.category] || 'bg-primary'
              )}>
                {project.category}
              </span>
            )}
            
            {/* Title */}
            <h3 className="text-white text-xl md:text-2xl font-semibold tracking-wide">
              {project.title}
            </h3>
            
            {/* Description - Shows on hover */}
            <motion.p 
              className="text-white/80 text-sm font-light line-clamp-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: isHovered ? 1 : 0, height: isHovered ? 'auto' : 0 }}
              transition={{ duration: 0.3 }}
            >
              {project.description}
            </motion.p>
            
            {/* Tech Stack Tags - Shows on hover */}
            <motion.div 
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {project.techStack?.slice(0, 3).map((tech) => (
                <span 
                  key={tech}
                  className="px-2 py-1 text-xs bg-white/10 text-white/70 rounded backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
            
            {/* View Project Link - Shows on hover */}
            <motion.div 
              className="flex items-center gap-2 text-cyan-400 text-sm font-medium pt-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <span>View Project</span>
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </div>

          {/* Hover border effect */}
          <div className={cn(
            "absolute inset-0 border-2 rounded-xl transition-colors duration-300",
            isHovered ? "border-cyan-400/50" : "border-transparent"
          )} />
        </div>
      </a>
    </motion.div>
  );
}
