import React from "react";
import {
  FaStepBackward, FaPlay, FaPause, FaStepForward,
  FaRandom, FaRedo, FaVolumeUp, FaVolumeMute
} from "react-icons/fa";
import { usePlayer } from "./PlayerContext";

const fmt = (n) => {
  if (!isFinite(n)) return "0:00";
  const m = Math.floor(n / 60);
  const s = Math.floor(n % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

export default function Player() {
  const {
    currentTrack, isPlaying, shuffle, repeat, volume, progress,
    togglePlay, next, prev, seekTo, setPlayerVolume,
    setShuffle, setRepeat
  } = usePlayer();

  return (
    <div style={styles.bar}>
      {/* Left: track info */}
      <div style={styles.left}>
        {currentTrack?.cover ? (
          <img src={currentTrack.cover} alt="" style={styles.cover} />
        ) : (
          <div style={styles.fakeCover}>♪</div>
        )}
        <div>
          <div style={styles.title}>{currentTrack?.title || "No track selected"}</div>
          <div style={styles.artist}>{currentTrack?.artist || "—"}</div>
        </div>
      </div>

      {/* Middle: controls */}
      <div style={styles.center}>
        <div style={styles.controls}>
          <button style={btn(shuffle)} title="Shuffle" onClick={setShuffle}><FaRandom /></button>
          <button style={btn()} title="Previous" onClick={prev}><FaStepBackward /></button>
          <button style={playBtn()} title={isPlaying ? "Pause" : "Play"} onClick={togglePlay}>
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>
          <button style={btn()} title="Next" onClick={next}><FaStepForward /></button>
          <button style={btn(repeat)} title="Repeat" onClick={setRepeat}><FaRedo /></button>
        </div>

        <div style={styles.seekRow}>
          <span style={styles.time}>{fmt(progress.currentTime)}</span>
          <input
            type="range"
            min={0}
            max={progress.duration || 0}
            step="0.1"
            value={progress.currentTime || 0}
            onChange={(e) => seekTo(e.target.value)}
            style={styles.range}
          />
          <span style={styles.time}>{fmt(progress.duration)}</span>
        </div>
      </div>

      {/* Right: volume */}
      <div style={styles.right}>
        {volume > 0 ? <FaVolumeUp /> : <FaVolumeMute />}
        <input
          type="range"
          min={0}
          max={1}
          step="0.01"
          value={volume}
          onChange={(e) => setPlayerVolume(e.target.value)}
          style={{ width: 120 }}
        />
      </div>
    </div>
  );
}

const styles = {
  bar: {
    position: "fixed", left: 310, right: 0, bottom: 0,
    height: 84, background: "#111", color: "#fff",
    display: "grid", gridTemplateColumns: "1.2fr 2fr 1fr",
    alignItems: "center", gap: 16, padding: "12px 16px",
    borderTop: "1px solid #222", zIndex: 50
  },
  left: { display: "flex", alignItems: "center", gap: 12, minWidth: 0 },
  cover: { width: 56, height: 56, borderRadius: 8, objectFit: "cover" },
  fakeCover: { width: 56, height: 56, borderRadius: 8, background: "#333", display: "grid", placeItems: "center", fontSize: 20 },
  title: { fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 220 },
  artist: { fontSize: 12, color: "#bbb" },
  center: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8 },
  controls: { display: "flex", alignItems: "center", gap: 16, fontSize: 18 },
  seekRow: { display: "grid", gridTemplateColumns: "40px 1fr 40px", alignItems: "center", gap: 8, width: "100%" },
  time: { fontSize: 12, color: "#aaa", textAlign: "center" },
  range: { width: "100%" },
  right: { display: "flex", alignItems: "center", gap: 8, justifySelf: "end" }
};

const btn = (active = false) => ({
  background: "transparent",
  border: "none",
  color: active ? "#1db954" : "#fff",
  cursor: "pointer",
  fontSize: 18
});
const playBtn = () => ({
  background: "#fff",
  color: "#111",
  border: "none",
  width: 38, height: 38, borderRadius: "999px",
  display: "grid", placeItems: "center",
  cursor: "pointer", fontSize: 16, fontWeight: 700
});
