const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const { uploadToB2, deleteFromB2 } = require('../middleware/upload');
const Certification = require('../models/Certification');
const crudFactory = require('../controllers/crudFactory');

const { getAll, getOne, remove } = crudFactory(Certification, { defaultSort: { order: 1, createdAt: -1 } });

router.get('/', getAll);
router.get('/:id', getOne);

// Create with optional file upload
router.post('/', protect, upload.single('file'), async (req, res) => {
  try {
    let fileUrl = req.body.file;
    if (req.file) {
      fileUrl = await uploadToB2(req.file.buffer, req.file.originalname, req.file.mimetype, 'certifications');
    }
    const cert = await Certification.create({ ...req.body, file: fileUrl });
    res.status(201).json({ success: true, data: cert });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Update with optional file upload
router.put('/:id', protect, upload.single('file'), async (req, res) => {
  try {
    const cert = await Certification.findById(req.params.id);
    if (!cert) return res.status(404).json({ success: false, message: 'Certification not found' });
    if (req.file) {
      if (cert.file) await deleteFromB2(cert.file).catch(() => {});
      req.body.file = await uploadToB2(req.file.buffer, req.file.originalname, req.file.mimetype, 'certifications');
    }
    const updated = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const cert = await Certification.findById(req.params.id);
    if (!cert) return res.status(404).json({ success: false, message: 'Certification not found' });
    if (cert.file) await deleteFromB2(cert.file).catch(() => {});
    await cert.deleteOne();
    res.json({ success: true, message: 'Certification deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
