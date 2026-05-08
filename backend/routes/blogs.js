const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const {
  getBlogs, getBlogBySlug, getBlogById, createBlog, updateBlog, deleteBlog
} = require('../controllers/blogController');

// Public
router.get('/', getBlogs);
router.get('/slug/:slug', getBlogBySlug);

// Admin
router.get('/id/:id', protect, getBlogById);
router.post('/', protect, upload.single('coverImage'), createBlog);
router.put('/:id', protect, upload.single('coverImage'), updateBlog);
router.delete('/:id', protect, deleteBlog);

module.exports = router;
