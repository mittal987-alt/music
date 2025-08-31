// db.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

function connectToDB() {
  const uri = process.env.DB_CONNECT || "mongodb://localhost:27017/youtube";

  mongoose
    .connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));
}

export default connectToDB;
