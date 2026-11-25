import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
export async function connectDB(){
  try {
    const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    console.log(`\n MongoDB connected!!! DB Host: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log("MongoDB error: ", error);
    process.exit(1);
  }
};