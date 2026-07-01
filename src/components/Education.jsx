import { useState, useEffect } from 'react';
import { FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import SpotlightCard from './ui/SpotlightCard';
import { fetchEducation } from '../api/client';
import { educationFallback } from '../data/staticContent';

export default function Education() {
  const [items, setItems] = useState(educationFallback);

  useEffect(() => {
    fetchEducation().then(d => { if (d?.length > 0) setItems(d); }).catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <SectionWrapper id="education" title="Education" subtitle="My academic journey">
      <div className="max-w-3xl mx-auto">
        <div className="relative ml-4 md:ml-8" style={{ borderLeft: '1px solid var(--outline-variant)' }}>
          {items.map((edu, i) => (
            <AnimatedSection key={edu._id || i} delay={i * 0.1}>
              <div className="relative pl-8 pb-10 last:pb-0">
                {/* Timeline dot */}
                <div className="absolute left-[-6px] top-2 w-3 h-3 rounded-full"
                     style={{ background: 'var(--secondary)', boxShadow: '0 0 12px rgba(139,92,246,0.4)', border: '3px solid var(--surface-base)' }} />

                <SpotlightCard className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-secondary/10 rounded-xl text-secondary border border-secondary/20 shrink-0 mt-0.5">
                          <FaGraduationCap size={18} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{edu.degree || edu.title}</h3>
                          <p className="font-medium text-sm" style={{ color: 'var(--secondary)' }}>{edu.institution}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {(edu.startYear || edu.endYear || edu.duration) && (
                          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                            {edu.duration || [edu.startYear, edu.endYear].filter(Boolean).join(' — ')}
                          </span>
                        )}
                      </div>
                    </div>

                    {edu.grade && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg mb-3"
                           style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}>
                        <span className="text-xs font-semibold" style={{ color: 'var(--secondary)' }}>Grade:</span>
                        <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{edu.grade || edu.score}</span>
                      </div>
                    )}

                    {edu.location && (
                      <div className="flex items-center gap-1.5 mb-2">
                        <FaMapMarkerAlt size={10} style={{ color: 'var(--text-tertiary)' }} />
                        <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{edu.location}</span>
                      </div>
                    )}

                    {edu.description && <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{edu.description}</p>}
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
