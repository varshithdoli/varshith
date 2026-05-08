const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true,
  },
  company: {
    type: String,
    trim: true,
  },
  type: {
    type: String,
    enum: ['internship', 'freelance', 'part-time', 'full-time', 'volunteer'],
    default: 'internship',
  },
  startDate: {
    type: String, // "Jan 2024" format for display flexibility
    trim: true,
  },
  endDate: {
    type: String,
    trim: true,
    default: 'Present',
  },
  description: {
    type: String,
    trim: true,
  },
  techStack: {
    type: [String],
    default: [],
  },
  impact: {
    type: String,
    trim: true,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Experience', ExperienceSchema);
