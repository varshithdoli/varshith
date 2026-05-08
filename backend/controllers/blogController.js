const Blog = require('../models/Blog');
const { uploadToB2, deleteFromB2 } = require('../middleware/upload');

// GET /api/blogs
const getBlogs = async (req, res) => {
  try {
    const { published, tag } = req.query;
    const filter = {};
    if (published !== undefined) filter.published = published === 'true';
    if (tag) filter.tags = tag;

    const blogs = await Blog.find(filter).select('-content').sort({ createdAt: -1 });
    res.json({ success: true, count: blogs.length, data: blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/blogs/:slug
const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/blogs/id/:id  (admin use)
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/blogs
const createBlog = async (req, res) => {
  try {
    let coverImage = req.body.coverImage;
    if (req.file) {
      coverImage = await uploadToB2(req.file.buffer, req.file.originalname, req.file.mimetype, 'blogs');
    }
    const blog = await Blog.create({ ...req.body, coverImage });
    res.status(201).json({ success: true, data: blog });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// PUT /api/blogs/:id
const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });

    if (req.file) {
      if (blog.coverImage) await deleteFromB2(blog.coverImage).catch(() => {});
      req.body.coverImage = await uploadToB2(req.file.buffer, req.file.originalname, req.file.mimetype, 'blogs');
    }

    Object.assign(blog, req.body);
    await blog.save(); // triggers pre-save for slug + readTime
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/blogs/:id
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    if (blog.coverImage) await deleteFromB2(blog.coverImage).catch(() => {});
    await blog.deleteOne();
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getBlogs, getBlogBySlug, getBlogById, createBlog, updateBlog, deleteBlog };
