const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

// Check if B2 is configured
const isB2Configured = () => {
  return process.env.B2_KEY_ID && 
         process.env.B2_KEY_ID !== 'FILL_YOUR_KEY_ID_HERE' &&
         process.env.B2_BUCKET_NAME && 
         process.env.B2_BUCKET_NAME !== 'FILL_YOUR_BUCKET_NAME_HERE';
};

let b2Client, BUCKET, BUCKET_URL;
if (isB2Configured()) {
  const b2Config = require('../config/b2');
  b2Client = b2Config.b2Client;
  BUCKET = b2Config.BUCKET;
  BUCKET_URL = b2Config.BUCKET_URL;
  console.log('✅ Backblaze B2 configured');
} else {
  console.log('⚠️  Backblaze B2 not configured — file uploads will return placeholder URLs. Set B2_KEY_ID and B2_BUCKET_NAME in .env to enable.');
}

// Memory storage — files handled in-memory before B2 upload
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp|pdf|svg/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mime = allowedTypes.test(file.mimetype);
  if (ext && mime) return cb(null, true);
  cb(new Error('Only images and PDFs are allowed'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

/**
 * Upload a single file buffer to Backblaze B2
 * Falls back to a placeholder URL if B2 is not configured
 */
const uploadToB2 = async (buffer, originalName, mimetype, folder = 'uploads') => {
  const ext = path.extname(originalName);
  const uniqueName = `${folder}/${crypto.randomBytes(16).toString('hex')}${ext}`;

  if (!isB2Configured() || !b2Client) {
    // Return a placeholder — user can paste image URLs manually in admin
    console.log(`⚠️  B2 not configured. File "${originalName}" not uploaded. Use image URL instead.`);
    return `https://placehold.co/600x400/1E293B/6366F1?text=${encodeURIComponent(path.basename(originalName, ext))}`;
  }

  const { PutObjectCommand } = require('@aws-sdk/client-s3');
  await b2Client.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: uniqueName,
    Body: buffer,
    ContentType: mimetype,
  }));

  return `${BUCKET_URL}/${uniqueName}`;
};

/**
 * Delete a file from B2 by its full URL or key
 */
const deleteFromB2 = async (fileUrl) => {
  if (!fileUrl || !isB2Configured() || !b2Client || !BUCKET_URL) return;
  if (fileUrl.includes('placehold.co')) return; // skip placeholders
  try {
    const { DeleteObjectCommand } = require('@aws-sdk/client-s3');
    const key = fileUrl.replace(`${BUCKET_URL}/`, '');
    await b2Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
  } catch (err) {
    console.error('B2 delete error:', err.message);
  }
};

module.exports = { upload, uploadToB2, deleteFromB2 };
