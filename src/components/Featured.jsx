import { motion } from 'framer-motion';
import { FaRocket, FaTrophy, FaUsers } from 'react-icons/fa';
import AnimatedSection from './ui/AnimatedSection';

export default function Featured() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-primary/[0.03] to-bg-dark" />

      <div className="max-w-4xl mx-auto relative z-10">
        <AnimatedSection>
          <motion.div
            className="relative rounded-3xl overflow-hidden"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            {/* Gradient border effect */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl opacity-50" />

            <div className="relative bg-bg-card rounded-3xl p-8 md:p-12">
              {/* Label */}
              <div className="flex items-center gap-2 mb-6">
                <FaRocket className="text-secondary" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  The One That Started It All
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                EvolveX{' '}
                <span className="gradient-text">Internship</span>
              </h2>

              {/* Story */}
              <p className="text-text-secondary text-lg leading-relaxed mb-8 max-w-2xl">
                95 teams competed. Only 17 were selected. My team made the cut. Through a
                competitive hackathon, we built something the judges truly believed in — and
                that opened the door to building real AI-driven products that solve real-world
                problems.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-bg-dark/50 rounded-xl border border-border">
                  <div className="flex justify-center mb-2">
                    <FaTrophy className="text-primary text-xl" />
                  </div>
                  <p className="text-2xl font-bold text-text-primary">17/95</p>
                  <p className="text-xs text-text-muted mt-1">Teams Selected</p>
                </div>
                <div className="text-center p-4 bg-bg-dark/50 rounded-xl border border-border">
                  <div className="flex justify-center mb-2">
                    <FaRocket className="text-secondary text-xl" />
                  </div>
                  <p className="text-2xl font-bold text-text-primary">Full Stack</p>
                  <p className="text-xs text-text-muted mt-1">Developer Intern</p>
                </div>
                <div className="text-center p-4 bg-bg-dark/50 rounded-xl border border-border">
                  <div className="flex justify-center mb-2">
                    <FaUsers className="text-primary-light text-xl" />
                  </div>
                  <p className="text-2xl font-bold text-text-primary">AI Products</p>
                  <p className="text-xs text-text-muted mt-1">Building Real Solutions</p>
                </div>
              </div>

              {/* Quote */}
              <div className="border-l-2 border-primary/50 pl-4">
                <p className="text-text-muted italic">
                  "Pressure creates diamonds. And great teams make all the difference."
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
