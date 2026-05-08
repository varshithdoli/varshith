require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const connectDB = require('../config/db');

const seed = async () => {
  await connectDB();

  const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (existing) {
    console.log(`✅ Admin already exists: ${existing.email}`);
    process.exit(0);
  }

  await Admin.create({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
  });

  console.log(`✅ Admin seeded: ${process.env.ADMIN_EMAIL}`);
  console.log(`   Password: ${process.env.ADMIN_PASSWORD}`);
  console.log(`\n⚠️  Change these credentials immediately in production!`);
  process.exit(0);
};

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
