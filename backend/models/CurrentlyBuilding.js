const mongoose = require('mongoose');

const CurrentlyBuildingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  techStack: {
    type: [String],
    default: [],
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0, // percentage
  },
  status: {
    type: String,
    enum: ['planning', 'in-progress', 'almost-done', 'on-hold'],
    default: 'in-progress',
  },
  githubLink: {
    type: String,
    default: null,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('CurrentlyBuilding', CurrentlyBuildingSchema);
