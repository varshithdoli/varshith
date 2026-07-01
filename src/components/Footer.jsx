import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { fetchAbout } from '../api/client';
import { aboutFallback } from '../data/staticContent';



export default function Footer() {
  const [about, setAbout] = useState(aboutFallback);

  useEffect(() => {
    fetchAbout().then(d => { if (d) setAbout({ ...aboutFallback, ...d }); }).catch(() => {});
  }, []);



  return (
    <footer className="glass-nav py-16" style={{ marginTop: 'var(--space-24)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-6 md:flex-row md:justify-between md:px-16">

        {/* Logo */}
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            lineHeight: '36px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          VD
        </div>

        {/* Copyright */}
        <div className="text-center text-[14px] md:text-left" style={{ color: 'var(--text-tertiary)' }}>
          © {new Date().getFullYear()} Varshith Doli. Designed for Creative Excellence.
        </div>

        {/* Social Links */}
        <ul className="mt-4 flex gap-8 md:mt-0"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <li>
            <a href={about.github || aboutFallback.github} target="_blank" rel="noopener noreferrer"
               className="transition-colors duration-300"
               style={{ color: 'var(--text-secondary)' }}
               onMouseEnter={e => e.target.style.color = 'var(--primary)'}
               onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
              GitHub
            </a>
          </li>
          <li>
            <a href={about.linkedin || aboutFallback.linkedin} target="_blank" rel="noopener noreferrer"
               className="transition-colors duration-300"
               style={{ color: 'var(--text-secondary)' }}
               onMouseEnter={e => e.target.style.color = 'var(--primary)'}
               onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
              LinkedIn
            </a>
          </li>
          <li>
            <Link to="/blog"
               className="transition-colors duration-300"
               style={{ color: 'var(--text-secondary)' }}
               onMouseEnter={e => e.target.style.color = 'var(--primary)'}
               onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
              Blog
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
