import { FaGithub, FaLinkedin, FaHeart, FaArrowUp } from 'react-icons/fa';
import personal from '../data/personal.json';

const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'Contact', to: 'contact' },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-bg-card/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <button onClick={() => scrollTo('hero')} className="text-2xl font-bold cursor-pointer mb-4 block">
              <span className="gradient-text">&lt;VD</span>
              <span className="text-text-primary"> /&gt;</span>
            </button>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              {personal.tagline}. Building impactful real-world applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <button
                    onClick={() => scrollTo(link.to)}
                    className="text-text-secondary hover:text-primary transition-colors text-sm cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-3 mb-4">
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-bg-dark border border-border rounded-xl text-text-secondary hover:text-primary hover:border-primary/50 transition-all"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-bg-dark border border-border rounded-xl text-text-secondary hover:text-primary hover:border-primary/50 transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
            <p className="text-text-muted text-sm">
              {personal.email}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm flex items-center gap-1">
            © {new Date().getFullYear()} {personal.name}. Made with <FaHeart className="text-red-400 text-xs" /> and React
          </p>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors cursor-pointer"
          >
            <FaArrowUp size={12} /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
