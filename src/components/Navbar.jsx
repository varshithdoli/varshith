import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { fetchAbout } from '../api/client';

const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'Certifications', to: 'certifications' },
  { name: 'Gallery', to: 'gallery' },
  { name: 'Contact', to: 'contact' },
];

const fallbackSocial = {
  github: 'https://github.com/varshithdoli',
  linkedin: 'https://www.linkedin.com/in/varshith-doli-a85286291/',
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [social, setSocial] = useState(fallbackSocial);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    fetchAbout().then(d => {
      if (d) setSocial({ github: d.github || fallbackSocial.github, linkedin: d.linkedin || fallbackSocial.linkedin });
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (!isHome) return;
      const sections = navLinks.map(link => document.getElementById(link.to));
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].to);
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent'}`}
      initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.button onClick={() => scrollTo('hero')} className="text-xl md:text-2xl font-bold cursor-pointer" whileHover={{ scale: 1.05 }}>
            <span className="gradient-text">&lt;VD</span>
            <span className="text-text-primary"> /&gt;</span>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button key={link.to} onClick={() => scrollTo(link.to)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer ${
                  isHome && activeSection === link.to ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}>
                {isHome && activeSection === link.to && (
                  <motion.div className="absolute inset-0 bg-primary/10 rounded-lg" layoutId="activeNav"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            ))}
            <Link to="/blog" className="px-4 py-2 text-sm font-medium rounded-lg text-text-secondary hover:text-text-primary transition-all duration-300">
              Blog
            </Link>
          </div>

          {/* Desktop Social + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href={social.github} target="_blank" rel="noopener noreferrer" className="p-2 text-text-secondary hover:text-primary transition-colors rounded-lg hover:bg-bg-card">
              <FaGithub size={18} />
            </a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-text-secondary hover:text-primary transition-colors rounded-lg hover:bg-bg-card">
              <FaLinkedin size={18} />
            </a>
            <button onClick={() => scrollTo('contact')}
              className="ml-2 px-5 py-2 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 cursor-pointer">
              Hire Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-text-primary hover:text-primary transition-colors cursor-pointer">
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="lg:hidden glass border-t border-border" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.button key={link.to} onClick={() => scrollTo(link.to)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isHome && activeSection === link.to ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
                  }`}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  {link.name}
                </motion.button>
              ))}
              <Link to="/blog" onClick={() => setIsOpen(false)} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-card transition-all">
                Blog
              </Link>
              <div className="flex items-center gap-3 pt-4 border-t border-border mt-2">
                <a href={social.github} target="_blank" rel="noopener noreferrer" className="p-2 text-text-secondary hover:text-primary transition-colors"><FaGithub size={20} /></a>
                <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-text-secondary hover:text-primary transition-colors"><FaLinkedin size={20} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
