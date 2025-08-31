// server.js (ESM version)
import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import mongoose from "mongoose";

dotenv.config();

const port = process.env.PORT || 5001;
const server = http.createServer(app);

server.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
