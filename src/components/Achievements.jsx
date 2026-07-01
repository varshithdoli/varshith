import { useState, useEffect } from 'react';
import { FaTrophy, FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import SpotlightCard from './ui/SpotlightCard';
import { fetchAchievements } from '../api/client';

export default function Achievements() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchAchievements().then(d => setItems(d || [])).catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <SectionWrapper id="achievements" title="Achievements" subtitle="Milestones and recognitions">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, i) => (
          <AnimatedSection key={item._id || i} delay={i * 0.08}>
            <SpotlightCard className="rounded-2xl p-5 transition-all duration-300 h-full flex flex-col hover:-translate-y-1">
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-yellow-500/10 rounded-xl text-yellow-400 shrink-0 border border-yellow-500/20">
                    <FaTrophy size={18} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-text-primary text-sm leading-tight">{item.title}</h3>
                    {item.date && <p className="text-xs text-text-muted mt-1">{item.date}</p>}
                  </div>
                </div>

                {item.description && (
                  <p className="text-sm text-text-secondary mb-4 flex-1 leading-relaxed">{item.description}</p>
                )}

                {item.proof && (
                  <div className="mt-auto">
                    <a href={item.proof} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-yellow-400 transition-colors">
                      <FaExternalLinkAlt size={10} /> View Proof
                    </a>
                  </div>
                )}
              </div>
            </SpotlightCard>
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  );
}
