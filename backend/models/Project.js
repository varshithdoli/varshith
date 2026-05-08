const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [200, 'Short description cannot exceed 200 characters'],
  },
  fullDescription: {
    type: String,
    trim: true,
  },
  techStack: {
    type: [String],
    default: [],
  },
  githubLink: {
    type: String,
    required: [true, 'GitHub link is required'],
    trim: true,
  },
  liveLink: {
    type: String,
    trim: true,
    default: null,
  },
  image: {
    type: String,
    required: [true, 'Project image is required'],
  },
  category: {
    type: String,
    enum: ['AI', 'Web', 'FullStack', 'Other'],
    default: 'Other',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ['published', 'draft'],
    default: 'draft',
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

ProjectSchema.index({ status: 1, featured: -1, order: 1 });

module.exports = mongoose.model('Project', ProjectSchema);
