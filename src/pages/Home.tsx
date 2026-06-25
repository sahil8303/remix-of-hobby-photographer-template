import { motion } from 'framer-motion';
import { developerInfo } from '@/data/developer';
import { getFeaturedProjects } from '@/data/projects';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SEOHead } from '@/components/seo/SEOHead';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingCodeIcons } from '@/components/ui/FloatingCodeIcons';

// Technology icons - All technologies from resume
const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';
const techSkills = [
  // Languages
  { name: 'Java', icon: `${D}/java/java-original.svg` },
  { name: 'Python', icon: `${D}/python/python-original.svg` },
  { name: 'C++', icon: `${D}/cplusplus/cplusplus-original.svg` },
  { name: 'JavaScript', icon: `${D}/javascript/javascript-original.svg` },
  { name: 'SQL', icon: `${D}/azuresqldatabase/azuresqldatabase-original.svg` },
  { name: 'HTML', icon: `${D}/html5/html5-original.svg` },
  { name: 'CSS', icon: `${D}/css3/css3-original.svg` },
  // Frameworks & Tools
  { name: 'Node.js', icon: `${D}/nodejs/nodejs-original.svg` },
  { name: 'Express.js', icon: `${D}/express/express-original-wordmark.svg`, invert: true },
  { name: 'React.js', icon: `${D}/react/react-original.svg` },
  { name: 'FastAPI', icon: `${D}/fastapi/fastapi-original.svg` },
  { name: 'Spring Boot', icon: `${D}/spring/spring-original.svg` },
  // Databases
  { name: 'MySQL', icon: `${D}/mysql/mysql-original.svg` },
  { name: 'MongoDB', icon: `${D}/mongodb/mongodb-original.svg` },
  { name: 'SQLite', icon: `${D}/sqlite/sqlite-original.svg` },
  // Cloud & Infrastructure
  { name: 'AWS', icon: `${D}/amazonwebservices/amazonwebservices-original-wordmark.svg`, invert: true },
  { name: 'Docker', icon: `${D}/docker/docker-original.svg` },
  { name: 'Kubernetes', icon: `${D}/kubernetes/kubernetes-plain.svg` },
  { name: 'Linux', icon: `${D}/linux/linux-original.svg` },
  { name: 'Bash', icon: `${D}/bash/bash-original.svg`, invert: true },
  // Dev Tools
  { name: 'Git', icon: `${D}/git/git-original.svg` },
  { name: 'GitHub', icon: `${D}/github/github-original.svg`, invert: true },
  { name: 'Postman', icon: `${D}/postman/postman-original.svg` },
  { name: 'Jira', icon: `${D}/jira/jira-original.svg` },
];

/**
 * Homepage - Clean, professional design
 */
export default function Home() {
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      <SEOHead />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
          {/* Animated gradient blobs - keeping these */}
          <motion.div
            className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />

          {/* Floating Code Icons */}
          <FloatingCodeIcons />

          {/* Hero Content */}
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Small intro */}
              <motion.p
                className="text-muted-foreground text-sm sm:text-base tracking-widest uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {developerInfo.tagline}
              </motion.p>

              {/* Main Name */}
              <motion.h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <span className="text-foreground">{developerInfo.name.split(' ')[0]}</span>
                <br />
                <span className="text-muted-foreground/60">{developerInfo.name.split(' ')[1]}</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {developerInfo.heroIntroduction}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row justify-center gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Link
                  to="/portfolio"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:opacity-90 transition-opacity"
                >
                  View Projects
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 border border-border text-foreground font-medium rounded-full hover:bg-accent transition-colors"
                >
                  Get In Touch
                </Link>
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 10, 0] }}
              transition={{ delay: 1.5, y: { duration: 2, repeat: Infinity } }}
            >
              <ArrowDown className="size-5 text-muted-foreground" />
            </motion.div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-24 sm:py-32 px-6 relative overflow-hidden">
          {/* Background blobs */}
          <motion.div
            className="absolute top-20 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <div className="max-w-5xl mx-auto relative">
            <ScrollReveal>
              <div className="text-center mb-16">
                <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
                  Tech Stack
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                  Technologies I Use
                </h2>
              </div>
            </ScrollReveal>

            {/* Tech Icons - Simple grid */}
            <motion.div 
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {techSkills.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="flex flex-col items-center gap-3 p-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <img 
                    src={tech.icon} 
                    alt={tech.name}
                    className={`w-10 h-10 sm:w-12 sm:h-12 object-contain opacity-80 hover:opacity-100 transition-opacity ${(tech as any).invert ? 'dark:invert' : ''}`}
                  />
                  <span className="text-xs text-muted-foreground text-center">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-24 sm:py-32 relative overflow-hidden">
          {/* Background blobs */}
          <motion.div 
            className="absolute top-0 left-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
          
          <div className="max-w-6xl mx-auto px-6 relative">
            <ScrollReveal>
              <div className="text-center mb-16">
                <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
                  Portfolio
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                  Featured Projects
                </h2>
              </div>
            </ScrollReveal>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProjectCard
                    project={project}
                    aspectRatio="landscape"
                    showCategory={true}
                    index={index}
                  />
                </motion.div>
              ))}
            </div>

            {/* View All Link */}
            <motion.div 
              className="flex justify-center mt-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>View all projects</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 sm:py-32 px-6 relative overflow-hidden">
          {/* Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          <div className="max-w-3xl mx-auto text-center relative">
            <ScrollReveal>
              <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
                Available for Work
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Let's Work Together
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg mb-10 max-w-xl mx-auto">
                I'm currently open to new opportunities. Let's discuss how we can collaborate on your next project.
              </p>
              
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-10 py-4 bg-foreground text-background font-medium rounded-full hover:opacity-90 transition-opacity"
              >
                Get In Touch
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </>
  );
}
