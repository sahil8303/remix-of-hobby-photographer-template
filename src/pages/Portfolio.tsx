import { projects } from '@/data/projects';
import { developerInfo } from '@/data/developer';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { SEOHead } from '@/components/seo/SEOHead';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { motion } from 'framer-motion';
import { Briefcase, Award, Calendar, Building2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

/**
 * Portfolio page with projects, experience timeline, and achievements
 */
export default function Portfolio() {
  return (
    <>
      <SEOHead 
        title="Projects"
        description="Browse my complete portfolio featuring full-stack applications, backend systems, work experience, and achievements."
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 px-6 lg:px-8 border-b border-border overflow-hidden">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
          
          <div className="max-w-7xl mx-auto text-center space-y-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
                Portfolio
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
                My Work & Experience
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto">
                A curated collection of projects, professional experience, and achievements
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 md:py-24 px-2 md:px-4">
          <div className="max-w-7xl mx-auto mb-12 px-4">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-muted-foreground text-sm tracking-widest uppercase mb-3">
                  Featured Work
                </p>
                <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
              </div>
            </ScrollReveal>
          </div>
          <PortfolioGrid projects={projects} />
        </section>

        {/* Experience Timeline */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-border relative overflow-hidden">
          <motion.div
            className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          <div className="max-w-4xl mx-auto relative">
            <ScrollReveal>
              <div className="text-center mb-12">
                <p className="text-muted-foreground text-sm tracking-widest uppercase mb-3">
                  Career Journey
                </p>
                <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
                  <Briefcase className="size-8 text-blue-500" />
                  Experience
                </h2>
              </div>
            </ScrollReveal>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent md:-translate-x-1/2" />

              {developerInfo.experience.map((exp, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <div className={`relative flex items-start gap-6 mb-12 md:mb-16 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}>
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 md:-translate-x-1/2 mt-2 ring-4 ring-background z-10" />

                    {/* Content card */}
                    <motion.div
                      className="ml-12 md:ml-0 md:w-[calc(50%-2rem)] p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 backdrop-blur-sm"
                      whileHover={{ scale: 1.02, y: -3 }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <Building2 className="size-4 text-blue-500" />
                        <h3 className="text-xl font-bold">{exp.title}</h3>
                      </div>
                      <p className="text-lg text-muted-foreground mb-2">{exp.company}</p>
                      <Badge variant="outline" className="mb-4 gap-1">
                        <Calendar className="size-3" />
                        {exp.period}
                      </Badge>
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements & Leadership */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-border relative overflow-hidden">
          <motion.div
            className="absolute bottom-0 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 9, repeat: Infinity }}
          />
          
          <div className="max-w-5xl mx-auto relative">
            <ScrollReveal>
              <div className="text-center mb-12">
                <p className="text-muted-foreground text-sm tracking-widest uppercase mb-3">
                  Recognition
                </p>
                <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
                  <Award className="size-8 text-orange-500" />
                  Achievements & Leadership
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-6">
              {developerInfo.extracurricular.map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <motion.div
                    className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20 h-full"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4">
                      <Award className="size-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{item.role}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{item.organization}</p>
                    <p className="text-sm text-muted-foreground/80">{item.description}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-16" />
      </div>
    </>
  );
}
