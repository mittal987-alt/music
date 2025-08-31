import React, { useState } from "react";
import axios from "axios";

export default function UploadSong() {
  const [form, setForm] = useState({
    title: "",
    artist: "",
    album: "",
    genre: "",
    duration: "",
    coverImage: "",
    file: null,
  });

  // text input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // file input change
  const handleFileChange = (e) => {
    setForm((prev) => ({ ...prev, file: e.target.files[0] }));
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      for (const key in form) {
        data.append(key, form[key]);
      }

      // 🔑 get token from localStorage
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to upload a song!");
        return;
      }

      const res = await axios.post("http://localhost:5001/api/songs/upload", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`, // 👈 add token here
        },
      });

      alert("Song uploaded successfully!");
      console.log(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Upload failed! " + (err.response?.data?.message || ""));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}
    >
      <input type="text" name="title" placeholder="Title" onChange={handleChange} required />
      <input type="text" name="artist" placeholder="Artist" onChange={handleChange} required />
      <input type="text" name="album" placeholder="Album" onChange={handleChange} />
      <input type="text" name="genre" placeholder="Genre" onChange={handleChange} />
      <input type="text" name="duration" placeholder="Duration" onChange={handleChange} />
      <input type="text" name="coverImage" placeholder="Cover Image URL" onChange={handleChange} />
      <input type="file" name="file" accept="audio/*" onChange={handleFileChange} required />
      <button type="submit">Upload Song</button>
    </form>
  );
}
