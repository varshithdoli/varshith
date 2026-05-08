import { useState, useEffect } from 'react';
import { FaExternalLinkAlt, FaFilePdf } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import { fetchCertifications } from '../api/client';

export default function Certifications() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    fetchCertifications().then(d => setCerts(d || [])).catch(() => {});
  }, []);

  if (certs.length === 0) return null;

  return (
    <SectionWrapper id="certifications" title="Certifications" subtitle="Professional credentials">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certs.map((cert, i) => (
          <AnimatedSection key={cert._id || i} delay={i * 0.08}>
            <div className="bg-bg-card rounded-xl border border-border p-5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 h-full flex flex-col">
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary shrink-0">
                  <FaFilePdf size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-text-primary text-sm leading-tight">{cert.title}</h3>
                  <p className="text-primary text-xs mt-1">{cert.issuer}</p>
                </div>
              </div>

              {cert.date && <p className="text-xs text-text-muted mb-3">{cert.date}</p>}

              <div className="mt-auto flex items-center gap-3">
                {cert.verificationLink && (
                  <a href={cert.verificationLink} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors">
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
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  );
}
