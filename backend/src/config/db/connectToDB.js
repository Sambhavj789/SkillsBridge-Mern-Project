import mongoose from "mongoose";

async function connectToDB() {
  try {
    const MONGODB_URL = process.env.MONGO_URL || "mongodb://localhost:27017/freelancing-platform";
    await mongoose.connect(MONGODB_URL);
    console.log("Database Connected Successfully!");
  } catch (err) {
    console.log("Some Error Occured while connecting to db...");
    console.log("Error: ", err.message);
  }
}

export default connectToDB;
