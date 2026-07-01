import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaLock } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { fetchAbout } from '../api/client';
import { aboutFallback } from '../data/staticContent';

const navLinks = [
  { name: 'Work', to: 'projects' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Experience', to: 'experience' },
  { name: 'Education', to: 'education' },
  { name: 'Achievements', to: 'achievements' },
  { name: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [social, setSocial] = useState({ github: aboutFallback.github, linkedin: aboutFallback.linkedin });
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    fetchAbout().then(d => {
      if (d) setSocial({ github: d.github || aboutFallback.github, linkedin: d.linkedin || aboutFallback.linkedin });
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (!isHome) return;
      const allLinks = [...navLinks, { to: 'hero' }, { to: 'certifications' }, { to: 'gallery' }];
      const sections = allLinks.map(link => document.getElementById(link.to));
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollPos) {
          setActiveSection(allLinks[i].to);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const scrollTo = (id) => {
    if (!isHome) {
      window.location.href = '/#' + id;
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav shadow-lg shadow-black/20' : 'bg-transparent'}`}
      initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-16">
        {/* Logo */}
        <motion.button
          onClick={() => scrollTo('hero')}
          className="cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
          whileHover={{ scale: 1.05, y: -2 }}
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: '28px',
            lineHeight: '36px',
            letterSpacing: '-0.01em',
            fontWeight: 700,
            color: 'var(--text-primary)',
          }}
        >
          VD
        </motion.button>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-10 md:flex"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', letterSpacing: '0.05em', fontWeight: 500 }}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <button
                onClick={() => scrollTo(link.to)}
                className={`block cursor-pointer transition-colors duration-300 ${
                  isHome && activeSection === link.to
                    ? 'font-bold border-b pb-1'
                    : 'hover:opacity-100'
                }`}
                style={{
                  color: isHome && activeSection === link.to ? 'var(--primary)' : 'var(--text-secondary)',
                  borderColor: isHome && activeSection === link.to ? 'var(--primary)' : 'transparent',
                }}
              >
                {link.name}
              </button>
            </li>
          ))}
          <li>
            <Link
              to="/blog"
              className="block transition-colors duration-300 hover:opacity-100"
              style={{ color: 'var(--text-primary)' }}
            >
              Blog
            </Link>
          </li>
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollTo('contact')}
            className="glass-button cursor-pointer rounded-full px-8 py-2.5"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.05em', fontWeight: 500, color: 'var(--primary)' }}
          >
            Hire Me
          </button>
          <a
            href="http://localhost:5174"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-pill p-2.5 rounded-full transition-all duration-300 hover:bg-white/8"
            title="Admin Login"
            style={{ color: 'var(--text-secondary)' }}
          >
            <FaLock size={12} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer p-2 transition-opacity hover:opacity-100 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-lg"
          aria-label="Toggle navigation"
          style={{ color: 'var(--text-primary)', opacity: 0.8 }}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="glass-nav md:hidden"
            style={{ borderTop: '1px solid var(--glass-border)' }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.to}
                  onClick={() => scrollTo(link.to)}
                  className="block w-full cursor-pointer rounded-xl px-4 py-3 text-left text-sm font-medium transition-all"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    letterSpacing: '0.05em',
                    color: isHome && activeSection === link.to ? 'var(--primary)' : 'var(--text-secondary)',
                    background: isHome && activeSection === link.to ? 'rgba(255,255,255,0.06)' : 'transparent',
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.name}
                </motion.button>
              ))}
              <Link to="/blog" onClick={() => setIsOpen(false)}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-all hover:bg-white/5"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
                Blog
              </Link>
              <div className="mt-2 flex items-center gap-3 border-t pt-4" style={{ borderColor: 'var(--glass-border)' }}>
                <a href={social.github} target="_blank" rel="noopener noreferrer" className="p-2 transition-colors" style={{ color: 'var(--text-secondary)' }}><FaGithub size={20} /></a>
                <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 transition-colors" style={{ color: 'var(--text-secondary)' }}><FaLinkedin size={20} /></a>
                <a href="http://localhost:5174" target="_blank" rel="noopener noreferrer" className="p-2 transition-colors" style={{ color: 'var(--text-secondary)' }} title="Admin Login"><FaLock size={16} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
