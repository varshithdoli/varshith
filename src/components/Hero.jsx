import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetchAbout } from '../api/client';
import { aboutFallback } from '../data/staticContent';

export default function Hero() {
  const [about, setAbout] = useState(aboutFallback);

  useEffect(() => {
    fetchAbout().then(d => {
      if (d) setAbout({ ...aboutFallback, ...d, name: aboutFallback.name });
    }).catch(() => {});
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden">
      {/* Purple ambient glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '45%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.12) 0%, rgba(139, 92, 246, 0.06) 40%, transparent 70%)',
          filter: 'blur(100px)',
          transform: 'translate(-50%, -50%)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }} />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-[1440px] flex-col items-center justify-between gap-12 px-6 py-40 md:flex-row md:gap-16 md:px-16">

        {/* ── Left: Text Content ──────────────────────────────── */}
        <motion.div
          className="z-10 flex flex-1 flex-col items-center gap-6 text-center md:items-start md:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-pill inline-flex items-center gap-3 rounded-full px-5 py-2.5"
          >
            <span className="material-symbols-outlined text-[18px]" style={{ color: 'var(--primary)' }}>verified</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', lineHeight: '16px', letterSpacing: '0.08em', fontWeight: 500, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              AI/ML Enthusiast & Developer
            </span>
          </motion.div>

          {/* Name Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-[650px]"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 'clamp(52px, 6vw, 80px)',
              lineHeight: '1.05',
              letterSpacing: '-0.02em',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            Varshith<br />
            <span style={{ color: 'var(--primary)', fontStyle: 'italic', fontWeight: 500 }}>Doli</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="max-w-[500px]"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '17px',
              lineHeight: '28px',
              color: 'var(--text-secondary)',
            }}
          >
            {about.tagline}. Building impactful real-world applications with depth and dimension.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-4 pt-4"
          >
            <button
              onClick={scrollToProjects}
              className="glass-button group flex items-center gap-3 rounded-full px-7 py-3.5 cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', fontWeight: 500, color: 'var(--primary)', textTransform: 'uppercase' }}
            >
              Explore Work
              <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">arrow_forward</span>
            </button>
            <button
              onClick={() => window.open(about.resumeUrl || aboutFallback.resumeUrl, '_blank')}
              className="glass-pill flex items-center gap-3 rounded-full px-7 py-3.5 transition-colors hover:bg-white/6 cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', fontWeight: 500, color: 'var(--text-primary)', textTransform: 'uppercase' }}
            >
              <span className="material-symbols-outlined text-[18px] opacity-60">description</span>
              Resume
            </button>
          </motion.div>
        </motion.div>

        {/* ── Right: 3D Avatar ────────────────────────────────── */}
        <motion.div
          className="flex flex-1 items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="relative z-10 w-full max-w-[520px]">
            <img
              src="/images/avatar-3d.png"
              alt="Varshith Doli - 3D Avatar"
              className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
              style={{
                maskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, black 50%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, black 50%, transparent 100%)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
