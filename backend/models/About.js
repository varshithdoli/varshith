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
      intro: 'A driven B.Tech student with strong analytical and problem-solving skills, hands-on experience in AI/ML and web development, and a passion for building impactful real-world applications. Experienced in collaborative development, leadership, and continuously learning emerging technologies.',
      tagline: 'AI/ML Enthusiast | Full Stack Developer | Problem Solver',
      email: 'dolivarshith01@gmail.com',
      github: 'https://github.com/varshithdoli',
      linkedin: 'https://www.linkedin.com/in/varshith-doli-a85286291/',
      resumeUrl: 'https://drive.google.com/file/d/1lwEdZEBxAcb6gKCNP16WGH_m0Ux3RkNy/view?usp=sharing',
      location: 'Mahabubabad, India',
    });
  }
  return about;
};

module.exports = mongoose.model('About', AboutSchema);
