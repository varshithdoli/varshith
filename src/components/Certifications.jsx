import { FaExternalLinkAlt, FaCalendarAlt } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import certData from '../data/certifications.json';

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" title="Certifications" subtitle="My professional certifications and achievements">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certData.map((cert, index) => (
          <AnimatedSection key={cert.id} delay={index * 0.1}>
            <div className="h-full bg-bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-all duration-300 group flex flex-col">
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <span className="text-primary font-bold text-lg">{cert.id}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-text-primary text-sm leading-tight group-hover:text-primary transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-primary text-sm mt-1">{cert.issuer}</p>
                </div>
              </div>

              {/* Date */}
              {cert.date && (
                <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
                  <FaCalendarAlt />
                  <span>{cert.date}</span>
                </div>
              )}

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed flex-1 mb-4">
                {cert.description}
              </p>

              {/* Credential Link */}
              {cert.credentialLink && (
                <a
                  href={cert.credentialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors mt-auto"
                >
                  <FaExternalLinkAlt size={12} /> View Credential
                </a>
              )}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  );
}
