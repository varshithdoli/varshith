import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import Badge from './ui/Badge';
import { fetchProjects } from '../api/client';

export default function Featured() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects({ status: 'published', featured: 'true' }).then(data => {
      setProjects((data || []).slice(0, 3));
    }).catch(() => {});
  }, []);

  if (projects.length === 0) return null;

  return (
    <SectionWrapper id="featured" title="Featured Work" subtitle="Highlighted projects">
      <div className="space-y-16">
        {projects.map((project, i) => (
          <AnimatedSection key={project._id || i}>
            <div className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:direction-rtl' : ''}`}>
              {/* Image */}
              <motion.div whileHover={{ scale: 1.02 }} className={`relative group ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="relative rounded-2xl overflow-hidden bg-bg-card border border-border aspect-video">
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                      <span className="text-6xl font-bold gradient-text">{project.title?.charAt(0)}</span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Content */}
              <div className={`space-y-4 ${i % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
                <span className="text-primary text-sm font-medium">{project.category}</span>
                <h3 className="text-2xl md:text-3xl font-bold text-text-primary">{project.title}</h3>
                <p className="text-text-secondary leading-relaxed">{project.shortDescription || project.fullDescription}</p>
                {project.techStack?.length > 0 && (
                  <div className={`flex flex-wrap gap-2 ${i % 2 === 1 ? 'md:justify-end' : ''}`}>
                    {project.techStack.map((t, j) => <Badge key={j} text={t} />)}
                  </div>
                )}
                <div className={`flex items-center gap-4 pt-2 ${i % 2 === 1 ? 'md:justify-end' : ''}`}>
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors font-medium">
                    <FaGithub size={18} /> GitHub
                  </a>
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-text-secondary hover:text-secondary transition-colors font-medium">
                      <FaExternalLinkAlt size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  );
}
