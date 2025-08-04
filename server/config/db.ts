import dotenv from 'dotenv';
import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  dotenv.config();
  try {
    const mongoURI = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_NAME}.jhypi.mongodb.net/mydb?retryWrites=true&w=majority`;
    await mongoose.connect(mongoURI);
    console.log(`🛢️  **Database**: Successfully connected\n🌐 **Current Status**: ONLINE\n🟢 **Port**: ${process.env.PORT}\n--------------------------------------------`);
  } catch (error) {
    console.error(`🛢️ **Database**: Failed to connect\n🌐 **Current Status**: OFFLINE\n🟢 **Port**: ${process.env.PORT}\n--------------------------------------------`);
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export default connectDB;
 