import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import Badge from './ui/Badge';
import SpotlightCard from './ui/SpotlightCard';
import { fetchProjects } from '../api/client';
import { projectFallback } from '../data/staticContent';

export default function Projects() {
  const [projects, setProjects] = useState(projectFallback);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProjects({ status: 'published' }).then(data => {
      if (data?.length > 0) setProjects(data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <SectionWrapper id="projects" title="Projects" subtitle="Things I've built">
      {/* Filter Tabs */}
      <AnimatedSection>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`magnetic px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 ${
                filter === cat ? 'bg-white text-bg-dark shadow-lg shadow-primary/25' : 'glass-panel text-text-secondary hover:text-white'
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-text-muted py-12">No projects yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <AnimatedSection key={project._id || i} delay={i * 0.1}>
              <SpotlightCard
                as={motion.div}
                whileHover={{ y: -12, rotateX: 4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                className="group h-full overflow-hidden rounded-2xl flex flex-col"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-white/5">
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-4xl font-bold gradient-text text-glow">{project.title?.charAt(0)}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
                  {project.featured && (
                    <div className="absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md"
                         style={{ border: '1px solid rgba(59,130,246,0.2)', background: 'rgba(59,130,246,0.1)', color: 'var(--primary-dim)' }}>Featured</div>
                  )}
                </div>

                {/* Content */}
                <div className="relative z-10 flex-1 p-5 flex flex-col">
                  <span className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--text-tertiary)' }}>{project.category}</span>
                  <h3 className="text-xl font-bold mb-2 transition-colors" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                  <p className="text-sm leading-6 text-text-secondary line-clamp-3 mb-4 flex-1">{project.shortDescription || project.fullDescription}</p>

                  {/* Tech Stack */}
                  {project.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.slice(0, 4).map((t, j) => (
                        <Badge key={j} text={t} />
                      ))}
                      {project.techStack.length > 4 && <Badge text={`+${project.techStack.length - 4}`} />}
                    </div>
                  )}

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-text-secondary hover:text-secondary transition-colors">
                      <FaGithub /> Code
                    </a>
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-text-secondary hover:text-secondary transition-colors">
                        <FaExternalLinkAlt /> Live
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </AnimatedSection>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
