const mongoose = require('mongoose');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI, { dbName: 'eventsdb' });
  console.log('MongoDB connected');
};

module.exports = connectDB;
