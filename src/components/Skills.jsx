import { useState, useEffect } from 'react';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import SpotlightCard from './ui/SpotlightCard';
import { fetchSkills } from '../api/client';
import { groupedSkillsFallback } from '../data/staticContent';

export default function Skills() {
  const [grouped, setGrouped] = useState(groupedSkillsFallback);
  const [active, setActive] = useState(Object.keys(groupedSkillsFallback)[0]);

  useEffect(() => {
    fetchSkills().then(skills => {
      if (skills && skills.length > 0) {
        const g = {};
        skills.forEach(s => {
          if (!g[s.category]) g[s.category] = [];
          g[s.category].push(s.name);
        });
        setGrouped(g);
        setActive(Object.keys(g)[0]);
      }
    }).catch(() => {});
  }, []);

  const categories = Object.keys(grouped);

  return (
    <SectionWrapper id="skills" title="Skills" subtitle="Technologies I work with">
      {/* Category Tabs */}
      <AnimatedSection>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`magnetic px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 ${
                active === cat
                  ? 'bg-white text-bg-dark shadow-lg shadow-primary/25'
                  : 'glass-panel text-text-secondary hover:text-white'
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {/* Skills Grid */}
      <AnimatedSection>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {(grouped[active] || []).map((skill, i) => (
            <SpotlightCard key={i}
              className="group flex flex-col items-center gap-3 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1">
              <div className="relative z-10 w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm"
                   style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)', color: 'var(--primary)' }}>
                {skill.slice(0, 2).toUpperCase()}
              </div>
              <span className="relative z-10 text-sm text-text-secondary group-hover:text-text-primary transition-colors font-medium text-center">
                {skill}
              </span>
            </SpotlightCard>
          ))}
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
