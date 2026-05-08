const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload, uploadToB2, deleteFromB2 } = require('../middleware/upload');
const Event = require('../models/Event');

router.get('/', async (req, res) => {
  try {
    const items = await Event.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await Event.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.post('/', protect, upload.array('images', 10), async (req, res) => {
  try {
    let images = req.body.images ? (Array.isArray(req.body.images) ? req.body.images : [req.body.images]) : [];
    if (req.files?.length) {
      const urls = await Promise.all(req.files.map(f => uploadToB2(f.buffer, f.originalname, f.mimetype, 'events')));
      images = [...images, ...urls];
    }
    const item = await Event.create({ ...req.body, images });
    res.status(201).json({ success: true, data: item });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

router.put('/:id', protect, upload.array('images', 10), async (req, res) => {
  try {
    const item = await Event.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    let images = req.body.images ? (Array.isArray(req.body.images) ? req.body.images : [req.body.images]) : item.images;
    if (req.files?.length) {
      const urls = await Promise.all(req.files.map(f => uploadToB2(f.buffer, f.originalname, f.mimetype, 'events')));
      images = [...images, ...urls];
    }
    const updated = await Event.findByIdAndUpdate(req.params.id, { ...req.body, images }, { new: true, runValidators: true });
    res.json({ success: true, data: updated });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await Event.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    await Promise.all(item.images.map(url => deleteFromB2(url).catch(() => {})));
    await item.deleteOne();
    res.json({ success: true, message: 'Deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;
