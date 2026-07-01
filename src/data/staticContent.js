import personal from './personal.json';
import projects from './projects.json';
import skills from './skills.json';
import experience from './experience.json';
import certifications from './certifications.json';

const categoryForProject = (project) => {
  const text = `${project.title} ${project.techStack?.join(' ') || ''}`.toLowerCase();
  if (text.includes('ai') || text.includes('machine') || text.includes('nlp') || text.includes('vision')) return 'AI';
  if (text.includes('react') || text.includes('node') || text.includes('web')) return 'FullStack';
  return 'Other';
};

const splitDuration = (duration = '') => {
  const [startDate = '', endDate = ''] = duration.split(/\s+-\s+/);
  return { startDate, endDate };
};

export const aboutFallback = {
  name: personal.name,
  tagline: personal.tagline,
  intro: personal.bio,
  email: personal.email,
  contactEmail: personal.contactEmail,
  phone: personal.phone,
  location: personal.location,
  github: personal.social.github,
  linkedin: personal.social.linkedin,
  resumeUrl: personal.resumeLink,
  profileImage: '/images/profile.jpg',
};

export const projectFallback = projects.map((project, index) => ({
  _id: `static-project-${project.id}`,
  ...project,
  shortDescription: project.description,
  fullDescription: project.description,
  category: categoryForProject(project),
  featured: index < 3,
  status: 'published',
  order: index + 1,
}));

export const groupedSkillsFallback = skills.categories.reduce((grouped, category) => {
  grouped[category.name] = category.skills;
  return grouped;
}, {});

export const skillsFallback = skills.categories.flatMap((category) =>
  category.skills.map((skill, index) => ({
    _id: `static-skill-${category.name}-${skill}`,
    name: skill,
    category: category.name,
    priority: category.skills.length - index,
  }))
);

export const experienceFallback = experience.experience.map((item) => ({
  _id: `static-experience-${item.id}`,
  role: item.role,
  company: item.organization,
  type: item.role.toLowerCase().includes('volunteer') ? 'volunteer' : 'internship',
  ...splitDuration(item.duration),
  description: item.description,
  techStack: [],
}));

export const educationFallback = experience.education.map((item) => ({
  _id: `static-education-${item.id}`,
  title: item.degree,
  institution: item.institution,
  duration: item.duration,
  score: item.score,
}));

export const certificationFallback = certifications.map((cert) => ({
  _id: `static-certification-${cert.id}`,
  title: cert.name,
  issuer: cert.issuer,
  date: cert.date,
  description: cert.description,
  verificationLink: cert.credentialLink,
  file: cert.credentialLink,
}));

export const activityFallback = [
  {
    _id: 'static-activity-praveshika',
    title: 'PRAVESHIKA Scout Training Course',
    type: 'volunteering',
    description: 'Completed scout training focused on discipline, leadership, teamwork, and community service.',
    date: 'June 30 - July 13, 2025',
    images: ['/gallery/praveshika-ceremony.jpg', '/gallery/scouts-day.jpg'],
  },
  {
    _id: 'static-activity-hackforge',
    title: 'HackForge 2026',
    type: 'hackathon',
    description: 'Participated in a 48-hour national-level hackathon at CMR Institute of Technology.',
    date: 'March 05-07, 2026',
    images: ['/gallery/hackforge.jpg', '/gallery/cmr-college.jpg'],
  },
];

export const eventFallback = [
  {
    _id: 'static-event-cmr',
    name: 'CMR Institute of Technology',
    role: 'Student',
    description: 'B.Tech CSE-AIML academic journey and campus activities.',
    images: ['/gallery/cmr-college.jpg'],
  },
  {
    _id: 'static-event-sri-chaitanya',
    name: 'Sri Chaitanya Junior College',
    role: 'Student',
    description: 'Intermediate education with a score of 917.',
    outcome: '917',
    images: ['/gallery/sri-chaitanya.jpg'],
  },
  {
    _id: 'static-event-maharshi',
    name: 'Maharshi Vidyalaya',
    role: 'Student',
    description: 'Schooling completed with 10 GPA.',
    outcome: '10 GPA',
    images: ['/gallery/maharshi-school.jpg'],
  },
];
