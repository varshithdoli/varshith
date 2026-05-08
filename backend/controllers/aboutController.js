const About = require('../models/About');
const { uploadToB2, deleteFromB2 } = require('../middleware/upload');

// GET /api/about
const getAbout = async (req, res) => {
  try {
    const about = await About.getOrCreate();
    res.json({ success: true, data: about });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/about
const updateAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) about = new About();

    if (req.file) {
      if (about.profileImage) await deleteFromB2(about.profileImage).catch(() => {});
      req.body.profileImage = await uploadToB2(req.file.buffer, req.file.originalname, req.file.mimetype, 'profile');
    }

    Object.assign(about, req.body);
    await about.save();
    res.json({ success: true, data: about });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { getAbout, updateAbout };
