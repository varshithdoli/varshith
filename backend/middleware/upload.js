const multer = require('multer');
const path = require('path');
const { PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const { b2Client, BUCKET, BUCKET_URL } = require('../config/b2');
const crypto = require('crypto');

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
 * @param {Buffer} buffer - file buffer
 * @param {string} originalName - original filename
 * @param {string} mimetype - file MIME type
 * @param {string} folder - B2 folder/prefix
 * @returns {Promise<string>} public URL
 */
const uploadToB2 = async (buffer, originalName, mimetype, folder = 'uploads') => {
  const ext = path.extname(originalName);
  const uniqueName = `${folder}/${crypto.randomBytes(16).toString('hex')}${ext}`;

  await b2Client.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: uniqueName,
    Body: buffer,
    ContentType: mimetype,
    ACL: 'public-read',
  }));

  return `${BUCKET_URL}/${uniqueName}`;
};

/**
 * Delete a file from B2 by its full URL or key
 */
const deleteFromB2 = async (fileUrl) => {
  if (!fileUrl || !BUCKET_URL) return;
  const key = fileUrl.replace(`${BUCKET_URL}/`, '');
  await b2Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
};

module.exports = { upload, uploadToB2, deleteFromB2 };
