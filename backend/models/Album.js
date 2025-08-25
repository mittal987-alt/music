const albumSchema = new mongoose.Schema({
  title: { type: String, required: true },
  releaseDate: { type: Date },
  coverImage: { type: String },
  artist: { type: mongoose.Schema.Types.ObjectId, ref: "Artist" },
  songs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Song" }],
  genre: { type: String }
}, { timestamps: true });

export default mongoose.model("Album", albumSchema);
