import express from "express";

import mongoose from "mongoose";
import multer from "multer";
import fs from "fs";
import Song from "../models/Song.js";
import checkAuth from "../middleware/checkAuth.js";
import { v2 as cloudinary } from "cloudinary";
const router = express.Router();


cloudinary.config({
  cloud_name: "dym7pokof",
  api_key: "593566688518644",
  api_secret: "0R5n3cGSje_BP-ds0yn5Ym8Ll0Q",
});
const upload = multer({
  dest: "uploads/",
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("audio/")) cb(null, true);
    else cb(new Error("Only audio files allowed"), false);
  },
});

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Upload audio to Cloudinary
    const uploadedFile = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "video",   // ✅ IMPORTANT for audio
      folder: "songs",
      eager: [{ format: "mp3", audio_codec: "mp3" }],
    });

    // Use mp3 url (or fallback)
    const fileUrl = uploadedFile.eager?.[0]?.secure_url || uploadedFile.secure_url;

    // Save song in DB
    const newSong = new Song({
      title: req.body.title,
      artist: req.body.artist,
      album: req.body.album,
      genre: req.body.genre,
      duration: req.body.duration,
      coverImage: req.body.coverImage,
      fileUrl: fileUrl,   // ✅ this is the audio link
    });

    await newSong.save();

    res.json(newSong);
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const songs = await Song.find();
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: "Song not found" });
    res.json(song);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", checkAuth, async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) return res.status(404).json({ message: "Song not found" });
    res.json({ message: "Song deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
