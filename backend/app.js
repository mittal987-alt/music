require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const connectToDB = require("./db");
const mongoose = require("mongoose");   

const app = express();

// Connect MongoDB
connectToDB();

// Middleware
app.use(cors()); // allow frontend (3000) to talk to backend (5000)
app.use(bodyParser.json()); // parse JSON body
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const userRoutes = require("./routes/User");
app.use("/api/user", userRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

module.exports = app;
