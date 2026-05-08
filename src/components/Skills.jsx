import { useState, useEffect } from 'react';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import { fetchSkills } from '../api/client';

const fallbackSkills = {
  Languages: ['Python', 'JavaScript', 'Java', 'C'],
  Frameworks: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
  'AI/ML': ['TensorFlow', 'OpenCV', 'NLP', 'CNN'],
  Tools: ['Git', 'MongoDB', 'Firebase', 'VS Code'],
};

export default function Skills() {
  const [grouped, setGrouped] = useState(fallbackSkills);
  const [active, setActive] = useState(null);

  useEffect(() => {
    fetchSkills().then(skills => {
      if (skills && skills.length > 0) {
        const g = {};
        skills.forEach(s => {
          if (!g[s.category]) g[s.category] = [];
          g[s.category].push(s.name);
        });
        setGrouped(g);
      }
    }).catch(() => {});
  }, []);

  const categories = Object.keys(grouped);

  useEffect(() => {
    if (categories.length > 0 && !active) setActive(categories[0]);
  }, [categories]);

  return (
    <SectionWrapper id="skills" title="Skills" subtitle="Technologies I work with">
      {/* Category Tabs */}
      <AnimatedSection>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-bg-card text-text-secondary border border-border hover:border-primary/50 hover:text-primary'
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
            <div key={i}
              className="group flex flex-col items-center gap-2 p-4 bg-bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                {skill.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors font-medium text-center">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
