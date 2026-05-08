const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
  institution: {
    type: String,
    required: [true, 'Institution name is required'],
    trim: true,
  },
  degree: {
    type: String,
    required: [true, 'Degree is required'],
    trim: true,
  },
  location: {
    type: String,
    trim: true,
  },
  startYear: {
    type: String,
    trim: true,
  },
  endYear: {
    type: String,
    trim: true,
    default: 'Present',
  },
  description: {
    type: String,
    trim: true,
  },
  grade: {
    type: String,
    trim: true,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Education', EducationSchema);
