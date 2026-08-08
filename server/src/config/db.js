const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    console.log('MongoDB already connected.');
    return;
  }

  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/rental_management';

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log(`[Database] MongoDB Connected successfully to host: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database Warning] Could not connect to MongoDB at ${mongoURI}: ${error.message}`);
    console.log('[Database Note] If running without a live local/Atlas MongoDB, the server will keep running, and you can provide MONGO_URI in .env or run `npm run seed` once MongoDB is online.');
  }
};

module.exports = { connectDB, getIsConnected: () => isConnected };
