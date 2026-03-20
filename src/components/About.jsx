import { useState } from 'react';
import { FaCode, FaProjectDiagram, FaCertificate, FaGraduationCap } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import personal from '../data/personal.json';

const stats = [
  { icon: <FaProjectDiagram />, value: '4+', label: 'Projects' },
  { icon: <FaCertificate />, value: '6+', label: 'Certifications' },
  { icon: <FaCode />, value: '6+', label: 'Technologies' },
  { icon: <FaGraduationCap />, value: 'B.Tech', label: 'CSE-AIML' },
];

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <SectionWrapper id="about" title="About Me" subtitle="Get to know me better">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Image Side */}
        <AnimatedSection direction="left">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-bg-card border border-border">
              {!imgError ? (
                <img
                  src="/images/profile.jpg"
                  alt="Varshith Doli"
                  className="w-full h-full object-cover object-top"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                  <span className="text-8xl font-bold gradient-text">VD</span>
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>

        {/* Text Side */}
        <AnimatedSection direction="right">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-1">{personal.name}</h3>
              <p className="text-primary font-medium">{personal.tagline}</p>
            </div>

            <p className="text-text-secondary leading-relaxed text-lg">
              {personal.bio}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 bg-bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300"
                >
                  <div className="p-2 bg-primary/10 rounded-lg text-primary text-lg">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-xl font-bold text-text-primary">{stat.value}</p>
                    <p className="text-xs text-text-muted">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </SectionWrapper>
  );
}
