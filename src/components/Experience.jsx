import { useState, useEffect } from 'react';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import Badge from './ui/Badge';
import { fetchExperience } from '../api/client';

export default function Experience() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchExperience().then(d => setItems(d || [])).catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <SectionWrapper id="experience" title="Experience" subtitle="My professional journey">
      <div className="max-w-3xl mx-auto">
        <div className="relative border-l-2 border-primary/30 ml-4 md:ml-0 md:border-l-0">
          {items.map((exp, i) => (
            <AnimatedSection key={exp._id || i} delay={i * 0.1}>
              <div className="relative pl-8 md:pl-0 pb-10 last:pb-0">
                {/* Timeline dot */}
                <div className="absolute left-[-9px] md:left-auto md:right-full md:mr-6 top-1 w-4 h-4 rounded-full bg-primary border-4 border-bg-dark" />

                <div className="bg-bg-card rounded-xl border border-border p-6 hover:border-primary/50 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-text-primary">{exp.role}</h3>
                      {exp.company && <p className="text-primary font-medium text-sm">{exp.company}</p>}
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-text-muted">{exp.startDate} — {exp.endDate || 'Present'}</span>
                      {exp.type && <span className="block text-xs text-primary capitalize mt-1">{exp.type}</span>}
                    </div>
                  </div>

                  {exp.description && <p className="text-text-secondary text-sm mb-3">{exp.description}</p>}
                  {exp.impact && <p className="text-secondary text-sm font-medium mb-3">📈 {exp.impact}</p>}

                  {exp.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.techStack.map((t, j) => <Badge key={j} text={t} />)}
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
