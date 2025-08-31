
import mongoose from "mongoose";


const playlistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // owner
  songs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Song" }],
  coverImage: { type: String }
}, { timestamps: true });
const Playlist = mongoose.model("Playlist", playlistSchema);
export default Playlist;