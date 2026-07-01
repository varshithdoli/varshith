import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaRocket } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import Badge from './ui/Badge';
import SpotlightCard from './ui/SpotlightCard';
import { fetchCurrentlyBuilding } from '../api/client';

const statusColors = {
  'planning': 'text-blue-400',
  'in-progress': 'text-yellow-400',
  'almost-done': 'text-green-400',
  'on-hold': 'text-gray-400',
};

export default function CurrentlyBuilding() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchCurrentlyBuilding().then(d => setItems(d || [])).catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <SectionWrapper id="building" title="Currently Building" subtitle="What I'm working on right now">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, i) => (
          <AnimatedSection key={item._id || i} delay={i * 0.1}>
            <SpotlightCard as={motion.div} whileHover={{ y: -8 }}
              className="rounded-2xl p-5 transition-all duration-300 h-full flex flex-col">
              <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-secondary/10 rounded-xl text-secondary border border-secondary/20">
                  <FaRocket size={16} />
                </div>
                <span className={`text-xs font-medium capitalize ${statusColors[item.status] || 'text-text-muted'}`}>
                  {item.status?.replace('-', ' ')}
                </span>
              </div>

              <h3 className="font-bold text-text-primary mb-2">{item.name}</h3>
              {item.description && <p className="text-sm text-text-secondary mb-4 flex-1">{item.description}</p>}

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-text-muted mb-1">
                  <span>Progress</span>
                  <span>{item.progress}%</span>
                </div>
                <div className="w-full h-2 bg-white/8 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  />
                </div>
              </div>

              {item.techStack?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {item.techStack.map((t, j) => <Badge key={j} text={t} />)}
                </div>
              )}

              {item.githubLink && (
                <a href={item.githubLink} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-text-secondary hover:text-primary transition-colors mt-auto">
                  <FaGithub /> View Repository
                </a>
              )}
              </div>
            </SpotlightCard>
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  );
}
