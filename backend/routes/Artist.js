import express from "express";
const router = express.Router();
import mongoose from "mongoose";
import Artist from "../models/Artist.js" ;
import checkAuth from "../middleware/checkAuth.js";

// Create Artist
router.post("/", checkAuth, async (req, res) => {
  try {
    const artist = new Artist({
      _id: new mongoose.Types.ObjectId(),
      ...req.body,
    });
    const saved = await artist.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Artists
router.get("/", async (req, res) => {
  try {
    const artists = await Artist.find();
    res.json(artists);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Artist by ID
router.get("/:id", async (req, res) => {
  try {
    const artist = await Artist.findById(req.params.id);
    if (!artist) return res.status(404).json({ error: "Artist not found" });
    res.json(artist);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Artist
router.put("/:id", checkAuth, async (req, res) => {
  try {
    const updated = await Artist.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Artist not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete Artist
router.delete("/:id", checkAuth, async (req, res) => {
  try {
    const deleted = await Artist.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Artist not found" });
    res.json({ message: "Artist deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

