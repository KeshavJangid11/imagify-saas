// server/config/mongodb.js
import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set in .env");

  try {
    // Turn on debug so mongoose prints queries/collections to console
    mongoose.set("debug", true);

    await mongoose.connect(uri); // default options are fine for driver v4+
    console.log("MongoDB connected:", uri.split("@").pop() || uri);
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};

export default connectDB;
