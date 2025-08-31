import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Add this import

const API = "http://localhost:5001/api/songs"; // your backend

export default function Songs() {
  const [songs, setSongs] = useState([]);
  const [form, setForm] = useState({
    title: "",
    artist: "",
    album: "",
    genre: "",
    duration: "",
    coverImage: "",
    file: null, // file input
  });

  const navigate = useNavigate(); // Add this line

  // ✅ Fetch all songs once
  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const res = await axios.get(API);
      setSongs(res.data);
    } catch (err) {
      console.error("Fetch songs error:", err);
    }
  };

  // ✅ Handle text input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle file input
  const handleFileChange = (e) => {
    setForm({ ...form, file: e.target.files[0] });
  };

  // ✅ Submit with FormData
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        if (form[key]) formData.append(key, form[key]);
      });

      await axios.post(`${API}/upload`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });

      // reset form
      setForm({
        title: "",
        artist: "",
        album: "",
        genre: "",
        duration: "",
        coverImage: "",
        file: null,
      });

      fetchSongs();

      // ✅ Navigate to /page after successful upload
      navigate("/page");
    } catch (err) {
      console.error("Add song error:", err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">🎵 Add Song</h2>

      {/* ✅ Song Upload Form */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="artist"
          placeholder="Artist"
          value={form.artist}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="album"
          placeholder="Album"
          value={form.album}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={form.genre}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="number"
          name="duration"
          placeholder="Duration (seconds)"
          value={form.duration}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="coverImage"
          placeholder="Cover Image URL"
          value={form.coverImage}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        {/* ✅ File Upload */}
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          className="border p-2 w-full"
          required
        />

        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Upload Song
        </button>
      </form>

      <h2 className="text-xl font-bold mt-6">📀 All Songs</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {songs.map((s) => (
          <div key={s._id} className="border p-4 rounded shadow">
            {s.coverImage && (
              <img
                src={s.coverImage}
                alt={s.title}
                className="w-full h-40 object-cover mb-2 rounded"
              />
            )}
            <h3 className="font-semibold">{s.title}</h3>
            <p>
              {s.artist} — {s.album}
            </p>
            <p className="text-sm text-gray-500">
              {s.genre} | {s.duration}s
            </p>
            {s.fileUrl && (
              <audio controls className="w-full mt-2">
                <source src={s.fileUrl}  />
                Your browser does not support the audio tag.
              </audio>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}