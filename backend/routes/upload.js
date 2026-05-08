const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload, uploadToB2 } = require('../middleware/upload');

/**
 * POST /api/upload/single  — upload a single file, return URL
 * POST /api/upload/multiple — upload multiple files, return URLs array
 * Used by admin for standalone file uploads (e.g. achievement proofs)
 */
router.post('/single', protect, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file provided' });
    const folder = req.body.folder || 'misc';
    const url = await uploadToB2(req.file.buffer, req.file.originalname, req.file.mimetype, folder);
    res.json({ success: true, url });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/multiple', protect, upload.array('files', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ success: false, message: 'No files provided' });
    const folder = req.body.folder || 'misc';
    const urls = await Promise.all(
      req.files.map(f => uploadToB2(f.buffer, f.originalname, f.mimetype, folder))
    );
    res.json({ success: true, urls });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
