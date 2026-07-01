import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import SpotlightCard from './ui/SpotlightCard';
import { fetchAbout } from '../api/client';
import { aboutFallback } from '../data/staticContent';

export default function Contact() {
  const [about, setAbout] = useState(aboutFallback);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchAbout().then(d => { if (d) setAbout({ ...aboutFallback, ...d }); }).catch(() => {});
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('https://formspree.io/f/xojkbkea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, subject: formData.subject, message: formData.message, _replyto: formData.email }),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch {
      const mailto = `mailto:${about.contactEmail || about.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
      window.open(mailto, '_blank');
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 5000);
    }
  };

  const contactInfo = [
    { icon: <FaEnvelope />, label: 'Email', value: about.email, href: `mailto:${about.email}` },
    { icon: <FaPhone />, label: 'Phone', value: about.phone || aboutFallback.phone, href: `tel:${about.phone || aboutFallback.phone}` },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: about.location },
  ];

  const socialLinks = [
    { icon: <FaGithub />, href: about.github || aboutFallback.github, label: 'GitHub' },
    { icon: <FaLinkedin />, href: about.linkedin || aboutFallback.linkedin, label: 'LinkedIn' },
  ];

  return (
    <SectionWrapper id="contact" title="Get In Touch" subtitle="Have a project in mind? Let's work together!">
      <div className="grid lg:grid-cols-5 gap-12">
        <AnimatedSection direction="left" className="lg:col-span-2">
          <div className="space-y-6">
            <p className="text-text-secondary text-lg leading-8">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
            </p>
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <SpotlightCard key={i} className="flex items-center gap-4 rounded-2xl p-4 group">
                  <div className="relative z-10 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20 group-hover:bg-secondary/15 transition-colors shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="relative z-10 text-text-primary hover:text-secondary transition-colors font-medium">{item.value}</a>
                    ) : (
                      <p className="relative z-10 text-text-primary font-medium">{item.value}</p>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
            <div className="pt-6 border-t border-white/10">
              <p className="text-sm text-text-muted mb-4">Find me on</p>
              <div className="flex gap-3">
                {socialLinks.map((link, i) => (
                  <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}
                    className="magnetic glass-panel p-3 rounded-full text-text-secondary hover:text-secondary transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70">
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right" className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="glass-panel rounded-[1.75rem] p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 font-mono text-xs text-text-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-secondary/80" />
              <span className="ml-2">contact.shell</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Your Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/60 transition-all" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Your Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/60 transition-all" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-text-secondary mb-2">Subject</label>
              <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Project Discussion"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/60 transition-all" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="Tell me about your project..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/60 transition-all resize-none" />
            </div>
            <motion.button type="submit" disabled={status === 'sending'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="magnetic w-full flex items-center justify-center gap-2 px-8 py-4 bg-white text-bg-dark font-semibold rounded-full hover:bg-secondary-light transition-all shadow-lg shadow-primary/25 disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70">
              {status === 'sending' ? <>Sending...</> : <><FaPaperPlane /> Send Message</>}
            </motion.button>
            {status === 'success' && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center text-secondary font-medium">Message sent successfully!</motion.p>}
            {status === 'error' && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center text-red-400 font-medium">Something went wrong. Please try again.</motion.p>}
          </form>
        </AnimatedSection>
      </div>
    </SectionWrapper>
  );
}
