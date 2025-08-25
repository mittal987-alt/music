const playlistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // owner
  songs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Song" }],
  coverImage: { type: String }
}, { timestamps: true });

export default mongoose.model("Playlist", playlistSchema);
