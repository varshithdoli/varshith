const mongoose = require('mongoose');

const CertificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Certification title is required'],
    trim: true,
  },
  issuer: {
    type: String,
    required: [true, 'Issuer is required'],
    trim: true,
  },
  date: {
    type: String, // "March 2024"
    trim: true,
  },
  file: {
    type: String, // URL to uploaded certificate (B2)
    default: null,
  },
  verificationLink: {
    type: String,
    trim: true,
    default: null,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Certification', CertificationSchema);
