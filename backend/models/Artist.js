const artistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: { type: String },
  profileImage: { type: String },
  genres: [String],
  songs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Song" }],
  albums: [{ type: mongoose.Schema.Types.ObjectId, ref: "Album" }]
}, { timestamps: true });

export default mongoose.model("Artist", artistSchema);
