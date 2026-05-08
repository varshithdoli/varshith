import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaArrowRight, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import { fetchAbout } from '../api/client';
import Button from './ui/Button';

// Static fallback
const fallback = {
  name: 'Varshith Doli',
  tagline: 'AI/ML Enthusiast | Full Stack Developer | Problem Solver',
  location: 'Mahabubabad, India',
  github: 'https://github.com/varshithdoli',
  linkedin: 'https://www.linkedin.com/in/varshith-doli-a85286291/',
  resumeUrl: 'https://drive.google.com/file/d/1lwEdZEBxAcb6gKCNP16WGH_m0Ux3RkNy/view?usp=sharing',
};

export default function Hero() {
  const [about, setAbout] = useState(fallback);

  useEffect(() => {
    fetchAbout().then(d => {
      if (d) setAbout({ ...fallback, ...d, name: 'Varshith Doli' });
    }).catch(() => {});
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-light/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8">
          <span className="w-2 h-2 bg-secondary rounded-full animate-pulse-dot" />
          <span className="text-sm text-primary-light font-medium">Open to opportunities</span>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-text-secondary mb-4">
          Hello, I&apos;m
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
          <span className="gradient-text">{about.name}</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-text-secondary font-medium mb-4">
          {about.tagline}
        </motion.p>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-2 text-text-muted mb-10">
          <FaMapMarkerAlt className="text-primary" />
          {about.location}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button variant="primary" size="lg" href={about.resumeUrl || fallback.resumeUrl} icon={<FaExternalLinkAlt />}>
            View Resume
          </Button>
          <Button variant="outline" size="lg" onClick={scrollToContact} icon={<FaArrowRight />}>
            Contact Me
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center justify-center gap-4">
          <a href={about.github || fallback.github} target="_blank" rel="noopener noreferrer"
            className="p-3 bg-bg-card border border-border rounded-xl text-text-secondary hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <FaGithub size={22} />
          </a>
          <a href={about.linkedin || fallback.linkedin} target="_blank" rel="noopener noreferrer"
            className="p-3 bg-bg-card border border-border rounded-xl text-text-secondary hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <FaLinkedin size={22} />
          </a>
        </motion.div>
      </div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <div className="w-6 h-10 border-2 border-text-muted rounded-full flex justify-center">
          <motion.div className="w-1.5 h-3 bg-primary rounded-full mt-2" animate={{ opacity: [1, 0, 1], y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} />
        </div>
      </motion.div>
    </section>
  );
}
