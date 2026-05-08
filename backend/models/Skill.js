const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Skill name is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Skill category is required'],
    trim: true,
    // e.g. "Languages", "Frameworks", "AI/ML", "DevOps", "Databases", "Tools"
  },
  icon: {
    type: String, // icon identifier or URL
    default: null,
  },
  priority: {
    type: Number,
    default: 0, // higher = shown first within category
  },
}, { timestamps: true });

SkillSchema.index({ category: 1, priority: -1 });

module.exports = mongoose.model('Skill', SkillSchema);
