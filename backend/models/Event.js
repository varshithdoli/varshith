const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Event name is required'],
    trim: true,
  },
  role: {
    type: String,
    trim: true, // "Participant", "Organizer", "Speaker", "Mentor"
  },
  description: {
    type: String,
    trim: true,
  },
  outcome: {
    type: String,
    trim: true, // "Winner", "Runner-up", "Participant", etc.
  },
  date: {
    type: String,
    trim: true,
  },
  images: {
    type: [String],
    default: [],
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);
