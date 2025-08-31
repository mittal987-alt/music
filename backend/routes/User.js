import express from "express";

import bcrypt from "bcrypt";
import cloudinary from "cloudinary";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import multer from "multer";
import fs from "fs";
import dotenv from "dotenv";

import User from "../models/User.js";
import checkAuth from "../middleware/checkAuth.js";

dotenv.config();

const router = express.Router();

// Cloudinary config
cloudinary.v2.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

// Multer config
const upload = multer({ dest: "uploads/" });

// 📌 Upload route
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const uploaded = await cloudinary.v2.uploader.upload(req.file.path);
    fs.unlinkSync(req.file.path);

    res.json({
      message: "File uploaded successfully",
      url: uploaded.secure_url,
      id: uploaded.public_id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Signup route
router.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: "All fields required" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "Already registered" });

    const hash = await bcrypt.hash(password, 10);

    const newUser = new User({
      _id: new mongoose.Types.ObjectId(),
      firstName,
      lastName,
      email,
      password: hash,
    });

    const savedUser = await newUser.save();

    return res.status(201).json({
      message: "User created successfully",
      user: {
        _id: savedUser._id,
        firstName: savedUser.firstName,
        lastName: savedUser.lastName,
        email: savedUser.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
});

// 📌 Login route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: "Email & password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "Not registered" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid password" });

    const token = jwt.sign(
      {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
      process.env.JWT_SECRET || "aayush570",
      { expiresIn: "365d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
});

export default router;
