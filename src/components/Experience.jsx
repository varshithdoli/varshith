import { useState, useEffect } from 'react';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import Badge from './ui/Badge';
import SpotlightCard from './ui/SpotlightCard';
import { fetchExperience } from '../api/client';
import { experienceFallback } from '../data/staticContent';

export default function Experience() {
  const [items, setItems] = useState(experienceFallback);

  useEffect(() => {
    fetchExperience().then(d => { if (d?.length > 0) setItems(d); }).catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <SectionWrapper id="experience" title="Experience" subtitle="My professional journey">
      <div className="max-w-3xl mx-auto">
        <div className="relative ml-4 md:ml-8" style={{ borderLeft: '1px solid var(--outline-variant)' }}>
          {items.map((exp, i) => (
            <AnimatedSection key={exp._id || i} delay={i * 0.1}>
              <div className="relative pl-8 pb-10 last:pb-0">
                {/* Timeline dot */}
                <div className="absolute left-[-6px] top-2 w-3 h-3 rounded-full"
                     style={{ background: 'var(--primary)', boxShadow: '0 0 12px rgba(59,130,246,0.4)', border: '3px solid var(--surface-base)' }} />

                <SpotlightCard className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{exp.role}</h3>
                        {exp.company && <p className="font-medium text-sm" style={{ color: 'var(--primary)' }}>{exp.company}</p>}
                      </div>
                      <div className="text-right">
                        {(exp.startDate || exp.endDate) && (
                          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                            {[exp.startDate, exp.endDate].filter(Boolean).join(' - ')}
                          </span>
                        )}
                        {exp.type && <span className="block text-xs capitalize mt-1" style={{ color: 'var(--text-tertiary)' }}>{exp.type}</span>}
                      </div>
                    </div>

                    {exp.description && <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>{exp.description}</p>}
                    {exp.impact && <p className="text-sm font-medium mb-3" style={{ color: 'var(--primary-dim)' }}>{exp.impact}</p>}

                    {exp.techStack?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {exp.techStack.map((t, j) => <Badge key={j} text={t} />)}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
