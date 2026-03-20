import { motion } from 'framer-motion';
import { FaCode, FaGlobe, FaDatabase, FaTools } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import skillsData from '../data/skills.json';

const iconMap = {
  FaCode: <FaCode />,
  FaGlobe: <FaGlobe />,
  FaDatabase: <FaDatabase />,
  FaTools: <FaTools />,
};

export default function Skills() {
  return (
    <SectionWrapper id="skills" title="Skills & Technologies" subtitle="Technologies and tools I work with">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillsData.categories.map((category, catIndex) => (
          <AnimatedSection key={category.name} delay={catIndex * 0.1}>
            <div className="h-full bg-bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-all duration-300 group">
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl text-primary text-xl group-hover:bg-primary/20 transition-colors">
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-lg font-bold text-text-primary">{category.name}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    className="flex items-center gap-3 p-3 bg-bg-dark/50 rounded-xl hover:bg-primary/5 transition-all duration-300 group/skill"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-secondary group-hover/skill:bg-primary transition-colors" />
                    <span className="text-text-secondary group-hover/skill:text-text-primary transition-colors font-medium text-sm">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  );
}
