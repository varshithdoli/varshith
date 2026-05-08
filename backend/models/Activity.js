const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Activity title is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  type: {
    type: String,
    enum: ['hackathon', 'workshop', 'community', 'open-source', 'volunteering', 'other'],
    default: 'other',
  },
  images: {
    type: [String], // array of B2 URLs
    default: [],
  },
  date: {
    type: String,
    trim: true,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Activity', ActivitySchema);
