import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGODB_URI);

// Connect to the database and return the database instance
export async function connectToDatabase() {
  await client.connect();
  console.log("Connected to MongoDB");
  return client.db(process.env.DB_NAME);
}
