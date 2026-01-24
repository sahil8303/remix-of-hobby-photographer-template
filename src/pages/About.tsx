import { motion } from 'framer-motion';
import { Linkedin, Github, GraduationCap, Briefcase, Award, BookOpen, Sparkles, ArrowRight, MapPin, Mail, Calendar, Download } from 'lucide-react';
import { developerInfo } from '@/data/developer';
import { SEOHead } from '@/components/seo/SEOHead';
import { Badge } from '@/components/ui/badge';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Link } from 'react-router-dom';

/**
 * About page with developer biography and professional information
 * Features modern design with animations and gradient effects
 */
export default function About() {
  return (
    <>
      <SEOHead
        title="About"
        description={`Learn about ${developerInfo.name}, ${developerInfo.tagline}. ${developerInfo.biography.split('\n\n')[0]}`}
        image={developerInfo.portraitImage}
      />
      
      <div className="min-h-screen">
        {/* Hero Section with Gradient Background */}
        <section className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Animated background elements */}
          <motion.div
            className="absolute top-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/20 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/20 rounded-full blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-500 text-sm font-medium"
              >
                <Sparkles className="size-4" />
                About Me
              </motion.div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Hello, I'm{' '}
                <span className="bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                  {developerInfo.name.split(' ')[0]}
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto">
                {developerInfo.tagline} passionate about building scalable web applications
              </p>
            </motion.div>
          </div>
        </section>

        {/* Portrait and Bio Section */}
        <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Portrait Image with Effects */}
              <ScrollReveal>
                <motion.div
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Glow effect */}
                  <motion.div
                    className="absolute -inset-4 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl border border-border/50">
                    <img
                      src={developerInfo.portraitImage}
                      alt={developerInfo.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    
                    {/* Floating info card */}
                    <motion.div
                      className="absolute bottom-4 left-4 right-4 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="flex items-center gap-3 text-white">
                        <MapPin className="size-4 text-cyan-400" />
                        <span className="text-sm font-medium">{developerInfo.location}</span>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Social Links & Resume Download */}
                  <div className="flex flex-wrap items-center gap-3 mt-6 justify-center lg:justify-start">
                    {developerInfo.socialLinks.github && (
                      <motion.a
                        href={developerInfo.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-card border border-border rounded-xl hover:bg-primary/10 hover:border-primary/50 transition-all group"
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="size-5 group-hover:text-primary transition-colors" />
                      </motion.a>
                    )}
                    {developerInfo.socialLinks.linkedin && (
                      <motion.a
                        href={developerInfo.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-card border border-border rounded-xl hover:bg-primary/10 hover:border-primary/50 transition-all group"
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Linkedin className="size-5 group-hover:text-primary transition-colors" />
                      </motion.a>
                    )}
                    <motion.a
                      href={`mailto:${developerInfo.email}`}
                      className="p-3 bg-card border border-border rounded-xl hover:bg-primary/10 hover:border-primary/50 transition-all group"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Mail className="size-5 group-hover:text-primary transition-colors" />
                    </motion.a>
                    
                    {/* Resume Download Button */}
                    <motion.a
                      href="/resume/Sahil_Kawadse_Resume.pdf"
                      download="Sahil_Kawadse_Resume.pdf"
                      className="inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-xl font-medium text-sm hover:opacity-90 transition-opacity"
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Download className="size-4" />
                      Resume
                    </motion.a>
                  </div>
                </motion.div>
              </ScrollReveal>

              {/* Biography */}
              <ScrollReveal delay={0.2}>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <Badge variant="outline" className="px-3 py-1 border-cyan-500/50 text-cyan-500">
                      {developerInfo.availability}
                    </Badge>
                    
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                      Building the Future,{' '}
                      <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
                        One Line at a Time
                      </span>
                    </h2>
                  </div>

                  <div className="space-y-4 text-muted-foreground">
                    {developerInfo.biography.split('\n\n').map((paragraph, index) => (
                      <motion.p
                        key={index}
                        className="text-sm sm:text-base md:text-lg font-light leading-relaxed"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    {[
                      { label: 'CGPA', value: developerInfo.education.cgpa, icon: '📊' },
                      { label: 'Projects', value: '10+', icon: '🚀' },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className="p-5 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/30 dark:border-purple-500/20 backdrop-blur-sm"
                        whileHover={{ scale: 1.05, y: -5 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{stat.icon}</span>
                        </div>
                        <p className="text-3xl sm:text-4xl font-bold text-purple-600 dark:text-purple-400">
                          {stat.value}
                        </p>
                        <p className="text-sm text-muted-foreground font-medium mt-1">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl"
          />
          
          <div className="max-w-4xl mx-auto relative">
            <ScrollReveal>
              <div className="text-center space-y-4 mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 text-sm font-medium"
                >
                  <GraduationCap className="size-4" />
                  Education
                </motion.div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold pb-1">
                  Academic{' '}
                  <span className="text-green-500 dark:text-green-400">Background</span>
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <motion.div
                className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 relative overflow-hidden"
                whileHover={{ scale: 1.01 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 rounded-full blur-3xl" />
                
                <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="size-8 sm:size-10 text-white" />
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold">{developerInfo.education.degree}</h3>
                    <p className="text-lg text-muted-foreground">{developerInfo.education.institution}</p>
                    <div className="flex flex-wrap gap-3 text-sm">
                      <Badge variant="secondary" className="gap-1">
                        <MapPin className="size-3" />
                        {developerInfo.education.location}
                      </Badge>
                      <Badge variant="secondary" className="gap-1">
                        <Calendar className="size-3" />
                        {developerInfo.education.period}
                      </Badge>
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                        CGPA: {developerInfo.education.cgpa}
                      </Badge>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="text-center space-y-4 mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-500 text-sm font-medium"
                >
                  <Briefcase className="size-4" />
                  Experience
                </motion.div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold pb-1">
                  Work{' '}
                  <span className="text-blue-500 dark:text-blue-400">Experience</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="space-y-6">
              {developerInfo.experience.map((exp, index) => (
                <ScrollReveal key={index} delay={0.1 * (index + 1)}>
                  <motion.div
                    className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 relative overflow-hidden"
                    whileHover={{ scale: 1.01, y: -5 }}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />
                    
                    <div className="relative">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0">
                          <Briefcase className="size-7 text-white" />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-xl sm:text-2xl font-bold">{exp.title}</h3>
                          <p className="text-lg text-muted-foreground">{exp.company}</p>
                          <Badge variant="outline" className="mt-2 text-xs">
                            {exp.period}
                          </Badge>
                        </div>
                      </div>
                      
                      <ul className="space-y-3 mt-4">
                        {exp.description.map((item, i) => (
                          <motion.li 
                            key={i} 
                            className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates & Extracurricular Grid */}
        <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <motion.div
            className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
          />
          
          <div className="max-w-6xl mx-auto relative">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Certificates */}
              <div>
                <ScrollReveal>
                  <div className="space-y-4 mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-500 text-sm font-medium"
                    >
                      <Award className="size-4" />
                      Certificates
                    </motion.div>
                    <h2 className="text-2xl sm:text-3xl font-bold">
                      Certifications
                    </h2>
                  </div>
                </ScrollReveal>

                <div className="space-y-4">
                  {developerInfo.certificates.map((cert, index) => (
                    <ScrollReveal key={index} delay={0.1 * (index + 1)}>
                      <motion.div
                        className="p-5 rounded-xl bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20"
                        whileHover={{ scale: 1.02, x: 5 }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                            <Award className="size-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{cert.name}</h3>
                            <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                          </div>
                        </div>
                      </motion.div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              {/* Extracurricular */}
              <div>
                <ScrollReveal>
                  <div className="space-y-4 mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 text-pink-500 text-sm font-medium"
                    >
                      <BookOpen className="size-4" />
                      Activities
                    </motion.div>
                    <h2 className="text-2xl sm:text-3xl font-bold">
                      Extracurricular
                    </h2>
                  </div>
                </ScrollReveal>

                <div className="space-y-4">
                  {developerInfo.extracurricular.map((activity, index) => (
                    <ScrollReveal key={index} delay={0.1 * (index + 1)}>
                      <motion.div
                        className="p-5 rounded-xl bg-gradient-to-r from-pink-500/10 to-rose-500/10 border border-pink-500/20"
                        whileHover={{ scale: 1.02, x: 5 }}
                      >
                        <h3 className="font-semibold text-lg">{activity.role}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{activity.organization}</p>
                        <p className="text-sm text-muted-foreground/80">{activity.description}</p>
                      </motion.div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Animated background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-cyan-500/5 to-purple-500/10"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="max-w-4xl mx-auto text-center relative">
            <ScrollReveal>
              <motion.div
                className="p-8 sm:p-12 rounded-3xl bg-card/50 backdrop-blur-md border border-border/50"
                whileHover={{ scale: 1.01 }}
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Sparkles className="size-8 text-white" />
                </motion.div>
                
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
                  Want to Work{' '}
                  <span className="text-purple-600 dark:text-cyan-400">Together?</span>
                </h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                  I'm always open to discussing new projects and opportunities. Let's create something amazing!
                </p>
                <motion.div 
                  whileHover={{ scale: 1.05, y: -3 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-shadow"
                  >
                    <span>Get In Touch</span>
                    <ArrowRight className="size-5" />
                  </Link>
                </motion.div>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </>
  );
}