import { motion } from 'framer-motion';
import { developerInfo } from '@/data/developer';
import { getFeaturedProjects } from '@/data/projects';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SEOHead } from '@/components/seo/SEOHead';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { FloatingCodeIcons } from '@/components/ui/FloatingCodeIcons';

// Technology icons with their brand colors
const techSkills = [
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', color: '#F7DF1E' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', color: '#339933' },
  { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', color: '#FFFFFF' },
  { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', color: '#00599C' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', color: '#47A248' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', color: '#4169E1' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', color: '#4479A1' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', color: '#F05032' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', color: '#FFFFFF' },
  { name: 'GraphQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg', color: '#E10098' },
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', color: '#E34F26' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', color: '#1572B6' },
];

/**
 * Homepage with immersive hero section and featured projects grid
 * Showcases developer's best work with stunning animations
 */
export default function Home() {
  const featuredProjects = getFeaturedProjects();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <>
      <SEOHead />
      
      <div className="min-h-screen">
        {/* Hero Section - Full viewport with floating code icons */}
        <section className="relative h-screen w-full overflow-hidden bg-background">
          {/* Animated gradient blobs */}
          <motion.div
            className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Floating Code Icons */}
          <FloatingCodeIcons />
          
          {/* Animated grid pattern */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]">
            <motion.div 
              className="absolute inset-0" 
              style={{
                backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
              }}
              animate={{ backgroundPosition: ['0px 0px', '50px 50px'] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Hero Content */}
          <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 z-20">
            <motion.div
              className="text-center space-y-6 sm:space-y-8 max-w-5xl w-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Animated Badge */}
              <motion.div
                className="flex justify-center gap-2 mb-2 sm:mb-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ boxShadow: ['0 0 20px rgba(139, 92, 246, 0.3)', '0 0 40px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.3)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Badge 
                    variant="outline" 
                    className="text-xs sm:text-sm font-light px-3 sm:px-5 py-1.5 sm:py-2 border-purple-500/50 bg-purple-500/10 text-purple-600 dark:text-purple-300 backdrop-blur-sm"
                  >
                    <Sparkles className="size-3 mr-1 sm:mr-2" />
                    {developerInfo.tagline}
                  </Badge>
                </motion.div>
              </motion.div>

              {/* Main Title - Single Line with Glow Effect */}
              <motion.h1
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                {/* Glow effect behind text */}
                <motion.div
                  className="absolute inset-0 blur-3xl opacity-50"
                  animate={{
                    background: [
                      'radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, transparent 70%)',
                      'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)',
                      'radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, transparent 70%)',
                    ],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                
                <motion.span
                  className="relative block text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight whitespace-nowrap"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <motion.span
                    className="bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]"
                    animate={{
                      backgroundPosition: ['0% center', '200% center'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    Sahil
                  </motion.span>
                  <span className="text-foreground ml-2 sm:ml-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                    Kawadse
                  </span>
                </motion.span>
              </motion.h1>

              {/* Introduction */}
              <motion.p
                className="text-sm sm:text-base md:text-lg lg:text-xl font-light leading-relaxed text-muted-foreground max-w-2xl mx-auto px-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                {developerInfo.heroIntroduction}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 pt-4 sm:pt-8 px-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <motion.div 
                  whileHover={{ scale: 1.05, y: -2 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/portfolio"
                    className="group relative inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium overflow-hidden shadow-2xl shadow-purple-500/30"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500"
                      initial={{ x: '100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 text-sm sm:text-base">View Projects</span>
                    <ArrowRight className="size-4 relative z-10 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05, y: -2 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full border-2 border-border text-foreground font-medium hover:bg-accent hover:border-primary/50 transition-all duration-300 backdrop-blur-sm text-sm sm:text-base"
                  >
                    Get In Touch
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="absolute bottom-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <ScrollIndicator />
            </motion.div>
          </div>
        </section>

        {/* Skills Section with Animated Icons */}
        <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
          {/* Animated background elements */}
          <motion.div
            className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-purple-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 7, repeat: Infinity }}
          />
          
          <div className="max-w-6xl mx-auto relative">
            <ScrollReveal>
              <div className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-20">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-2 sm:mb-4"
                >
                  <Sparkles className="size-3 sm:size-4" />
                  My Tech Stack
                </motion.div>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                  Skills & <span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">Technologies</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg font-light text-muted-foreground max-w-2xl mx-auto px-2">
                  Technologies I work with to build amazing applications
                </p>
              </div>
            </ScrollReveal>

            {/* Animated Tech Icons Grid */}
            <motion.div 
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-6 md:gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {techSkills.map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.15, 
                    y: -10,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 }
                  }}
                  className="group relative flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-6 rounded-xl sm:rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 hover:bg-card transition-all duration-300 cursor-pointer"
                >
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at center, ${tech.color}20 0%, transparent 70%)`,
                    }}
                  />
                  
                  {/* Icon with floating animation */}
                  <motion.div
                    className="relative z-10"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <img 
                      src={tech.icon} 
                      alt={tech.name}
                      className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter drop-shadow-lg"
                    />
                  </motion.div>
                  
                  {/* Tech name */}
                  <span className="relative z-10 text-xs sm:text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors text-center">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Additional Skills Badges */}
            <ScrollReveal delay={0.3}>
              <motion.div 
                className="mt-16 flex flex-wrap justify-center gap-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {developerInfo.skills.softSkills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.1, y: -3 }}
                  >
                    <Badge 
                      variant="outline" 
                      className="px-4 py-2 text-sm bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border-primary/30 hover:border-primary/50 transition-all cursor-default"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </ScrollReveal>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-16 sm:py-24 md:py-32 relative overflow-hidden">
          {/* Animated background decorations */}
          <motion.div 
            className="absolute top-0 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-purple-500/10 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-0 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
          
          {/* Section Header */}
          <ScrollReveal>
            <div className="text-center mb-10 sm:mb-16 space-y-4 sm:space-y-6 px-4 sm:px-6 relative">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-cyan-500/10 text-cyan-500 text-xs sm:text-sm font-medium mb-2 sm:mb-4"
              >
                <Sparkles className="size-3 sm:size-4" />
                Recent Work
              </motion.div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                Featured <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">Projects</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-light max-w-2xl mx-auto px-2">
                A selection of my recent development work
              </p>
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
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
          <ScrollReveal delay={0.4}>
            <div className="flex justify-center mt-10 sm:mt-16 px-4 sm:px-6">
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/portfolio"
                  className="group inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-lg font-medium px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-primary/30 text-foreground hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
                >
                  <span>View All Projects</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="size-4 sm:size-5" />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </ScrollReveal>
        </section>

        {/* Call to Action Section */}
        <section className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 relative overflow-hidden">
          {/* Animated background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-cyan-500/5 to-purple-500/10"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="max-w-4xl mx-auto text-center relative">
            <ScrollReveal>
              <motion.div
                className="p-8 sm:p-12 md:p-16 rounded-3xl bg-card/50 backdrop-blur-md border border-border/50"
                whileHover={{ scale: 1.01 }}
              >
                <motion.div
                  className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center"
                  animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Sparkles className="size-10 text-white" />
                </motion.div>
                
                <motion.h2 
                  className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  Let's Build Something{' '}
                  <span className="text-purple-600 dark:text-cyan-400">Amazing</span>
                </motion.h2>
                
                <motion.p 
                  className="text-sm sm:text-base md:text-lg text-muted-foreground mb-8 sm:mb-10 max-w-2xl mx-auto"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  I'm currently open to new opportunities and exciting projects. 
                  Let's connect and discuss how we can work together!
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.div 
                    whileHover={{ scale: 1.05, y: -3 }} 
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-8 sm:px-10 py-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold text-base sm:text-lg shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
                    >
                      <span>Get In Touch</span>
                      <ArrowRight className="size-5" />
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </>
  );
}
