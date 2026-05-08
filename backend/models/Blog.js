const mongoose = require('mongoose');
const slugify = require('slugify');

const BlogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Blog title is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  content: {
    type: String,
    required: [true, 'Blog content is required'],
  },
  coverImage: {
    type: String,
    default: null,
  },
  tags: {
    type: [String],
    default: [],
  },
  published: {
    type: Boolean,
    default: false,
  },
  readTime: {
    type: Number, // in minutes
    default: 1,
  },
}, { timestamps: true });

// Auto-generate unique slug from title
BlogSchema.pre('save', async function (next) {
  if (!this.isModified('title') && this.slug) return next();

  let baseSlug = slugify(this.title, { lower: true, strict: true });
  let slug = baseSlug;
  let count = 1;

  while (await mongoose.model('Blog').exists({ slug, _id: { $ne: this._id } })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }
  this.slug = slug;

  // Estimate read time (~200 wpm)
  if (this.content) {
    const words = this.content.trim().split(/\s+/).length;
    this.readTime = Math.max(1, Math.ceil(words / 200));
  }

  next();
});

BlogSchema.index({ published: 1, createdAt: -1 });

module.exports = mongoose.model('Blog', BlogSchema);
