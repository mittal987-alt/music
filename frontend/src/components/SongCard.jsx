 // src/components/SongCard.jsx
import React from "react";
import { usePlayer } from "./PlayerContext";

const SongCard = ({ song }) => {
  const { setTrack, playTrack } = usePlayer();

  const handlePlay = () => {
    setTrack(song);
    playTrack();
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        margin: "8px 0",
        borderRadius: "8px",
        background: "#222",
        color: "#fff",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src={song.image}
          alt={song.title}
          style={{ width: "60px", height: "60px", borderRadius: "8px" }}
        />
        <div>
          <h4 style={{ margin: 0 }}>{song.title}</h4>
          <p style={{ margin: 0, fontSize: "14px", color: "#aaa" }}>
            {song.artist}
          </p>
        </div>
      </div>

      <button
        onClick={handlePlay}
        style={{
          padding: "6px 12px",
          border: "none",
          borderRadius: "6px",
          background: "#1db954",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Play ▶
      </button>
    </div>
  );
};

export default SongCard;
