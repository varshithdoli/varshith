const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload, uploadToB2, deleteFromB2 } = require('../middleware/upload');
const Activity = require('../models/Activity');

// GET all
router.get('/', async (req, res) => {
  try {
    const items = await Activity.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET one
router.get('/:id', async (req, res) => {
  try {
    const item = await Activity.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST — multiple images
router.post('/', protect, upload.array('images', 10), async (req, res) => {
  try {
    let images = req.body.images ? (Array.isArray(req.body.images) ? req.body.images : [req.body.images]) : [];
    if (req.files && req.files.length > 0) {
      const uploaded = await Promise.all(
        req.files.map(f => uploadToB2(f.buffer, f.originalname, f.mimetype, 'activities'))
      );
      images = [...images, ...uploaded];
    }
    const item = await Activity.create({ ...req.body, images });
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT
router.put('/:id', protect, upload.array('images', 10), async (req, res) => {
  try {
    const item = await Activity.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });

    let images = req.body.images ? (Array.isArray(req.body.images) ? req.body.images : [req.body.images]) : item.images;
    if (req.files && req.files.length > 0) {
      const uploaded = await Promise.all(
        req.files.map(f => uploadToB2(f.buffer, f.originalname, f.mimetype, 'activities'))
      );
      images = [...images, ...uploaded];
    }

    const updated = await Activity.findByIdAndUpdate(req.params.id, { ...req.body, images }, { new: true, runValidators: true });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE
router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await Activity.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    await Promise.all(item.images.map(url => deleteFromB2(url).catch(() => {})));
    await item.deleteOne();
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
