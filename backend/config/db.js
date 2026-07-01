const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    console.error('💡 If IP whitelist error, go to MongoDB Atlas → Network Access → Add your current IP or allow 0.0.0.0/0');
    process.exit(1);
  }
};

module.exports = connectDB;
