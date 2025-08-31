import dotenv from "dotenv";
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import connectToDB from "./db.js";
import routes from "./routes/index.js";

dotenv.config();
const app = express();

// ✅ Connect MongoDB
connectToDB();

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Central routes
app.use("/api", routes);

// ✅ Health check
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

export default app;
