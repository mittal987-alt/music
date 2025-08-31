import express from "express";
const router = express.Router();
import mongoose from "mongoose";
import Artist from "../models/Artist.js" ;
import checkAuth from "../middleware/checkAuth.js";
import Subscription from "../models/Subscription.js";

// Create Subscription
router.post("/", checkAuth, async (req, res) => {
  try {
    const subscription = new Subscription({
      _id: new mongoose.Types.ObjectId(),
      ...req.body,
    });
    const saved = await subscription.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Subscriptions
router.get("/", async (req, res) => {
  try {
    const subscriptions = await Subscription.find();
    res.json(subscriptions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Subscription by ID
router.get("/:id", async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);
    if (!subscription) return res.status(404).json({ error: "Subscription not found" });
    res.json(subscription);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Subscription
router.put("/:id", checkAuth, async (req, res) => {
  try {
    const updated = await Subscription.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Subscription not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete Subscription
router.delete("/:id", checkAuth, async (req, res) => {
  try {
    const deleted = await Subscription.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Subscription not found" });
    res.json({ message: "Subscription deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
export default router;
