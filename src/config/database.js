import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Connect to the database and return the database instance
export async function connectToDatabase() {
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: "auction",
  });
  console.log("Connected to MongoDB");
}
