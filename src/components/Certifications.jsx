import { useState, useEffect } from 'react';
import { FaExternalLinkAlt, FaFilePdf } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import SpotlightCard from './ui/SpotlightCard';
import { fetchCertifications } from '../api/client';
import { certificationFallback } from '../data/staticContent';

export default function Certifications() {
  const [certs, setCerts] = useState(certificationFallback);

  useEffect(() => {
    fetchCertifications().then(d => { if (d?.length > 0) setCerts(d); }).catch(() => {});
  }, []);

  if (certs.length === 0) return null;

  return (
    <SectionWrapper id="certifications" title="Certifications" subtitle="Professional credentials">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certs.map((cert, i) => (
          <AnimatedSection key={cert._id || i} delay={i * 0.08}>
            <SpotlightCard className="rounded-2xl p-5 transition-all duration-300 h-full flex flex-col hover:-translate-y-1">
              <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-secondary/10 rounded-xl text-secondary shrink-0 border border-secondary/20">
                  <FaFilePdf size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-text-primary text-sm leading-tight">{cert.title}</h3>
                  <p className="text-secondary text-xs mt-1">{cert.issuer}</p>
                </div>
              </div>

              {cert.date && <p className="text-xs text-text-muted mb-3">{cert.date}</p>}

              <div className="mt-auto flex items-center gap-3">
                {cert.verificationLink && (
                  <a href={cert.verificationLink} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-secondary transition-colors">
                    <FaExternalLinkAlt size={10} /> Verify
                  </a>
                )}
                {cert.file && (
                  <a href={cert.file} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-secondary transition-colors">
                    <FaFilePdf size={10} /> View
                  </a>
                )}
              </div>
              </div>
            </SpotlightCard>
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  );
}
