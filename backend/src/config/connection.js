import mongoose from "mongoose";

export const connectDB = async (config) => {
  try {
    await mongoose.connect(config.databaseUri);
    console.log("✅ MongoDB connected successfully.");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    throw error;
  }
};
