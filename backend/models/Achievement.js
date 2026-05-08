const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Achievement title is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  date: {
    type: String, // "2024" or "March 2024"
    trim: true,
  },
  proof: {
    type: String, // URL to proof image/doc or external link
    default: null,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Achievement', AchievementSchema);
