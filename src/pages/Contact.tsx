import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { developerInfo } from '@/data/developer';
import { ContactForm } from '@/components/forms/ContactForm';
import { SEOHead } from '@/components/seo/SEOHead';
import { Badge } from '@/components/ui/badge';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

/**
 * Contact page with modern design and animations
 * Features validated contact form and contact information
 */
export default function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: developerInfo.email,
      href: `mailto:${developerInfo.email}`,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: developerInfo.phone,
      href: `tel:${developerInfo.phone}`,
      color: 'from-cyan-500 to-blue-500',
      bgColor: 'bg-cyan-500/10',
      textColor: 'text-cyan-500',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: developerInfo.location,
      href: null,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-500',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: developerInfo.socialLinks.github,
      color: 'hover:bg-gray-500/20 hover:text-gray-400',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: developerInfo.socialLinks.linkedin,
      color: 'hover:bg-blue-500/20 hover:text-blue-500',
    },
  ];

  return (
    <>
      <SEOHead
        title="Contact"
        description={`Get in touch with ${developerInfo.name} for development inquiries, collaborations, and project opportunities. ${developerInfo.availability}`}
      />
      
      <div className="min-h-screen">
        {/* Hero Section with Animated Background */}
        <section className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Animated gradient blobs */}
          <motion.div
            className="absolute top-1/4 -left-32 w-64 sm:w-96 h-64 sm:h-96 bg-purple-500/30 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 -right-32 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/30 rounded-full blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-500 text-sm font-medium"
              >
                <Sparkles className="size-4" />
                Let's Connect
              </motion.div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Get In{' '}
                <span className="bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                  Touch
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto">
                Have a project in mind? Let's discuss how we can work together
              </p>

              <Badge variant="outline" className="px-4 py-2 border-primary/50 text-primary">
                {developerInfo.availability}
              </Badge>
            </motion.div>
          </div>
        </section>

        {/* Contact Methods Cards */}
        <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="max-w-5xl mx-auto">
            <div className="grid sm:grid-cols-3 gap-4">
              {contactMethods.map((method, index) => (
                <ScrollReveal key={method.label} delay={0.1 * index}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group"
                  >
                    {method.href ? (
                      <a
                        href={method.href}
                        className={`block p-6 rounded-2xl ${method.bgColor} border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all`}
                      >
                        <ContactMethodContent method={method} />
                      </a>
                    ) : (
                      <div className={`p-6 rounded-2xl ${method.bgColor} border border-border/50 backdrop-blur-sm`}>
                        <ContactMethodContent method={method} />
                      </div>
                    )}
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content - Form & Info */}
        <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Form */}
              <ScrollReveal>
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-sm font-medium">
                      <Send className="size-3" />
                      Send Message
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                      Drop Me a{' '}
                      <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                        Line
                      </span>
                    </h2>
                    <p className="text-muted-foreground">
                      Fill out the form below and I'll get back to you within 24-48 hours.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm">
                    <ContactForm />
                  </div>
                </motion.div>
              </ScrollReveal>

              {/* Info Section */}
              <ScrollReveal delay={0.2}>
                <motion.div
                  className="space-y-8"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-500 text-sm font-medium">
                      <Sparkles className="size-3" />
                      Let's Talk
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                      Why Work{' '}
                      <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                        With Me?
                      </span>
                    </h2>
                  </div>

                  {/* Value Props */}
                  <div className="space-y-4">
                    {[
                      { title: 'Fast Response', desc: 'I typically respond within 24-48 hours' },
                      { title: 'Quality Code', desc: 'Clean, maintainable, and scalable solutions' },
                      { title: 'Collaborative', desc: 'Open communication throughout the project' },
                      { title: 'Problem Solver', desc: 'Creative solutions to complex challenges' },
                    ].map((item, index) => (
                      <motion.div
                        key={item.title}
                        className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-cyan-500/5 to-purple-500/5 border border-border/50"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ x: 5 }}
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 mt-2 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="space-y-4 pt-4">
                    <h3 className="text-lg font-semibold">Connect on Social</h3>
                    <div className="flex gap-3">
                      {socialLinks.map((social) => (
                        social.href && (
                          <motion.a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border transition-all ${social.color}`}
                            whileHover={{ y: -3, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <social.icon className="size-5" />
                            <span className="text-sm font-medium">{social.label}</span>
                            <ArrowUpRight className="size-4" />
                          </motion.a>
                        )
                      ))}
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Map/Location Visual */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-purple-500/5 via-transparent to-cyan-500/5"
          />
          
          <div className="max-w-4xl mx-auto text-center relative">
            <ScrollReveal>
              <motion.div
                className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 border border-border/50"
                whileHover={{ scale: 1.01 }}
              >
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <MapPin className="size-10 text-white" />
                </motion.div>
                
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                  Based in{' '}
                  <span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
                    {developerInfo.location.split(',')[0]}
                  </span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  {developerInfo.location}
                </p>
                <p className="text-sm text-muted-foreground/70 mt-2">
                  Available for remote work worldwide
                </p>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </>
  );
}

// Helper component for contact method card content
function ContactMethodContent({ method }: { method: { icon: any; label: string; value: string; color: string; textColor: string } }) {
  const Icon = method.icon;
  return (
    <>
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4`}>
        <Icon className="size-6 text-white" />
      </div>
      <p className={`text-sm ${method.textColor} font-medium mb-1`}>{method.label}</p>
      <p className="text-foreground font-medium text-sm sm:text-base break-all">{method.value}</p>
    </>
  );
}