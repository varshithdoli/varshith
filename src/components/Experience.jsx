import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import experienceData from '../data/experience.json';

function TimelineItem({ item, type, index }) {
  const isEducation = type === 'education';

  return (
    <AnimatedSection delay={index * 0.15} direction={index % 2 === 0 ? 'left' : 'right'}>
      <div className="relative flex items-start gap-6 group">
        {/* Timeline dot & line */}
        <div className="flex flex-col items-center shrink-0">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            isEducation ? 'bg-secondary/15 text-secondary' : 'bg-primary/15 text-primary'
          } group-hover:scale-110 transition-transform duration-300`}>
            {isEducation ? <FaGraduationCap size={20} /> : <FaBriefcase size={20} />}
          </div>
          <div className="w-0.5 h-full bg-border mt-3" />
        </div>

        {/* Content Card */}
        <div className="flex-1 pb-10">
          <div className="bg-bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-all duration-300">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
              <div>
                <h3 className="text-lg font-bold text-text-primary">
                  {isEducation ? item.degree : item.role}
                </h3>
                <p className={`font-medium ${isEducation ? 'text-secondary' : 'text-primary'}`}>
                  {isEducation ? item.institution : item.organization}
                </p>
              </div>
              {(item.duration || item.score) && (
                <div className="text-right">
                  {item.duration && (
                    <span className="inline-block px-3 py-1 bg-bg-dark rounded-lg text-xs text-text-muted font-medium">
                      {item.duration}
                    </span>
                  )}
                  {item.score && (
                    <p className="text-sm text-text-secondary mt-1">Score: {item.score}</p>
                  )}
                </div>
              )}
            </div>
            {item.description && (
              <p className="text-text-secondary text-sm leading-relaxed">{item.description}</p>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience & Education" subtitle="My professional journey and academic background">
      <div className="max-w-3xl mx-auto">
        {/* Experience */}
        {experienceData.experience.length > 0 && (
          <div className="mb-12">
            <h3 className="text-xl font-bold text-text-primary mb-8 flex items-center gap-3">
              <FaBriefcase className="text-primary" /> Experience
            </h3>
            {experienceData.experience.map((item, i) => (
              <TimelineItem key={item.id} item={item} type="experience" index={i} />
            ))}
          </div>
        )}

        {/* Education */}
        <div>
          <h3 className="text-xl font-bold text-text-primary mb-8 flex items-center gap-3">
            <FaGraduationCap className="text-secondary" /> Education
          </h3>
          {experienceData.education.map((item, i) => (
            <TimelineItem key={item.id} item={item} type="education" index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
