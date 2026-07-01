import { useState, useEffect } from 'react';
import { FaCode, FaProjectDiagram, FaCertificate, FaGraduationCap } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import SpotlightCard from './ui/SpotlightCard';
import { fetchAbout, fetchProjects, fetchCertifications, fetchSkills } from '../api/client';
import { aboutFallback, projectFallback, certificationFallback, skillsFallback } from '../data/staticContent';

export default function About() {
  const [about, setAbout] = useState(aboutFallback);
  const [imgError, setImgError] = useState(false);
  const [stats, setStats] = useState([
    { icon: <FaProjectDiagram />, value: `${projectFallback.length}+`, label: 'Projects' },
    { icon: <FaCertificate />, value: `${certificationFallback.length}+`, label: 'Certifications' },
    { icon: <FaCode />, value: `${new Set(skillsFallback.map(s => s.category)).size}+`, label: 'Technologies' },
    { icon: <FaGraduationCap />, value: 'B.Tech', label: 'CSE-AIML' },
  ]);

  useEffect(() => {
    fetchAbout().then(d => { if (d) setAbout({ ...aboutFallback, ...d, name: aboutFallback.name }); }).catch(() => {});

    // Fetch live counts
    Promise.allSettled([
      fetchProjects({ status: 'published' }),
      fetchCertifications(),
      fetchSkills(),
    ]).then(([projectsRes, certsRes, skillsRes]) => {
      const pCount = projectsRes.status === 'fulfilled' && projectsRes.value?.length > 0 ? projectsRes.value.length : projectFallback.length;
      const cCount = certsRes.status === 'fulfilled' && certsRes.value?.length > 0 ? certsRes.value.length : certificationFallback.length;
      const sCount = skillsRes.status === 'fulfilled' && skillsRes.value?.length > 0
        ? new Set(skillsRes.value.map(s => s.category)).size
        : new Set(skillsFallback.map(s => s.category)).size;

      setStats([
        { icon: <FaProjectDiagram />, value: `${pCount}+`, label: 'Projects' },
        { icon: <FaCertificate />, value: `${cCount}+`, label: 'Certifications' },
        { icon: <FaCode />, value: `${sCount}+`, label: 'Technologies' },
        { icon: <FaGraduationCap />, value: 'B.Tech', label: 'CSE-AIML' },
      ]);
    });
  }, []);

  const imgSrc = about.profileImage || aboutFallback.profileImage;

  return (
    <SectionWrapper id="about" title="About Me" subtitle="Get to know me better">
      <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <AnimatedSection direction="left">
          <div className="relative group mx-auto max-w-md">
            <div className="absolute inset-6 rounded-[2rem]" style={{ border: '1px solid var(--outline-variant)', opacity: 0.3 }} />
            <div className="glass-panel relative aspect-square overflow-hidden rounded-[2rem]">
              {!imgError ? (
                <img src={imgSrc} alt="Varshith Doli" className="w-full h-full object-cover object-top" onError={() => setImgError(true)} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-8xl font-bold gradient-text text-glow">VD</span>
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right">
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-xs font-medium uppercase" style={{ fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', color: 'var(--text-tertiary)' }}>Profile</p>
              <h3 className="text-3xl font-bold tracking-[-0.03em] mb-2 md:text-4xl" style={{ fontFamily: '"Playfair Display", Georgia, serif', color: 'var(--text-primary)' }}>{about.name}</h3>
              <p className="font-medium" style={{ color: 'var(--primary)' }}>{about.tagline}</p>
            </div>
            <p className="text-text-secondary leading-8 text-lg">{about.intro}</p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, i) => (
                <SpotlightCard key={i} className="rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative z-10 flex items-center gap-3">
                  <div className="p-2 rounded-xl text-lg" style={{ background: 'rgba(59,130,246,0.08)', color: 'var(--primary)' }}>{stat.icon}</div>
                  <div>
                    <p className="text-xl font-bold text-text-primary">{stat.value}</p>
                    <p className="text-xs text-text-muted">{stat.label}</p>
                  </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </SectionWrapper>
  );
}
