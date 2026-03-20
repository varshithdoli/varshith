import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExpand } from 'react-icons/fa';
import SectionWrapper from './ui/SectionWrapper';
import AnimatedSection from './ui/AnimatedSection';

const galleryItems = [
  {
    id: 1,
    title: 'Praveshika Certificate Ceremony',
    description: 'Receiving Level 1 HSGA Praveshika certificate from college director and principal at CMR Institute of Technology',
    category: 'Achievements',
    image: '/gallery/praveshika-ceremony.jpg',
  },
  {
    id: 2,
    title: 'World Scouts Day Outreach',
    description: 'Visited Satyam Vidya Mandir school on World Scouts Day to teach children about cancer awareness and responsible phone usage',
    category: 'Activities',
    image: '/gallery/scouts-day.jpg',
  },
  {
    id: 3,
    title: 'CMR Institute of Technology',
    description: 'My college — pursuing B.Tech CSE-AIML',
    category: 'Education',
    image: '/gallery/cmr-college.jpg',
  },
  {
    id: 4,
    title: 'HackForge 2026',
    description: 'Participated in a 48-hour national-level hackathon, showcasing innovation and teamwork',
    category: 'Events',
    image: '/gallery/hackforge.jpg',
  },
  {
    id: 5,
    title: 'Sri Chaitanya Junior College',
    description: 'My intermediate college — Sri Chaitanya Educational Institutions',
    category: 'Education',
    image: '/gallery/sri-chaitanya.jpg',
  },
  {
    id: 6,
    title: 'Maharshi Vidyalaya',
    description: 'My school — where my education journey began (10 GPA)',
    category: 'Education',
    image: '/gallery/maharshi-school.jpg',
  },
];

const categories = ['All', ...new Set(galleryItems.map(item => item.category))];

const cardColors = [
  'from-primary/30 to-primary-dark/20',
  'from-secondary/30 to-secondary-dark/20',
  'from-primary-light/30 to-secondary/20',
  'from-secondary/20 to-primary/30',
  'from-primary/20 to-primary-light/30',
  'from-secondary-dark/30 to-primary/20',
];

function GalleryCard({ item, index }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`absolute inset-0 ${!imgError ? '' : `bg-gradient-to-br ${cardColors[index % cardColors.length]}`}`}>
      {!imgError ? (
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl font-bold text-white/10">{item.title.charAt(0)}</span>
        </div>
      )}
    </div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <SectionWrapper id="gallery" title="Gallery" subtitle="Moments from my journey">
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
              activeCategory === cat
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'bg-bg-card text-text-secondary border border-border hover:border-primary/50 hover:text-text-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <AnimatedSection delay={index * 0.05}>
                <div
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer border border-border hover:border-primary/50 transition-all duration-300"
                  onClick={() => setSelectedImage(item)}
                >
                  {/* Image or Gradient Background */}
                  <GalleryCard item={item} index={index} />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-primary/20 text-primary-light rounded-md mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-white text-lg">{item.title}</h3>
                    <p className="text-text-secondary text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.description}
                    </p>
                  </div>

                  {/* Expand Icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-2 bg-black/50 rounded-lg text-white">
                      <FaExpand size={14} />
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedImage(null)} />
            <motion.div
              className="relative z-10 max-w-2xl w-full bg-bg-card rounded-2xl border border-border overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.classList.add(`bg-gradient-to-br`, 'from-primary/30', 'to-secondary/20');
                  }}
                />
              </div>
              <div className="p-6">
                <span className="inline-block px-2 py-1 text-xs font-medium bg-primary/20 text-primary-light rounded-md mb-2">
                  {selectedImage.category}
                </span>
                <h3 className="text-2xl font-bold text-text-primary">{selectedImage.title}</h3>
                <p className="text-text-secondary mt-2">{selectedImage.description}</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
