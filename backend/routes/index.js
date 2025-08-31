import express from "express";

import userRoutes from "./User.js";
import albumRoutes from "./Album.js";
import artistRoutes from "./Artist.js";
import playlistRoutes from "./Playlist.js";
import songRoutes from "./Song.js";
import subscriptionRoutes from "./Subscription.js";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/albums", albumRoutes);
router.use("/artists", artistRoutes);
router.use("/playlists", playlistRoutes);
router.use("/songs", songRoutes);
router.use("/subscriptions", subscriptionRoutes);

export default router;
