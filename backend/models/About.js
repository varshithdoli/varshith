const mongoose = require('mongoose');

const AboutSchema = new mongoose.Schema({
  intro: {
    type: String,
    required: [true, 'Intro text is required'],
  },
  tagline: {
    type: String,
    trim: true,
  },
  profileImage: {
    type: String, // B2 URL
    default: null,
  },
  resumeUrl: {
    type: String,
    default: null,
  },
  email: {
    type: String,
    trim: true,
  },
  github: {
    type: String,
    trim: true,
  },
  linkedin: {
    type: String,
    trim: true,
  },
  twitter: {
    type: String,
    trim: true,
  },
  location: {
    type: String,
    trim: true,
    default: 'India',
  },
}, { timestamps: true });

// Only one About document should exist
AboutSchema.statics.getOrCreate = async function () {
  let about = await this.findOne();
  if (!about) {
    about = await this.create({
      intro: 'I build intelligent systems that solve real-world problems using AI and full stack technologies.',
      tagline: 'Full Stack Developer | AI/ML Enthusiast',
      email: 'varshithdoli@gmail.com',
      location: 'India',
    });
  }
  return about;
};

module.exports = mongoose.model('About', AboutSchema);
