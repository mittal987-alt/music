import express from "express";
const router = express.Router();
import mongoose from "mongoose";
import Artist from "../models/Artist.js" ;
import checkAuth from "../middleware/checkAuth.js";
import Playlist from "../models/Playlist.js";

// Create Playlist
router.post("/", checkAuth, async (req, res) => {
  try {
    const playlist = new Playlist({
      _id: new mongoose.Types.ObjectId(),
      ...req.body,
    });
    const saved = await playlist.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Playlists
router.get("/", async (req, res) => {
  try {
    const playlists = await Playlist.find();
    res.json(playlists);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Playlist by ID
router.get("/:id", async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ error: "Playlist not found" });
    res.json(playlist);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Playlist
router.put("/:id", checkAuth, async (req, res) => {
  try {
    const updated = await Playlist.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Playlist not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete Playlist
router.delete("/:id", checkAuth, async (req, res) => {
  try {
    const deleted = await Playlist.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Playlist not found" });
    res.json({ message: "Playlist deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
export default router;
