import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import Badge from './ui/Badge';
import { fetchProjects } from '../api/client';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects({ status: 'published' }).then(data => {
      setProjects(data || []);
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
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-bg-card text-text-secondary border border-border hover:border-primary/50'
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
              <motion.div whileHover={{ y: -5 }} className="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-bg-card-hover">
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                      <span className="text-4xl font-bold gradient-text">{project.title?.charAt(0)}</span>
                    </div>
                  )}
                  {project.featured && (
                    <div className="absolute top-3 right-3 px-2 py-1 bg-secondary/90 rounded text-xs font-semibold text-white">★ Featured</div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-5 flex flex-col">
                  <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-sm text-text-secondary line-clamp-2 mb-4 flex-1">{project.shortDescription || project.fullDescription}</p>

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
                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors">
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
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
