import express from "express";
const router = express.Router();
import mongoose from "mongoose";
import Artist from "../models/Artist.js" ;
import checkAuth from "../middleware/checkAuth.js";
import Album from "../models/Album.js";

// 📌 Create Album
router.post("/", checkAuth, async (req, res) => {
  try {
    const album = new Album({
      _id: new mongoose.Types.ObjectId(),
      ...req.body,
    });
    const saved = await album.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📌 Get all Albums
router.get("/", async (req, res) => {
  try {
    const albums = await Album.find();
    res.json(albums);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Get Album by ID
router.get("/:id", async (req, res) => {
  try {
    const album = await Album.findById(req.params.id);
    if (!album) return res.status(404).json({ error: "Album not found" });
    res.json(album);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Update Album
router.put("/:id", checkAuth, async (req, res) => {
  try {
    const updated = await Album.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Album not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📌 Delete Album
router.delete("/:id", checkAuth, async (req, res) => {
  try {
    const deleted = await Album.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Album not found" });
    res.json({ message: "Album deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
