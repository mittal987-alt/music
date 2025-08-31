
import mongoose from "mongoose";


const songSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, required: true },
  album: { type: String },
  genre: { type: String },
  duration: { type: Number }, // in seconds
  fileUrl: { type: String, required: true }, // link to audio file
  coverImage: { type: String } // song thumbnail/album art
}, { timestamps: true });

const Song  = mongoose.model("Song", songSchema);
export default Song;