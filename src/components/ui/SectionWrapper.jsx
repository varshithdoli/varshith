import { motion } from 'framer-motion';

export default function SectionWrapper({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 px-4 md:px-8 lg:px-16 ${className}`}>
      {/* Ambient glow behind section */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '70%',
          height: '50%',
          background: 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.06), transparent 70%)',
          filter: 'blur(80px)',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              marginBottom: '64px',
            }}
          >
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'var(--text-tertiary)',
              marginBottom: '16px',
              textAlign: 'center',
            }}>
              {id || 'section'}
            </p>
            <h2 style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              color: 'var(--text-primary)',
              marginBottom: '16px',
              textAlign: 'center',
            }}>
              {title}
            </h2>
            {subtitle && (
              <p style={{
                fontSize: '17px',
                lineHeight: '28px',
                color: 'var(--text-secondary)',
                maxWidth: '540px',
                textAlign: 'center',
              }}>
                {subtitle}
              </p>
            )}
            <div style={{ marginTop: '24px' }}>
              <div style={{
                height: '1px',
                width: '80px',
                background: 'linear-gradient(to right, transparent, rgba(124, 58, 237, 0.4), transparent)',
              }} />
            </div>
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
