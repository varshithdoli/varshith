import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';
import Modal from './ui/Modal';
import SpotlightCard from './ui/SpotlightCard';
import { fetchActivities, fetchEvents } from '../api/client';
import { activityFallback, eventFallback } from '../data/staticContent';

export default function Gallery() {
  const [activities, setActivities] = useState(activityFallback);
  const [events, setEvents] = useState(eventFallback);
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState('activities');

  useEffect(() => {
    fetchActivities().then(d => { if (d?.length > 0) setActivities(d); }).catch(() => {});
    fetchEvents().then(d => { if (d?.length > 0) setEvents(d); }).catch(() => {});
  }, []);

  const items = tab === 'activities' ? activities : events;

  if (activities.length === 0 && events.length === 0) return null;

  return (
    <SectionWrapper id="gallery" title="Activities & Events" subtitle="Beyond the code">
      {/* Tabs */}
      <AnimatedSection>
        <div className="flex justify-center gap-3 mb-10">
          {activities.length > 0 && (
            <button onClick={() => setTab('activities')}
              className={`magnetic px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 ${
                tab === 'activities' ? 'bg-white text-bg-dark shadow-lg shadow-primary/25' : 'glass-panel text-text-secondary hover:text-white'
              }`}>
              Activities
            </button>
          )}
          {events.length > 0 && (
            <button onClick={() => setTab('events')}
              className={`magnetic px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 ${
                tab === 'events' ? 'bg-white text-bg-dark shadow-lg shadow-primary/25' : 'glass-panel text-text-secondary hover:text-white'
              }`}>
              Events
            </button>
          )}
        </div>
      </AnimatedSection>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, i) => (
          <AnimatedSection key={item._id || i} delay={i * 0.08}>
            <SpotlightCard as={motion.div} whileHover={{ y: -8, scale: 1.01 }}
              className="rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
              onClick={() => setSelected(item)}>
              {/* Image */}
              {(item.images?.length > 0) && (
                <div className="h-40 overflow-hidden">
                  <img src={item.images[0]} alt={item.title || item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-bold text-text-primary text-sm mb-1 relative z-10">{item.title || item.name}</h3>
                {(item.type || item.role) && (
                  <span className="relative z-10 text-xs capitalize" style={{ color: 'var(--primary)' }}>{item.type || item.role}</span>
                )}
                {item.description && (
                  <p className="relative z-10 text-xs text-text-secondary mt-2 line-clamp-2">{item.description}</p>
                )}
              </div>
            </SpotlightCard>
          </AnimatedSection>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected.title || selected.name}>
          <div className="space-y-4">
            {selected.images?.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {selected.images.map((img, i) => (
                  <img key={i} src={img} alt="" className="rounded-lg w-full h-32 object-cover" />
                ))}
              </div>
            )}
            {selected.description && <p className="text-text-secondary text-sm">{selected.description}</p>}
            {selected.outcome && <p className="text-secondary text-sm font-medium">Outcome: {selected.outcome}</p>}
            {selected.date && <p className="text-text-muted text-xs">{selected.date}</p>}
          </div>
        </Modal>
      )}
    </SectionWrapper>
  );
}
